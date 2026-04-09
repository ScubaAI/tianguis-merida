export type CategorySlug =
  | "alimentos"
  | "bebidas"
  | "artesanias"
  | "ropa"
  | "servicios"
  | "tecnologia"
  | "hogar"
  | "salud"
  | "educacion"
  | "otros";

export interface Category {
  slug: CategorySlug;
  name: string;
  nameEn: string;
  icon?: string;
  description?: string;
}

export const CATEGORIES: Category[] = [
  { slug: "alimentos", name: "Alimentos", nameEn: "Food", icon: "🍎" },
  { slug: "bebidas", name: "Bebidas", nameEn: "Drinks", icon: "🥤" },
  { slug: "artesanias", name: "Artesanías", nameEn: "Crafts", icon: "🎨" },
  { slug: "ropa", name: "Ropa", nameEn: "Clothing", icon: "👕" },
  { slug: "servicios", name: "Servicios", nameEn: "Services", icon: "🔧" },
  { slug: "tecnologia", name: "Tecnología", nameEn: "Technology", icon: "💻" },
  { slug: "hogar", name: "Hogar", nameEn: "Home", icon: "🏠" },
  { slug: "salud", name: "Salud", nameEn: "Health", icon: "💊" },
  { slug: "educacion", name: "Educación", nameEn: "Education", icon: "📚" },
  { slug: "otros", name: "Otros", nameEn: "Other", icon: "📦" },
];
