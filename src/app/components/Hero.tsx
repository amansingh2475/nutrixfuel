import { ShoppingBag } from 'lucide-react';
import productImage from '../../assets/product-main.png';

export function Hero() {
  const handleWhatsAppOrder = () => {
    const phoneNumber = '916391935526';
    const message = encodeURIComponent(`Hi! I would like to know more about NUTRIXFUEL products.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleLearnMore = () => {
    const element = document.getElementById('benefits');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
   <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="text-white space-y-8">
          <div className="space-y-4">
            <p className="text-amber-400 tracking-wider uppercase text-sm">Est. 2021</p>
            <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-amber-400">NUTRIXFUEL</span>
              <br />
              <span className="text-4xl lg:text-5xl">Nutri-Choc Crunch Spread</span>
            </h1>
            <p className="text-xl text-emerald-100 max-w-lg">
              Premium chocolate spreads crafted with hand-selected ingredients. Rich in protein, high in fiber, and absolutely delicious.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="bg-amber-400 hover:bg-amber-500 text-emerald-950 px-8 py-4 rounded-lg transition-all hover:scale-105 flex items-center gap-2 shadow-xl" onClick={handleWhatsAppOrder}>
              <ShoppingBag size={20} />
              Shop Now
            </button>
            <button className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-emerald-950 px-8 py-4 rounded-lg transition-all" onClick={handleLearnMore}>
              Learn More
            </button>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-6 pt-8">
            <div>
              <p className="text-3xl font-bold text-amber-400">100%</p>
              <p className="text-sm text-emerald-200">Natural</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-amber-400">High</p>
              <p className="text-sm text-emerald-200">Protein</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-amber-400">Zero</p>
              <p className="text-sm text-emerald-200">Added Sugar</p>
            </div>
          </div>
        </div>

        {/* Right content - Product image */}
        <div className="relative">
          <div className="relative z-10 animate-float">
            <img 
              src={productImage} 
              alt="NUTRIXFUEL Nutri-Choc Crunch Spread"
              className="w-full max-w-2xl mx-auto drop-shadow-2xl"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute top-1/4 -right-12 w-64 h-64 bg-amber-400 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-1/4 -left-12 w-64 h-64 bg-emerald-500 rounded-full opacity-20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}