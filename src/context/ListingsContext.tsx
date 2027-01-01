import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { INITIAL_LISTINGS } from '../data/initialListings';
import { categoryVisuals } from '../theme';
import type { Listing, NewListingInput } from '../types';

const LISTINGS_STORAGE_KEY = '@mini-market/listings-v1';
const FAVORITES_STORAGE_KEY = '@mini-market/favorites-v1';
const CATEGORIES: Listing['category'][] = ['Электроника', 'Одежда', 'Для дома'];

interface ListingsContextValue {
  listings: Listing[];
  favorites: Listing[];
  favoriteIds: string[];
  isHydrated: boolean;
  addListing: (input: NewListingInput) => Listing;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  getListing: (id: string) => Listing | undefined;
}

const ListingsContext = createContext<ListingsContextValue | undefined>(undefined);

function isListing(value: unknown): value is Listing {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.price === 'number' &&
    typeof item.category === 'string' &&
    CATEGORIES.includes(item.category as Listing['category']) &&
    typeof item.description === 'string' &&
    typeof item.city === 'string' &&
    typeof item.sellerName === 'string' &&
    typeof item.emoji === 'string' &&
    typeof item.color === 'string'
  );
}

function readStoredListings(raw: string | null): Listing[] | null {
  if (!raw) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(isListing)) {
      return parsed;
    }
  } catch {
    // Corrupted storage: fall back to the built-in listings.
  }

  return null;
}

function readStoredFavorites(raw: string | null): string[] {
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((value): value is string => typeof value === 'string');
    }
  } catch {
    // Corrupted storage: start with an empty favorites list.
  }

  return [];
}

export function ListingsProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const hydrate = async () => {
      try {
        const [storedListings, storedFavorites] = await Promise.all([
          AsyncStorage.getItem(LISTINGS_STORAGE_KEY),
          AsyncStorage.getItem(FAVORITES_STORAGE_KEY),
        ]);

        if (!isMounted) {
          return;
        }

        const restoredListings = readStoredListings(storedListings);
        if (restoredListings) {
          setListings(restoredListings);
        }

        setFavoriteIds(readStoredFavorites(storedFavorites));
      } catch {
        // Storage is unavailable: keep the in-memory defaults.
      } finally {
        if (isMounted) {
          setIsHydrated(true);
        }
      }
    };

    hydrate();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    AsyncStorage.setItem(LISTINGS_STORAGE_KEY, JSON.stringify(listings)).catch(() => {
      // Ignore storage write errors: the app keeps working in memory.
    });
  }, [isHydrated, listings]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds)).catch(() => {
      // Ignore storage write errors: the app keeps working in memory.
    });
  }, [isHydrated, favoriteIds]);

  const addListing = useCallback((input: NewListingInput): Listing => {
    const visual = categoryVisuals[input.category];
    const listing: Listing = {
      id: `listing-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: input.title.trim(),
      price: input.price,
      category: input.category,
      description: input.description.trim(),
      city: 'Москва',
      sellerName: 'Вы',
      emoji: visual.emoji,
      color: visual.color,
    };

    setListings((previous) => [listing, ...previous]);

    return listing;
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((previous) =>
      previous.includes(id) ? previous.filter((favoriteId) => favoriteId !== id) : [...previous, id],
    );
  }, []);

  const isFavorite = useCallback((id: string) => favoriteIds.includes(id), [favoriteIds]);

  const getListing = useCallback(
    (id: string) => listings.find((listing) => listing.id === id),
    [listings],
  );

  const favorites = useMemo(
    () => listings.filter((listing) => favoriteIds.includes(listing.id)),
    [listings, favoriteIds],
  );

  const value = useMemo<ListingsContextValue>(
    () => ({
      listings,
      favorites,
      favoriteIds,
      isHydrated,
      addListing,
      toggleFavorite,
      isFavorite,
      getListing,
    }),
    [listings, favorites, favoriteIds, isHydrated, addListing, toggleFavorite, isFavorite, getListing],
  );

  return <ListingsContext.Provider value={value}>{children}</ListingsContext.Provider>;
}

export function useListings(): ListingsContextValue {
  const context = useContext(ListingsContext);

  if (!context) {
    throw new Error('useListings must be used inside ListingsProvider');
  }

  return context;
}
