import { ChevronLeft, ChevronRight, Apple, Milk, Croissant, Coffee, Candy, ShoppingBasket, Sparkles } from 'lucide-react';
import { useRef } from 'react';

const categories = [
  { id: 1, name: 'Fresh Produce', icon: Apple, color: 'from-green-400 to-emerald-500', count: 4 },
  { id: 2, name: 'Dairy', icon: Milk, color: 'from-blue-400 to-cyan-500', count: 4 },
  { id: 3, name: 'Bakery', icon: Croissant, color: 'from-amber-400 to-orange-500', count: 2 },
  { id: 4, name: 'Beverages', icon: Coffee, color: 'from-teal-400 to-green-500', count: 3 },
  { id: 5, name: 'Snacks', icon: Candy, color: 'from-pink-400 to-rose-500', count: 2 },
  { id: 6, name: 'Pantry', icon: ShoppingBasket, color: 'from-emerald-400 to-green-500', count: 3 },
  { id: 7, name: 'Household', icon: Sparkles, color: 'from-purple-400 to-indigo-500', count: 2 },
];

interface CategorySliderProps {
  onCategorySelect?: (category: string) => void;
  selectedCategory?: string | null;
}

export default function CategorySlider({ onCategorySelect, selectedCategory }: CategorySliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative group">
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
        <button
          onClick={() => onCategorySelect?.(null as any)}
          className={`text-sm font-medium transition-colors ${
            selectedCategory === null
              ? 'text-green-600'
              : 'text-gray-600 hover:text-green-600'
          }`}
        >
          View All
        </button>
      </div>

      {/* Scroll Buttons */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50 -ml-4"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50 -mr-4"
      >
        <ChevronRight className="w-5 h-5 text-gray-700" />
      </button>

      {/* Categories */}
      <div
        ref={scrollRef}
        className="flex space-x-4 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
      >
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.name;
          
          return (
            <button
              key={category.id}
              onClick={() => onCategorySelect?.(category.name)}
              className={`flex-shrink-0 group/card transition-all ${
                isSelected ? 'scale-105' : 'hover:scale-105'
              }`}
            >
              <div
                className={`w-40 h-40 rounded-2xl bg-gradient-to-br ${category.color} p-6 flex flex-col items-center justify-center text-white shadow-lg transition-all ${
                  isSelected
                    ? 'ring-4 ring-green-600 ring-offset-2 shadow-2xl'
                    : 'hover:shadow-2xl'
                }`}
              >
                <Icon className="w-12 h-12 mb-3" />
                <h3 className="font-semibold text-center text-sm mb-1">{category.name}</h3>
                <p className="text-xs opacity-90">{category.count} items</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

