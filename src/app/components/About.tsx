export function About() {
  return (
    <section className="py-12 sm:py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:gap-16 items-center">
          <div className="space-y-3 sm:space-y-6">
            <h2 className="text-2xl sm:text-5xl font-bold text-emerald-950">
              Our <span className="text-amber-500">Story</span>
            </h2>
            <p className="text-[10px] sm:text-xl text-emerald-700 leading-relaxed line-clamp-4 sm:line-clamp-none">
              NUTRIXFUEL was born out of a simple idea: that healthy eating should never be boring. 
              Founded in 2021, we've dedicated ourselves to crafting premium chocolate spreads.
            </p>
            <div className="pt-2 sm:pt-4 border-t border-emerald-50">
              <p className="font-bold text-emerald-950 text-[10px] sm:text-base">Nutrixfuel Team</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-emerald-50 rounded-3xl p-4 sm:p-12 border border-emerald-100 shadow-sm relative overflow-hidden group">
             <div className="relative z-10 text-center space-y-2 sm:space-y-4">
                <div className="text-3xl sm:text-6xl mb-1 sm:mb-4">🏆</div>
                <h3 className="text-sm sm:text-3xl font-bold text-emerald-950">Quality First</h3>
                <p className="text-[8px] sm:text-base text-emerald-700">ISO 9001:2015</p>
                <div className="flex justify-center gap-1 sm:gap-4 pt-1 sm:pt-4">
                   <div className="bg-white px-2 py-1 sm:px-4 sm:py-2 rounded-full shadow-sm text-[8px] sm:text-sm font-semibold text-emerald-800">Natural</div>
                   <div className="bg-white px-2 py-1 sm:px-4 sm:py-2 rounded-full shadow-sm text-[8px] sm:text-sm font-semibold text-emerald-800">India</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
