export interface Author {
  id: string
  name: string
  bio: string
  avatar?: string
  createdAt: string
}

export interface Article {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  authorId: string
  author?: Author
  language: Language
  readingTime: number
  tags: string[]
  createdAt: string
  updatedAt: string
  published: boolean
}

export interface Translation {
  id: string
  articleId: string
  text: string
  translatedText: string
  sourceLang: Language
  targetLang: Language
  timestamp: string
}

export interface Question {
  id: string
  articleId: string
  sectionIndex: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface ReadingProgress {
  articleId: string
  userId?: string
  progress: number
  lastPosition: number
  completedAt?: string
  translations: Translation[]
}


export type Language = 'en' | 'es' | 'pl'

export const LANGUAGES: Record<Language, { name: string, flag: string }> = {
  en: { name: 'English', flag: '🇬🇧' },
  es: { name: 'Español', flag: '🇪🇸' },
  pl: { name: 'Polski', flag: '🇵🇱' },
}


// API
export interface ApiResponse<T> {
  data: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  pages: number
  pageSize: number
}


// FORM
export interface ArticleFormData {
  title: string
  content: string
  excerpt: string
  authorId: string
  language: Language
  tags: string[]
  published: boolean
}

export interface AuthorFormData {
  name: string
  bio: string
  avatar?: string
}

