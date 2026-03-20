export function Certifications() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-emerald-50" id="certifications">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-emerald-950 mb-4">
            Quality <span className="text-amber-500">Certified</span>
          </h2>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
            ISO 9001:2015 certified and FDA approved for your safety and satisfaction
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Certification Details */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-emerald-950 mb-4">🏆 Certifications</h3>
            <ul className="space-y-3 text-emerald-800">
              <li className="flex items-center gap-3">
                <span className="text-amber-500 text-xl">✓</span>
                <span>FDA Approved</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-amber-500 text-xl">✓</span>
                <span>ISO 22000-2018 Certified</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-amber-500 text-xl">✓</span>
                <span>GMP Certified</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-amber-500 text-xl">✓</span>
                <span>Made in India</span>
              </li>
            </ul>
          </div>

          {/* Nutrition Information */}
          <div className="bg-amber-50 rounded-xl p-8 border-2 border-amber-200">
            <h3 className="text-2xl font-bold text-emerald-950 mb-4">📊 Nutrition Serve</h3>
            <div className="space-y-3 text-emerald-800">
              <p>
                <strong>Serving Size:</strong> 32g per serve
              </p>
              <p>
                <strong>Energy:</strong> 192.32 kcal per serve
              </p>
              <p>
                <strong>Nutritional Value:</strong> High Protein & Fiber as per RDA, ICMR UN 2020
              </p>
            </div>
          </div>
        </div>

        {/* Ways to Enjoy */}
        <div className="bg-white rounded-2xl p-12 shadow-xl">
          <h3 className="text-3xl font-bold text-emerald-950 mb-8 text-center">🍞 Ways to Enjoy NUTRIXFUEL</h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl mb-4">🍞</div>
              <h4 className="font-bold text-emerald-950 mb-2">On Toast</h4>
              <p className="text-emerald-700 text-sm">Spread on your morning toast for a delicious breakfast</p>
            </div>
            <div>
              <div className="text-5xl mb-4">🥞</div>
              <h4 className="font-bold text-emerald-950 mb-2">With Pancakes</h4>
              <p className="text-emerald-700 text-sm">Perfect topping for pancakes and waffles</p>
            </div>
            <div>
              <div className="text-5xl mb-4">🍎</div>
              <h4 className="font-bold text-emerald-950 mb-2">Fruit Dip</h4>
              <p className="text-emerald-700 text-sm">Great for dipping fruits and snacks</p>
            </div>
            <div>
              <div className="text-5xl mb-4">🥤</div>
              <h4 className="font-bold text-emerald-950 mb-2">In Smoothies</h4>
              <p className="text-emerald-700 text-sm">Add a spoonful to your favorite smoothie</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}