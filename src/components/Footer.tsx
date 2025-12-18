import { Film, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-xl">
              <Film className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">CineVerse</span>
          </div>

          <p className="text-center text-gray-400 max-w-md">
            Film keşfetmenin en keyifli yolu. Kategoriler, IMDb puanları, burç önerileri ve daha fazlasıyla mükemmel filmi bul.
          </p>

          <div className="flex items-center gap-2 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>for movie lovers</span>
          </div>

          <div className="text-sm text-gray-500">
            © 2024 CineVerse. Tüm hakları saklıdır.
          </div>
        </div>
      </div>
    </footer>
  );
}