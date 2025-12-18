import { useState } from 'react';
import { Dices } from 'lucide-react';
import { Movie } from '../lib/supabase';

interface MovieWheelProps {
  movies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

export function MovieWheel({ movies, onMovieSelect }: MovieWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const spinWheel = () => {
    if (isSpinning || movies.length === 0) return;

    setIsSpinning(true);
    setSelectedMovie(null);

    setTimeout(() => {
      const randomMovie = movies[Math.floor(Math.random() * movies.length)];
      setSelectedMovie(randomMovie);
      setIsSpinning(false);
    }, 2000);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Film Çarkı
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Ne izleyeceğine karar veremiyorsan, çarkı çevir şansını dene!
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl">
            <div className="mb-8 relative">
              <div
                className={`w-40 h-40 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-full flex items-center justify-center shadow-2xl ${
                  isSpinning ? 'animate-spin' : ''
                }`}
              >
                <Dices className="w-20 h-20 text-white" />
              </div>
            </div>

            {selectedMovie && !isSpinning && (
              <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-gray-50 dark:from-gray-700 dark:to-gray-600 rounded-2xl animate-slideUp">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {selectedMovie.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {selectedMovie.description}
                </p>
                <button
                  onClick={() => onMovieSelect(selectedMovie)}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors"
                >
                  Detayları Gör
                </button>
              </div>
            )}

            <button
              onClick={spinWheel}
              disabled={isSpinning}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
            >
              {isSpinning ? 'Çark Dönüyor...' : 'Çarkı Çevir!'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
