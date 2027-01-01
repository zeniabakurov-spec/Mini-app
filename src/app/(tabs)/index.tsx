import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryPill } from '../../components/CategoryPill';
import { EmptyState } from '../../components/EmptyState';
import { ProductCard } from '../../components/ProductCard';
import { useListings } from '../../context/ListingsContext';
import { colors } from '../../theme';
import type { CategoryFilter } from '../../types';
import { pluralize } from '../../utils/format';

const CATEGORY_FILTERS: CategoryFilter[] = ['Все', 'Электроника', 'Одежда', 'Для дома'];

export default function FeedScreen() {
  const { listings, favoriteIds, toggleFavorite } = useListings();
  const { width } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('Все');

  const cardWidth = Math.max(140, (width - 32 - 12) / 2);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredListings = useMemo(
    () =>
      listings.filter((listing) => {
        const matchesCategory = category === 'Все' || listing.category === category;
        const matchesQuery =
          normalizedQuery.length === 0 || listing.title.toLowerCase().includes(normalizedQuery);

        return matchesCategory && matchesQuery;
      }),
    [listings, category, normalizedQuery],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Лента</Text>
          <Text style={styles.count}>
            {filteredListings.length}{' '}
            {pluralize(filteredListings.length, 'товар', 'товара', 'товаров')}
          </Text>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={colors.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Поиск по названию"
            placeholderTextColor={colors.textTertiary}
            returnKeyType="search"
            autoCorrect={false}
            clearButtonMode="never"
            style={styles.searchInput}
          />
          {query.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Очистить поиск"
              hitSlop={8}
              onPress={() => setQuery('')}
            >
              <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
            </Pressable>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}
        >
          {CATEGORY_FILTERS.map((filter) => (
            <CategoryPill
              key={filter}
              label={filter}
              active={category === filter}
              onPress={() => setCategory(filter)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredListings}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            listing={item}
            width={cardWidth}
            isFavorite={favoriteIds.includes(item.id)}
            onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[
          styles.listContent,
          filteredListings.length === 0 && styles.emptyListContent,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="Ничего не найдено"
            description="Попробуйте изменить запрос или выбрать другую категорию."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.6,
    color: colors.text,
  },
  count: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    paddingVertical: 0,
  },
  chipsContent: {
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  listContent: {
    gap: 12,
    paddingBottom: 28,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  row: {
    gap: 12,
    paddingHorizontal: 16,
  },
});
