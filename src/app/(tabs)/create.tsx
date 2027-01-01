import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryPill } from '../../components/CategoryPill';
import { TextField } from '../../components/TextField';
import { useListings } from '../../context/ListingsContext';
import { categoryVisuals, colors } from '../../theme';
import type { Category } from '../../types';

const CATEGORIES: Category[] = ['Электроника', 'Одежда', 'Для дома'];

interface FormErrors {
  title?: string;
  price?: string;
  category?: string;
  description?: string;
}

export default function CreateScreen() {
  const { addListing } = useListings();
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<Category | null>(null);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const numericPrice = Number(price);

    if (!title.trim()) {
      nextErrors.title = 'Укажите название товара';
    }

    if (!price) {
      nextErrors.price = 'Укажите цену';
    } else if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      nextErrors.price = 'Цена должна быть больше нуля';
    }

    if (!category) {
      nextErrors.category = 'Выберите категорию';
    }

    if (!description.trim()) {
      nextErrors.description = 'Добавьте описание товара';
    }

    return nextErrors;
  };

  const handlePublish = () => {
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || !category) {
      return;
    }

    addListing({
      title: title.trim(),
      price: Number(price),
      category,
      description: description.trim(),
    });

    setTitle('');
    setPrice('');
    setCategory(null);
    setDescription('');
    setErrors({});
    router.navigate('/');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Подать объявление</Text>
            <Text style={styles.subtitle}>
              Заполните форму — объявление сразу появится в общей ленте.
            </Text>
          </View>

          <TextField
            label="Название товара"
            placeholder="Например, iPhone 13 128 ГБ"
            value={title}
            onChangeText={(value) => {
              setTitle(value);
              clearError('title');
            }}
            error={errors.title}
            maxLength={70}
            returnKeyType="next"
          />

          <TextField
            label="Цена, ₽"
            placeholder="Например, 4500"
            value={price}
            onChangeText={(value) => {
              setPrice(value.replace(/[^0-9]/g, ''));
              clearError('price');
            }}
            error={errors.price}
            keyboardType="number-pad"
            maxLength={9}
          />

          <View style={styles.field}>
            <Text style={styles.label}>Категория</Text>
            <View style={styles.categories}>
              {CATEGORIES.map((option) => (
                <CategoryPill
                  key={option}
                  label={`${categoryVisuals[option].emoji} ${option}`}
                  active={category === option}
                  onPress={() => {
                    setCategory(option);
                    clearError('category');
                  }}
                />
              ))}
            </View>
            {errors.category ? <Text style={styles.errorText}>{errors.category}</Text> : null}
          </View>

          <TextField
            label="Описание"
            placeholder="Расскажите о состоянии, характеристиках и условиях продажи"
            value={description}
            onChangeText={(value) => {
              setDescription(value);
              clearError('description');
            }}
            error={errors.description}
            multiline
            maxLength={600}
          />

          <Pressable
            accessibilityRole="button"
            onPress={handlePublish}
            style={({ pressed }) => [styles.publishButton, pressed && styles.publishPressed]}
          >
            <Ionicons name="cloud-upload-outline" size={21} color={colors.white} />
            <Text style={styles.publishLabel}>Опубликовать</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 40,
    gap: 18,
  },
  header: {
    marginBottom: 2,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.6,
    color: colors.text,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 15,
    lineHeight: 21,
    color: colors.textSecondary,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginLeft: 2,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  errorText: {
    marginLeft: 2,
    fontSize: 13,
    color: colors.heart,
  },
  publishButton: {
    marginTop: 4,
    height: 54,
    borderRadius: 16,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: colors.accent,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  publishPressed: {
    opacity: 0.85,
  },
  publishLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.white,
  },
});
