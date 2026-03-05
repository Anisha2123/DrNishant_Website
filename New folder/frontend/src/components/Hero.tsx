import React, { useEffect, useState } from 'react';
import { ChevronRight, Clock, Users, Flame } from 'lucide-react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 relative overflow-hidden">
      {/* Subtle ambient elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-100 to-transparent rounded-full blur-3xl opacity-30 -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-rose-100 to-transparent rounded-full blur-3xl opacity-20 -ml-48 -mb-48"></div>

      {/* Content container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full py-20 lg:py-0">
          {/* Left content */}
          <div className={`space-y-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-amber-100">
              <Flame className="w-4 h-4 text-amber-600" fill="currentColor" />
              <span className="text-sm font-medium text-amber-900">Learn from Master Chef Anamika</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-amber-950 leading-tight">
                Discover the
                <span className="block bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
                  Art of Indian Cooking
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-amber-900/70 leading-relaxed max-w-lg font-light">
                Master authentic recipes, traditional techniques, and culinary secrets passed down through generations. From everyday meals to celebration feasts.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
                <span className="flex items-center justify-center gap-2">
                  Enroll Now
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-amber-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity -z-10 duration-300"></div>
              </button>

              <button className="px-8 py-4 border-2 border-amber-700 text-amber-900 rounded-lg font-semibold text-lg hover:bg-white/50 transition-all duration-300 flex items-center justify-center gap-2 group">
                Explore Classes
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-amber-200">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-amber-600" />
                  <p className="font-bold text-amber-950 text-lg">2,500+</p>
                </div>
                <p className="text-sm text-amber-900/60">Students Trained</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  <p className="font-bold text-amber-950 text-lg">50+</p>
                </div>
                <p className="text-sm text-amber-900/60">Classes</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-rose-600" />
                  <p className="font-bold text-amber-950 text-lg">10+</p>
                </div>
                <p className="text-sm text-amber-900/60">Years Expert</p>
              </div>
            </div>
          </div>

          {/* Right side - Image placeholder with professional design */}
          <div className={`relative hidden lg:block transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-2xl">
              {/* Warm gradient background that suggests cooking imagery */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-200 via-orange-200 to-rose-300"></div>

              {/* Decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Cooking-inspired geometric patterns */}
                  <div className="absolute top-8 right-8 w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-4xl">🍲</span>
                  </div>
                  <div className="absolute bottom-12 left-8 w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-3xl">🌶️</span>
                  </div>
                  <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-5xl">👨‍🍳</span>
                  </div>

                  {/* Animated accent circle */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-white/30"></div>
                  <div className="absolute -inset-4 rounded-3xl border border-white/10"></div>

                  {/* Central message */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <p className="text-white text-sm font-semibold uppercase tracking-widest opacity-80">Ready to transform</p>
                      <p className="text-white text-3xl sm:text-4xl font-serif opacity-90">Your Kitchen?</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating card element */}
            <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-6 max-w-xs z-20 border border-amber-100">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center text-2xl flex-shrink-0">
                  ⭐
                </div>
                <div>
                  <p className="font-bold text-amber-950">Certified Training</p>
                  <p className="text-sm text-amber-900/60">Get industry-recognized certification upon completion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
    </div>
  );
}