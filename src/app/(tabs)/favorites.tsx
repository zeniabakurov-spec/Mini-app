import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '../../components/EmptyState';
import { useListings } from '../../context/ListingsContext';
import { colors, shadows } from '../../theme';
import type { Listing } from '../../types';
import { formatPrice, pluralize } from '../../utils/format';

export default function FavoritesScreen() {
  const { favorites, toggleFavorite } = useListings();

  const renderItem = ({ item }: { item: Listing }) => (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.title}, ${formatPrice(item.price)}`}
        onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
        style={({ pressed }) => [styles.cardMain, pressed && styles.cardPressed]}
      >
        <View style={[styles.thumb, { backgroundColor: item.color }]}>
          <Text style={styles.thumbEmoji}>{item.emoji}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
          <View style={styles.cityRow}>
            <Ionicons name="location-outline" size={13} color={colors.textSecondary} />
            <Text style={styles.city} numberOfLines={1}>
              {item.city}
            </Text>
          </View>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Удалить из избранного"
        hitSlop={10}
        onPress={() => toggleFavorite(item.id)}
        style={({ pressed }) => [styles.removeButton, pressed && styles.removePressed]}
      >
        <Ionicons name="heart" size={21} color={colors.heart} />
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Избранное</Text>
        <Text style={styles.subtitle}>
          {favorites.length} {pluralize(favorites.length, 'товар', 'товара', 'товаров')}
        </Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[styles.listContent, favorites.length === 0 && styles.emptyListContent]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="Пока пусто"
            description="Нажимайте на сердечко в ленте, чтобы сохранять понравившиеся товары."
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
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.6,
    color: colors.text,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  listContent: {
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
    borderRadius: 18,
    backgroundColor: colors.card,
    ...shadows.card,
  },
  cardMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
  },
  cardPressed: {
    opacity: 0.94,
  },
  thumb: {
    width: 84,
    height: 84,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbEmoji: {
    fontSize: 38,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    color: colors.text,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  city: {
    flexShrink: 1,
    fontSize: 12,
    color: colors.textSecondary,
  },
  removeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.heartSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removePressed: {
    transform: [{ scale: 0.9 }],
  },
});
