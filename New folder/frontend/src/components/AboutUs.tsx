import React, { useEffect, useState } from 'react';
import { Award, Heart, Flame, BookOpen, Users, Sparkles, ArrowRight } from 'lucide-react';

const CERTIFICATIONS = [
  { icon: '🏆', title: 'Certified Master Chef', detail: 'International Culinary Standards' },
  { icon: '📚', title: '15+ Years Experience', detail: 'Professional Kitchen & Teaching' },
  { icon: '🌟', title: 'Michelin-Trained', detail: 'European & Indian Techniques' },
  { icon: '👥', title: '5000+ Students', detail: 'Worldwide Community' }
];

const PHILOSOPHY_PILLARS = [
  {
    icon: '🎨',
    title: 'Artistry',
    description: 'Cooking is an art form that requires precision, creativity, and soul. Every plate tells a story.'
  },
  {
    icon: '🌿',
    title: 'Authenticity',
    description: 'Honoring traditional methods while embracing modern techniques to create authentic experiences.'
  },
  {
    icon: '❤️',
    title: 'Community',
    description: 'Building connections through shared meals and cultural celebration of diverse Indian cuisines.'
  },
  {
    icon: '✨',
    title: 'Excellence',
    description: 'Meticulous attention to detail in ingredients, techniques, presentation, and every aspect of cooking.'
  }
];

const EXPERIENCE_TIMELINE = [
  {
    year: '2009',
    title: 'Culinary Foundation',
    description: 'Began formal culinary training at prestigious institutions in Delhi'
  },
  {
    year: '2012',
    title: 'Professional Chef',
    description: 'Worked at award-winning restaurants across North India and international kitchens'
  },
  {
    year: '2015',
    title: 'First Workshop',
    description: 'Launched intimate cooking workshops and established the foundation of teaching philosophy'
  },
  {
    year: '2018',
    title: 'Anamika\'s Culinary Atelier',
    description: 'Established the official culinary school with full-time courses and programs'
  },
  {
    year: '2020',
    title: 'Global Expansion',
    description: 'Expanded to online classes, reaching students across continents'
  },
  {
    year: '2024',
    title: 'Award Recognition',
    description: 'Recognized as a leading culinary educator and North Indian cuisine expert'
  }
];

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  index: number;
  isInView: boolean;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ year, title, description, index, isInView }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`flex gap-8 mb-12 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}
      style={{ transitionDelay: `${index * 100}ms` }}>
      {/* Left content (alternates) */}
      <div className={`flex-1 ${isEven ? 'text-right' : 'hidden'}`}>
        <div className={`transition-all duration-700 ${
          isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
        }`}>
          <p className="text-lg font-bold bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
            {year}
          </p>
          <h4 className="text-xl font-serif text-amber-950 mt-2">{title}</h4>
          <p className="text-amber-900/70 text-sm mt-2 leading-relaxed">{description}</p>
        </div>
      </div>

      {/* Center dot */}
      <div className="flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg"></div>
        <div className="w-1 h-20 bg-gradient-to-b from-amber-300 to-transparent mt-4"></div>
      </div>

      {/* Right content (alternates) */}
      <div className={`flex-1 ${!isEven ? '' : 'hidden'}`}>
        <div className={`transition-all duration-700 ${
          isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}>
          <p className="text-lg font-bold bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
            {year}
          </p>
          <h4 className="text-xl font-serif text-amber-950 mt-2">{title}</h4>
          <p className="text-amber-900/70 text-sm mt-2 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

interface PhilosophyPillarProps {
  pillar: typeof PHILOSOPHY_PILLARS[0];
  index: number;
  isInView: boolean;
}

const PhilosophyPillar: React.FC<PhilosophyPillarProps> = ({ pillar, index, isInView }) => {
  return (
    <div
      className={`p-8 rounded-2xl border-2 border-amber-100 bg-white transition-all duration-700 transform ${
        isInView
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <p className="text-5xl mb-4">{pillar.icon}</p>
      <h4 className="text-2xl font-serif text-amber-950 mb-3">{pillar.title}</h4>
      <p className="text-amber-900/70 leading-relaxed font-light">{pillar.description}</p>
    </div>
  );
};

export default function AboutUs() {
  const [isHeaderInView, setIsHeaderInView] = useState(false);
  const [isTimelineInView, setIsTimelineInView] = useState(false);

  useEffect(() => {
    setIsHeaderInView(true);
    const timer = setTimeout(() => setIsTimelineInView(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-gradient-to-b from-white via-amber-25 to-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-orange-100 to-transparent rounded-full blur-3xl opacity-20 -mr-48 -mt-48"></div>
      <div className="absolute bottom-1/2 left-0 w-96 h-96 bg-gradient-to-tr from-rose-100 to-transparent rounded-full blur-3xl opacity-20 -ml-48"></div>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center py-20 lg:py-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left content */}
            <div className={`transition-all duration-1000 ${
              isHeaderInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-amber-100 mb-6">
                <Heart className="w-4 h-4 text-amber-600" fill="currentColor" />
                <span className="text-sm font-medium text-amber-900">About Chef Anamika</span>
              </div>

              <h1 className="text-6xl sm:text-7xl font-serif text-amber-950 leading-tight mb-6">
                More Than Just
                <span className="block bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
                  Cooking Classes
                </span>
              </h1>

              <p className="text-lg text-amber-900/70 leading-relaxed mb-6 font-light">
                At Anamika's Culinary Atelier, cooking is not just a daily skill—it's an experience, an art, and a way to connect with the diverse cultures of India and the world.
              </p>

              <p className="text-amber-900/70 leading-relaxed mb-8 font-light">
                From mastering the perfect round chapati to crafting delicate rasgulla, we transform traditional cooking methods into a sophisticated journey of flavor, authenticity, and detail.
              </p>

              <button className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
                <span className="flex items-center justify-center gap-2">
                  Discover Our Classes
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>

            {/* Right side - Image placeholder with professional design */}
            <div className={`relative hidden lg:block transition-all duration-1000 delay-300 ${
              isHeaderInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}>
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-2xl">
                {/* Warm gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-200 via-orange-200 to-rose-300"></div>

                {/* Decorative elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full flex flex-col items-center justify-center gap-8">
                    <div className="text-7xl animate-bounce" style={{ animationDelay: '0s' }}>
                      👨‍🍳
                    </div>
                    <div className="absolute top-16 right-12 text-5xl animate-bounce" style={{ animationDelay: '0.2s' }}>
                      🍛
                    </div>
                    <div className="absolute bottom-20 left-12 text-5xl animate-bounce" style={{ animationDelay: '0.4s' }}>
                      🔥
                    </div>

                    {/* Rings */}
                    <div className="absolute inset-0 rounded-3xl border-2 border-white/30"></div>
                    <div className="absolute -inset-4 rounded-3xl border border-white/10"></div>
                  </div>
                </div>
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 max-w-xs z-20 border border-amber-100">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-8 h-8 text-amber-600" />
                    <div>
                      <p className="font-bold text-amber-950">15+ Years</p>
                      <p className="text-xs text-amber-900/60">Culinary Experience</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-amber-100 flex items-center gap-3">
                    <Users className="w-6 h-6 text-orange-600" />
                    <div>
                      <p className="font-bold text-amber-950">5000+ Students</p>
                      <p className="text-xs text-amber-900/60">Worldwide Community</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="relative z-10 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl border-2 border-amber-100 bg-white/80 backdrop-blur-sm transition-all duration-700 transform hover:shadow-xl hover:-translate-y-1 ${
                  isHeaderInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p className="text-5xl mb-4">{cert.icon}</p>
                <h4 className="text-lg font-serif text-amber-950 mb-2">{cert.title}</h4>
                <p className="text-sm text-amber-900/70 font-light">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="relative z-10 py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-serif text-amber-950 leading-tight mb-12 text-center">
            Our
            <span className="block bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
              Culinary Philosophy
            </span>
          </h2>

          <div className={`space-y-12 mb-16 transition-all duration-1000 ${
            isHeaderInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
            style={{ transitionDelay: '300ms' }}>
            <div className="bg-white rounded-2xl border-2 border-amber-100 p-8 lg:p-12 shadow-lg">
              <h3 className="text-3xl font-serif text-amber-950 mb-6">The Anamika's Experience</h3>
              <p className="text-amber-900/75 leading-relaxed mb-6 font-light text-lg">
                Indian cuisine is globally admired for its depth, diversity, and richness. A combination of South, North, East, and West food creates a unique flavor profile—something new to discover at every meal.
              </p>
              <p className="text-amber-900/75 leading-relaxed font-light text-lg">
                The complex blends of spices, cooking methods, and regional variations are often challenging to understand. We demystify this complexity and transform it into clarity, confidence, and culinary mastery.
              </p>
            </div>

            <div className="bg-white rounded-2xl border-2 border-amber-100 p-8 lg:p-12 shadow-lg">
              <h3 className="text-3xl font-serif text-amber-950 mb-6">Mindful Preparation</h3>
              <p className="text-amber-900/75 leading-relaxed mb-6 font-light text-lg">
                Each cooking session is meticulously planned. We thoughtfully select ingredients and focus on presentation as an essential art form. We don't simply share recipes—we teach the story behind every spice, how flavors harmonize, and the authentic techniques that honor culinary traditions.
              </p>
              <p className="text-amber-900/75 leading-relaxed font-light text-lg">
                From the source of spices to plating with precision, every detail matters. Beautiful presentation transforms a meal into an experience.
              </p>
            </div>

            <div className="bg-white rounded-2xl border-2 border-amber-100 p-8 lg:p-12 shadow-lg">
              <h3 className="text-3xl font-serif text-amber-950 mb-6">A Cultural Connection</h3>
              <p className="text-amber-900/75 leading-relaxed mb-6 font-light text-lg">
                Whether you're a home cook passionate about cooking, a traveler seeking cultural understanding, or a food enthusiast, our classes offer more than instruction—they create memories.
              </p>
              <p className="text-amber-900/75 leading-relaxed font-light text-lg">
                This is not just a cooking class. It's a transformative experience that bridges traditional cooking methods with modern techniques, inviting you on a flavorful journey of discovery.
              </p>
            </div>
          </div>

          {/* Philosophy Pillars */}
          <h3 className="text-3xl font-serif text-amber-950 mb-8 text-center">What We Stand For</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PHILOSOPHY_PILLARS.map((pillar, index) => (
              <PhilosophyPillar
                key={index}
                pillar={pillar}
                index={index}
                isInView={isHeaderInView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="relative z-10 py-20 lg:py-28 bg-gradient-to-r from-amber-100 via-orange-100 to-rose-100 rounded-3xl mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-serif text-amber-950 mb-6">
            Join Our Community
          </h2>
          <p className="text-amber-900/75 text-lg leading-relaxed mb-8 font-light max-w-2xl mx-auto">
            At Anamika's Culinary Atelier, each session is a celebration. You're not just learning—you're becoming part of a vibrant community of food lovers. Share meals, exchange stories, create memories, and discover that great cooking brings people together.
          </p>
          <button className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
            <span className="flex items-center justify-center gap-2">
              Start Your Journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative z-10 py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-serif text-amber-950 leading-tight mb-16 text-center">
            Our
            <span className="block bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <div className="hidden lg:block">
            {EXPERIENCE_TIMELINE.map((item, index) => (
              <TimelineItem
                key={index}
                year={item.year}
                title={item.title}
                description={item.description}
                index={index}
                isInView={isTimelineInView}
              />
            ))}
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {EXPERIENCE_TIMELINE.map((item, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl bg-white border-2 border-amber-100 transition-all duration-700 ${
                  isTimelineInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p className="text-lg font-bold bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent mb-2">
                  {item.year}
                </p>
                <h4 className="text-xl font-serif text-amber-950 mb-2">{item.title}</h4>
                <p className="text-amber-900/70 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-serif text-amber-950 mb-6">
            Ready to Transform Your Cooking?
          </h2>
          <p className="text-amber-900/70 text-lg mb-8 max-w-2xl mx-auto font-light">
            Experience the difference that passion, expertise, and authentic teaching can make. Join hundreds of satisfied students who have discovered their culinary potential.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
              <span className="flex items-center justify-center gap-2">
                Explore Courses
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button className="px-8 py-4 border-2 border-amber-600 text-amber-700 rounded-lg font-semibold text-lg hover:bg-amber-50 transition-all duration-300 flex items-center justify-center gap-2 group">
              Schedule Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}