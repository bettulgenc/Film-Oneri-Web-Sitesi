// Supabase bağlantısı geçici olarak devre dışı bırakıldı
// import { createClient } from '@supabase/supabase-js';

// Geçici olarak Supabase client'ı devre dışı bırakıyoruz
// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Geçici olarak boş bir nesne döndürüyoruz
export const supabase: any = {
  from: () => ({
    select: () => Promise.resolve({ data: null, error: null })
  })
};

export interface Movie {
  id: string;
  title: string;
  description: string;
  imdb_rating: number;
  release_year: number;
  youtube_trailer_id: string;
  poster_url: string;
  category_id: string;
  created_at: string;
  cast?: string; // Oyuncu bilgisi eklendi
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface ZodiacSign {
  id: string;
  name: string;
  slug: string;
  date_range: string;
  created_at: string;
}

export interface ZodiacMovieRecommendation {
  id: string;
  zodiac_id: string;
  movie_id: string;
  created_at: string;
}