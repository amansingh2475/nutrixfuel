import { CheckCircle } from 'lucide-react';

export function Ingredients() {
  const ingredients = [
    'Roasted Peanut (79%)',
    'Dry Mix Fruit Powder',
    'Raisin Seeds',
    'Milk Solid (SMP&WMP)',
    'Sesame Oil',
    'Emulsifier-E471 (100% Plant Based)',
    'Sugar',
    'AntiOxident'
  ];

  return (
    <section className="py-12 sm:py-24 bg-white" id="ingredients">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:gap-16 items-center">
          <div>
            <h2 className="text-xl sm:text-5xl font-bold text-emerald-950 mb-3 sm:mb-6">
              Hand Selected <span className="text-amber-500">Ingredients</span>
            </h2>
            <p className="text-xs sm:text-xl text-emerald-700 mb-4 sm:mb-8 line-clamp-3 sm:line-clamp-none">
              We believe in transparency and quality. Every ingredient is carefully selected.
            </p>
            
            <div className="space-y-1 sm:space-y-4">
              {ingredients.slice(0, 4).map((ingredient, idx) => (
                <div key={idx} className="flex items-center gap-1 sm:gap-3">
                  <CheckCircle className="text-amber-500 flex-shrink-0 w-3 h-3 sm:w-6 sm:h-6" />
                  <span className="text-[10px] sm:text-lg text-emerald-900 truncate">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-emerald-100 to-amber-50 rounded-3xl p-4 sm:p-12 flex items-center justify-center">
              <div className="text-center space-y-4 sm:space-y-8">
                <div className="space-y-1 sm:space-y-4">
                  <div className="text-2xl sm:text-6xl">🥜</div>
                  <p className="text-[10px] sm:text-2xl font-bold text-emerald-950">Premium Nuts</p>
                </div>
                <div className="space-y-1 sm:space-y-4">
                  <div className="text-2xl sm:text-6xl">💪</div>
                  <p className="text-[10px] sm:text-2xl font-bold text-emerald-950">Protein</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}