
export interface Guest {
  id: string;
  name: string;
  role: string;
  country: string;
  bio?: string;
  imageUrl: string;
}

export interface Member {
  id: string;
  name: string;
  role: {
    fr: string;
    en: string;
    pl: string;
  };
  bio: {
    fr: string;
    en: string;
    pl: string;
  };
  quote?: {
    fr: string;
    en: string;
    pl: string;
  };
  imageUrl: string;
  rank: 'commissaire' | 'comite' | 'operationnel' | 'partenaire';
}

export interface GalleryCategory {
  id: string;
  name: { fr: string; en: string; pl: string };
  description: { fr: string; en: string; pl: string };
  coverUrl: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: { fr: string; en: string; pl: string };
  author: string;
  year: string;
  description: { fr: string; en: string; pl: string };
  categoryId: string;
  type: 'artwork' | 'photo' | 'video';
  tags: string[];
}

export type FAQCategoryType = 'général' | 'concours' | 'parents' | 'ateliers' | 'partenaires' | 'presse' | 'boutique';

export interface FAQItem {
  id: string;
  category: FAQCategoryType;
  question: { fr: string; en: string; pl: string };
  answer: { fr: string; en: string; pl: string };
  popular?: boolean;
}

export interface ContestEntry {
  id: string;
  candidateName: string;
  age: number;
  email: string;
  phone: string;
  category: 'Enfants' | 'Ados' | 'Adultes';
  status: 'pending' | 'validated' | 'rejected';
  date: string;
  submissionUrl?: string;
}

export interface AnalyticsData {
  visitors: number;
  pageViews: number;
  ordersCount: number;
  contestEntries: number;
  popularPages: { name: string; views: number }[];
  salesByDay: { day: string; amount: number }[];
}

export interface TimelineEvent {
  id: string;
  year: string;
  edition: string;
  theme: string;
  description: string;
  color: 'yellow' | 'orange' | 'red' | 'dark';
}

export interface ShopItem {
  id: string;
  name: { fr: string; en: string; pl: string };
  author: string;
  price: number;
  oldPrice?: number;
  description: { fr: string; en: string; pl: string };
  longDescription?: { fr: string; en: string; pl: string };
  imageUrl: string;
  additionalImages?: string[];
  category: 'Bande Dessinée' | 'Dessin de Presse' | 'Graphisme' | 'Exclusivité FIBEG';
  dateAdded: string;
  stock: number;
  featured?: boolean;
}

export interface CartItem extends ShopItem {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
}

export type BlogCategory = 'Actualités' | 'Concours' | 'BD Africaine' | 'Interviews' | 'Formation' | 'Jeunesse';

export interface BlogAuthor {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: { fr: string; en: string; pl: string };
  excerpt: { fr: string; en: string; pl: string };
  content: { fr: string; en: string; pl: string };
  imageUrl: string;
  category: BlogCategory;
  authorId: string;
  date: string;
  readTime: number;
  featured?: boolean;
  tags: string[];
}
