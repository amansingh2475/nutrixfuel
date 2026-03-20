import { Zap, Leaf, Heart, Shield, Sparkles, Award } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: 'Energy Booster',
      description: 'Natural energy to fuel your day with wholesome ingredients'
    },
    {
      icon: Leaf,
      title: 'High Protein',
      description: 'Packed with protein to support your active lifestyle'
    },
    {
      icon: Heart,
      title: 'Healthy Fats',
      description: 'Contains healthy fats from premium nuts and seeds'
    },
    {
      icon: Shield,
      title: 'Rich in Fibre',
      description: 'High fiber content for better digestive health'
    },
    {
      icon: Sparkles,
      title: 'Vitamins & Minerals',
      description: 'Essential vitamins and minerals for overall wellness'
    },
    {
      icon: Award,
      title: '0% Cholesterol & Trans Fat',
      description: 'Heart-healthy spread with zero cholesterol and trans fats'
    }
  ];

  return (
    <section className="py-12 sm:py-24 bg-emerald-950 text-white" id="benefits">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-5xl font-bold mb-2 sm:mb-4">
            <span className="text-amber-400">Why Choose</span> NUTRIXFUEL?
          </h2>
          <p className="text-sm sm:text-xl text-emerald-200 max-w-2xl mx-auto">
            Premium quality ingredients meet exceptional nutritional benefits
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={idx}
                className="bg-emerald-900/50 backdrop-blur-sm rounded-xl p-4 sm:p-8 hover:bg-emerald-900 transition-all group border border-emerald-800"
              >
                <div className="bg-amber-400 w-8 h-8 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="text-emerald-950 w-5 h-5 sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-sm sm:text-2xl font-bold mb-1 sm:mb-3 text-amber-400">{benefit.title}</h3>
                <p className="text-[10px] sm:text-base text-emerald-200 line-clamp-2 sm:line-clamp-none">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}