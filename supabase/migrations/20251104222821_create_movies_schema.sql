/*
  # Film Sitesi Veritabanı Şeması

  ## Yeni Tablolar
  
  ### `categories` - Film Kategorileri
    - `id` (uuid, primary key)
    - `name` (text) - Kategori adı (Aksiyon, Drama, Komedi, vb.)
    - `slug` (text) - URL dostu slug
    - `created_at` (timestamp)
  
  ### `movies` - Filmler
    - `id` (uuid, primary key)
    - `title` (text) - Film adı
    - `description` (text) - Film açıklaması
    - `imdb_rating` (numeric) - IMDb puanı
    - `release_year` (integer) - Çıkış yılı
    - `youtube_trailer_id` (text) - YouTube video ID
    - `poster_url` (text) - Film posteri URL
    - `category_id` (uuid, foreign key) - Kategori referansı
    - `created_at` (timestamp)
  
  ### `zodiac_signs` - Burç İşaretleri
    - `id` (uuid, primary key)
    - `name` (text) - Burç adı
    - `slug` (text) - URL dostu slug
    - `date_range` (text) - Tarih aralığı
    - `created_at` (timestamp)
  
  ### `zodiac_movie_recommendations` - Burç Film Önerileri
    - `id` (uuid, primary key)
    - `zodiac_id` (uuid, foreign key) - Burç referansı
    - `movie_id` (uuid, foreign key) - Film referansı
    - `created_at` (timestamp)

  ## Güvenlik
    - Tüm tablolar için RLS etkinleştirildi
    - Public okuma erişimi için politikalar eklendi
    - Yazma işlemleri için authenticated politikalar eklendi
*/

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Movies table
CREATE TABLE IF NOT EXISTS movies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  imdb_rating numeric(3,1) NOT NULL CHECK (imdb_rating >= 0 AND imdb_rating <= 10),
  release_year integer NOT NULL,
  youtube_trailer_id text NOT NULL,
  poster_url text NOT NULL,
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Zodiac signs table
CREATE TABLE IF NOT EXISTS zodiac_signs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  date_range text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Zodiac movie recommendations table
CREATE TABLE IF NOT EXISTS zodiac_movie_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  zodiac_id uuid REFERENCES zodiac_signs(id) ON DELETE CASCADE,
  movie_id uuid REFERENCES movies(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(zodiac_id, movie_id)
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE movies ENABLE ROW LEVEL SECURITY;
ALTER TABLE zodiac_signs ENABLE ROW LEVEL SECURITY;
ALTER TABLE zodiac_movie_recommendations ENABLE ROW LEVEL SECURITY;

-- Policies for categories
CREATE POLICY "Anyone can read categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policies for movies
CREATE POLICY "Anyone can read movies"
  ON movies FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert movies"
  ON movies FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policies for zodiac_signs
CREATE POLICY "Anyone can read zodiac signs"
  ON zodiac_signs FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert zodiac signs"
  ON zodiac_signs FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policies for zodiac_movie_recommendations
CREATE POLICY "Anyone can read zodiac recommendations"
  ON zodiac_movie_recommendations FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert zodiac recommendations"
  ON zodiac_movie_recommendations FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Insert categories
INSERT INTO categories (name, slug) VALUES
  ('Aksiyon', 'aksiyon'),
  ('Drama', 'drama'),
  ('Komedi', 'komedi'),
  ('Bilim Kurgu', 'bilim-kurgu'),
  ('Korku', 'korku'),
  ('Romantik', 'romantik'),
  ('Gerilim', 'gerilim'),
  ('Macera', 'macera')
ON CONFLICT (slug) DO NOTHING;

-- Insert zodiac signs
INSERT INTO zodiac_signs (name, slug, date_range) VALUES
  ('Koç', 'koc', '21 Mart - 20 Nisan'),
  ('Boğa', 'boga', '21 Nisan - 21 Mayıs'),
  ('İkizler', 'ikizler', '22 Mayıs - 21 Haziran'),
  ('Yengeç', 'yengec', '22 Haziran - 22 Temmuz'),
  ('Aslan', 'aslan', '23 Temmuz - 22 Ağustos'),
  ('Başak', 'basak', '23 Ağustos - 22 Eylül'),
  ('Terazi', 'terazi', '23 Eylül - 22 Ekim'),
  ('Akrep', 'akrep', '23 Ekim - 22 Kasım'),
  ('Yay', 'yay', '23 Kasım - 21 Aralık'),
  ('Oğlak', 'oglak', '22 Aralık - 20 Ocak'),
  ('Kova', 'kova', '21 Ocak - 19 Şubat'),
  ('Balık', 'balik', '20 Şubat - 20 Mart')
ON CONFLICT (slug) DO NOTHING;