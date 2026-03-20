import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <h3 className="text-xl sm:text-3xl font-bold text-amber-400">NUTRIXFUEL</h3>
            <p className="text-xs sm:text-base text-emerald-200">
              Premium chocolate spreads since 2021
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-emerald-900 hover:bg-amber-400 hover:text-emerald-950 p-2 rounded-lg transition-all">
                <Facebook size={18} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="bg-emerald-900 hover:bg-amber-400 hover:text-emerald-950 p-2 rounded-lg transition-all">
                <Instagram size={18} className="sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm sm:text-xl font-bold mb-2 sm:mb-4 text-amber-400">Links</h4>
            <ul className="space-y-1 sm:space-y-2 text-[10px] sm:text-base">
              <li><a href="#products" className="text-emerald-200 hover:text-amber-400 transition-colors">Products</a></li>
              <li><a href="#benefits" className="text-emerald-200 hover:text-amber-400 transition-colors">Benefits</a></li>
              <li><a href="#feedback" className="text-emerald-200 hover:text-amber-400 transition-colors">Feedback</a></li>
              <li><a href="#about" className="text-emerald-200 hover:text-amber-400 transition-colors">About</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-sm sm:text-xl font-bold mb-2 sm:mb-4 text-amber-400">Support</h4>
            <ul className="space-y-1 sm:space-y-2 text-[10px] sm:text-base">
              <li><a href="mailto:nutrixfuel@gmail.com" className="text-emerald-200 hover:text-amber-400 transition-colors">Help</a></li>
              <li><a href="https://wa.me/916391935526" className="text-emerald-200 hover:text-amber-400 transition-colors">Order</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-sm sm:text-xl font-bold mb-2 sm:mb-4 text-amber-400">Contact</h4>
            <ul className="space-y-2 text-[10px] sm:text-base">
              <li className="flex items-center gap-2 text-emerald-200">
                <Mail size={14} className="sm:w-4 sm:h-4" />
                <span className="truncate">nutrixfuel@gmail.com</span>
              </li>
              <li className="flex items-center gap-2 text-emerald-200">
                <Phone size={14} className="sm:w-4 sm:h-4" />
                <span>+91 63919 35526</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-800 mt-8 sm:mt-12 pt-4 sm:pt-8 text-center text-emerald-200">
          <p className="text-[8px] sm:text-sm">&copy; 2026 NUTRIXFUEL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}