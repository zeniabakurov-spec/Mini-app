import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, shadows } from '../theme';
import type { Listing } from '../types';
import { formatPrice } from '../utils/format';

interface ProductCardProps {
  listing: Listing;
  width: number;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
}

export function ProductCard({ listing, width, isFavorite, onPress, onToggleFavorite }: ProductCardProps) {
  return (
    <View style={[styles.card, { width }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${listing.title}, ${formatPrice(listing.price)}`}
        onPress={onPress}
        style={({ pressed }) => [styles.cardInner, pressed && styles.cardPressed]}
      >
        <View style={[styles.image, { backgroundColor: listing.color }]}>
          <Text style={styles.emoji}>{listing.emoji}</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.price}>{formatPrice(listing.price)}</Text>
          <Text style={styles.title} numberOfLines={2}>
            {listing.title}
          </Text>
          <View style={styles.cityRow}>
            <Ionicons name="location-outline" size={13} color={colors.textSecondary} />
            <Text style={styles.city} numberOfLines={1}>
              {listing.city}
            </Text>
          </View>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        hitSlop={10}
        onPress={onToggleFavorite}
        style={({ pressed }) => [styles.favoriteButton, pressed && styles.favoritePressed]}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={19}
          color={isFavorite ? colors.heart : colors.textSecondary}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    ...shadows.card,
  },
  cardInner: {
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: colors.card,
  },
  cardPressed: {
    opacity: 0.94,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 58,
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.floating,
  },
  favoritePressed: {
    transform: [{ scale: 0.9 }],
  },
  body: {
    padding: 12,
  },
  price: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
  title: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 19,
    color: colors.text,
    minHeight: 38,
  },
  cityRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  city: {
    flexShrink: 1,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
