import { Star, Quote } from 'lucide-react';

export function Feedback() {
  const feedbacks = [
    {
      name: 'Aman Sharma',
      role: 'Daily Consumer',
      content: 'Absolutely love the crunch and the rich chocolate flavor. It\'s my go-to breakfast spread now!',
      rating: 5
    },
    {
      name: 'Priya Patel',
      role: 'Fitness Enthusiast',
      content: 'Finally a healthy spread that doesn\'t compromise on taste. High protein and zero added sugar is exactly what I needed.',
      rating: 5
    },
    {
      name: 'Rahul Verma',
      role: 'Home Chef',
      content: 'The quality of ingredients is evident. Use it in my smoothies and as a dip for fruits. Highly recommended!',
      rating: 5
    }
  ];

  return (
    <section className="py-12 sm:py-24 bg-emerald-50" id="feedback">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-5xl font-bold text-emerald-950 mb-2 sm:mb-4">
            Customer <span className="text-amber-500">Feedback</span>
          </h2>
          <p className="text-sm sm:text-xl text-emerald-700">What our community says</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {feedbacks.map((item, idx) => (
            <div 
              key={idx}
              className={`bg-white rounded-2xl p-4 sm:p-8 shadow-lg hover:shadow-xl transition-all relative ${idx === 2 ? 'col-span-2 lg:col-span-1' : ''}`}
            >
              <Quote className="absolute top-2 right-2 sm:top-4 sm:right-4 text-emerald-100 w-6 h-6 sm:w-10 sm:h-10" />
              <div className="flex gap-0.5 sm:gap-1 mb-2 sm:mb-4 relative z-10">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="fill-amber-400 text-amber-400 w-3 h-3 sm:w-[18px] sm:h-[18px]" />
                ))}
              </div>
              <p className="text-[10px] sm:text-base text-emerald-900 mb-3 sm:mb-6 italic relative z-10 line-clamp-3 sm:line-clamp-none">"{item.content}"</p>
              <div className="relative z-10 border-t border-emerald-50 pt-2 sm:pt-4">
                <p className="font-bold text-emerald-950 text-[10px] sm:text-base">{item.name}</p>
                <p className="text-[8px] sm:text-sm text-emerald-600">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
