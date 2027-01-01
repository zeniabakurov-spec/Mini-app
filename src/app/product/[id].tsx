import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '../../components/EmptyState';
import { useListings } from '../../context/ListingsContext';
import { colors, shadows } from '../../theme';
import { formatPrice, showNotice } from '../../utils/format';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getListing, isFavorite, toggleFavorite } = useListings();
  const insets = useSafeAreaInsets();

  const listing = getListing(typeof id === 'string' ? id : '');

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  if (!listing) {
    return (
      <SafeAreaView style={styles.notFound} edges={['top', 'bottom']}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Назад"
          hitSlop={8}
          onPress={goBack}
          style={styles.backRow}
        >
          <Ionicons name="chevron-back" size={24} color={colors.accent} />
          <Text style={styles.backRowText}>Назад</Text>
        </Pressable>
        <EmptyState
          icon="alert-circle-outline"
          title="Объявление не найдено"
          description="Возможно, оно было удалено или ссылка устарела."
        />
      </SafeAreaView>
    );
  }

  const favorite = isFavorite(listing.id);

  const handleContactSeller = () => {
    showNotice('Сообщение отправлено', `Продавец ${listing.sellerName} скоро ответит вам.`);
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
      >
        <View style={[styles.hero, { backgroundColor: listing.color }]}>
          <Text style={styles.heroEmoji}>{listing.emoji}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>{listing.category}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{listing.title}</Text>
          <Text style={styles.price}>{formatPrice(listing.price)}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={16} color={colors.textSecondary} />
              <Text style={styles.metaText}>{listing.city}</Text>
            </View>
            <View style={styles.metaDot} />
            <View style={styles.metaItem}>
              <Ionicons name="pricetag-outline" size={15} color={colors.textSecondary} />
              <Text style={styles.metaText}>{listing.category}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Описание</Text>
          <Text style={styles.description}>{listing.description}</Text>

          <Text style={[styles.sectionTitle, styles.sellerSectionTitle]}>Продавец</Text>
          <View style={styles.sellerCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{listing.sellerName.trim().charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.sellerInfo}>
              <Text style={styles.sellerName}>{listing.sellerName}</Text>
              <Text style={styles.sellerMeta}>Частное лицо · {listing.city}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        hitSlop={8}
        onPress={() => toggleFavorite(listing.id)}
        style={({ pressed }) => [
          styles.floatingButton,
          { top: insets.top + 10 },
          styles.favoriteButton,
          pressed && styles.floatingButtonPressed,
        ]}
      >
        <Ionicons
          name={favorite ? 'heart' : 'heart-outline'}
          size={22}
          color={favorite ? colors.heart : colors.text}
        />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Назад"
        hitSlop={8}
        onPress={goBack}
        style={({ pressed }) => [
          styles.floatingButton,
          { top: insets.top + 10 },
          styles.backButton,
          pressed && styles.floatingButtonPressed,
        ]}
      >
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>

      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <Pressable
          accessibilityRole="button"
          onPress={handleContactSeller}
          style={({ pressed }) => [styles.contactButton, pressed && styles.contactButtonPressed]}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={20} color={colors.white} />
          <Text style={styles.contactButtonText}>Написать продавцу</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    height: 320,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroEmoji: {
    fontSize: 128,
  },
  categoryBadge: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  categoryBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  floatingButton: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.floating,
  },
  floatingButtonPressed: {
    transform: [{ scale: 0.92 }],
  },
  backButton: {
    left: 16,
  },
  favoriteButton: {
    right: 16,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
    letterSpacing: -0.3,
    color: colors.text,
  },
  price: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: '800',
    color: colors.accent,
  },
  metaRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.textTertiary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
  sellerSectionTitle: {
    marginTop: 26,
  },
  sellerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.card,
    ...shadows.card,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.accent,
  },
  sellerInfo: {
    flex: 1,
    gap: 2,
  },
  sellerName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  sellerMeta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: colors.card,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  contactButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  contactButtonPressed: {
    opacity: 0.85,
  },
  contactButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.white,
  },
  notFound: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  backRowText: {
    fontSize: 17,
    fontWeight: '500',
    color: colors.accent,
  },
});
