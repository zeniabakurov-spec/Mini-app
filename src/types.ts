export type Category = 'Электроника' | 'Одежда' | 'Для дома';

export type CategoryFilter = 'Все' | Category;

export interface Listing {
  id: string;
  title: string;
  price: number;
  category: Category;
  description: string;
  city: string;
  sellerName: string;
  /** Emoji used as a placeholder instead of a real photo. */
  emoji: string;
  /** Background color of the placeholder photo. */
  color: string;
}

export interface NewListingInput {
  title: string;
  price: number;
  category: Category;
  description: string;
}
