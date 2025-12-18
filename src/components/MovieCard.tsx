import { Star, Play, Users } from 'lucide-react';
import { Movie } from '../lib/supabase';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

export function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-200 dark:bg-gray-700">
        <img
          src={movie.poster_url}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-blue-600 p-3 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-5 h-5 text-white fill-white" />
          </div>
        </div>
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-white font-semibold text-xs">{movie.imdb_rating}</span>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1 mb-1">
          {movie.title}
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
          {movie.description}
        </p>
        {movie.cast && (
          <div className="mt-2 flex items-center gap-1">
            <Users className="w-3 h-3 text-gray-500 dark:text-gray-400" />
            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
              {movie.cast}
            </p>
          </div>
        )}
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
            {movie.release_year}
          </span>
        </div>
      </div>
    </div>
  );
}