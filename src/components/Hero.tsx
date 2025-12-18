import { useState } from 'react';
import { Search, Play } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string) => void;
}

export function Hero({ onSearch }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  return (
    <section className="relative bg-gradient-to-r from-blue-900 to-purple-900 text-white py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Burçlara Göre Film Keşfedin
        </h1>
        <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto">
          12 Burç için kişiselleştirilmiş film önerileri, kategoriler ve en iyi IMDB puanlı filmler
        </p>
        
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Film ara..."
              className="flex-1 px-6 py-4 rounded-xl text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-blue-500/50"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-medium text-lg transition-colors flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              Ara
            </button>
          </div>
        </form>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-lg px-8 py-4 rounded-xl font-medium text-lg transition-all flex items-center gap-2">
            <Play className="w-5 h-5" />
            Fragman İzle
          </button>
          <div className="text-lg">
            <span className="font-bold">1000+</span> Film ve Dizi
          </div>
        </div>
      </div>
    </section>
  );
}