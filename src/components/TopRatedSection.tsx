import { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import { MovieCard } from './MovieCard';

// Örnek film verileri (IMDb puanı 8.5 ve üzeri)
const sampleMovies: any[] = [
  {
    id: '1',
    title: 'Yeşil Yol',
    description: 'Bir hapishane gardiyanı ile mahkum arasında gelişen beklenmedik bir dostluk hikayesidir.',
    imdb_rating: 8.6,
    release_year: 1999,
    youtube_trailer_id: 'Bg7epsq0OIQ',
    poster_url: 'https://image.tmdb.org/t/p/w500/sOHqdY1Rr4eFXWqE7ZC18FQK06y.jpg',
    category_id: '2',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Kara Şövalye',
    description: 'Joker şehirde kaos yaratınca, Batman adaleti sağlamak için en zorlu sınavlarından birine girer.',
    imdb_rating: 9.0,
    release_year: 2008,
    youtube_trailer_id: 'EXeTwQWrcwY',
    poster_url: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    category_id: '1',
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Pulp Fiction',
    description: 'İki mob ajanı, bir boksör, bir gangster ve eşi ile bir çiftçinin hikayeleri dört farklı anlatıda kesişir.',
    imdb_rating: 8.9,
    release_year: 1994,
    youtube_trailer_id: 's7EdQ4FqbhY',
    poster_url: 'https://image.tmdb.org/t/p/w500/fIE3lAGcZDV1G6XM5KMuWnNsPp1.jpg',
    category_id: '3',
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Yüzüklerin Efendisi: Kralın Dönüşü',
    description: 'Gondor orduları Minas Tirith\'te Sauron\'un ordularıyla savaşıyor. Aynı zamanda Frodo ve Sam, Gollum\'un yardımıyla Mordor\'a doğru ilerliyor.',
    imdb_rating: 9.0,
    release_year: 2003,
    youtube_trailer_id: 'y2rYRWi1dUA',
    poster_url: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
    category_id: '6',
    created_at: new Date().toISOString()
  },
  {
    id: '5',
    title: 'Schindler\'ın Listesi',
    description: 'İkinci Dünya Savaşı sırasında Alman iş adamı Oskar Schindler, Yahudi işçileri kurtarmak için canla başla çalışır.',
    imdb_rating: 9.0,
    release_year: 1993,
    youtube_trailer_id: 'gG22XNhtnoY',
    poster_url: 'https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg',
    category_id: '2',
    created_at: new Date().toISOString()
  },
  {
    id: '6',
    title: 'Forrest Gump',
    description: '75 IQ\'ya sahip bir Alabama erkeği, Kennedy ve Johnson başkanlıkları, Vietnam Savaşı ve Watergate olayları üzerinden Amerikan tarihini yaşar.',
    imdb_rating: 8.8,
    release_year: 1994,
    youtube_trailer_id: 'bLvqoHBptjg',
    poster_url: 'https://image.tmdb.org/t/p/w500/clolk7rB5lAjs41SD0Vt6IXYLMm.jpg',
    category_id: '2',
    created_at: new Date().toISOString()
  },
  {
    id: '7',
    title: 'Yıldızlararası',
    description: 'İnsanlığın hayatta kalması için bir solucan deliğinden geçerek uzayda yolculuk eden bir grup kaşif.',
    imdb_rating: 8.6,
    release_year: 2014,
    youtube_trailer_id: 'zSWdZVtXT7E',
    poster_url: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    category_id: '4',
    created_at: new Date().toISOString()
  },
  {
    id: '8',
    title: 'Başlangıç',
    description: 'Rüya paylaşımı teknolojisi ile kurumsal sırları çalan bir hırsız, bir CEO\'nun zihnine fikir yerleştirme göreviyle karşı karşıya kalır.',
    imdb_rating: 8.8,
    release_year: 2010,
    youtube_trailer_id: 'YoHD9XEInc0',
    poster_url: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
    category_id: '1',
    created_at: new Date().toISOString()
  },
  {
    id: '9',
    title: 'Matrix',
    description: 'Bir bilgisayar korsanı, gerçekliğinin doğasını ve onu kontrol eden savaşçılarla olan rolünü öğrenir.',
    imdb_rating: 8.7,
    release_year: 1999,
    youtube_trailer_id: 'vKQi3bBA1y8',
    poster_url: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9Gkd1QdzERksE.jpg',
    category_id: '4',
    created_at: new Date().toISOString()
  },
  {
    id: '10',
    title: 'Gladyatör',
    description: 'General Maximus, imparatorun oğlu tarafından ihanete uğrayıp köle yapıldıktan sonra gladyatör olur ve intikam peşine düşer.',
    imdb_rating: 8.5,
    release_year: 2000,
    youtube_trailer_id: '0BLZdsT0iNc',
    poster_url: 'https://image.tmdb.org/t/p/w500/6WBIH5NNOOgaqUZVP29elD9pe1b.jpg',
    category_id: '1',
    created_at: new Date().toISOString()
  },
  {
    id: '11',
    title: 'Sessizliğin Lambaları',
    description: 'Bir FBI ajanı, seri katil yakalamak için mahkum bir kanıba danışır.',
    imdb_rating: 8.6,
    release_year: 1991,
    youtube_trailer_id: 'W6Mm8Sbe__o',
    poster_url: 'https://image.tmdb.org/t/p/w500/rplLJnDcNK1JNggHH4mecmjz0l2.jpg',
    category_id: '3',
    created_at: new Date().toISOString()
  },
  {
    id: '12',
    title: 'İyilik Budur',
    description: 'Bir matematik dehası olan John Nash\'in hayat hikayesi ve şizofreniyle mücadelesi.',
    imdb_rating: 8.2,
    release_year: 2001,
    youtube_trailer_id: 'WFJgUm7iOKw',
    poster_url: 'https://image.tmdb.org/t/p/w500/zwq9SQolF54kJXLNdOWfO4JcChF.jpg',
    category_id: '2',
    created_at: new Date().toISOString()
  }
];

interface TopRatedSectionProps {
  onMovieClick: (movie: any) => void;
}

export function TopRatedSection({ onMovieClick }: TopRatedSectionProps) {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    // Supabase bağlantısı yerine örnek verileri kullan
    setMovies(sampleMovies);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <Trophy className="w-10 h-10 text-yellow-500" />
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
              En Yüksek IMDb Puanlı Filmler
            </h2>
            <Trophy className="w-10 h-10 text-yellow-500" />
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            8.5 ve üzeri puana sahip en iyi filmler
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onClick={() => onMovieClick(movie)} />
          ))}
        </div>
      </div>
    </section>
  );
}