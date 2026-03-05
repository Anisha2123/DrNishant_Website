import React, { useEffect, useState } from 'react';
import { Check, Zap, Award, Utensils, Calendar } from 'lucide-react';

const COURSES = [
  {
    id: 1,
    duration: '1 Month',
    weeks: 4,
    price: '₹4,999',
    originalPrice: '₹6,999',
    title: 'Starter Program',
    description: 'Perfect introduction to North Indian cooking fundamentals',
    highlights: [
      '12 live cooking sessions',
      'Learn 8-10 signature recipes',
      'Basic knife skills & techniques',
      'Access to recipe videos',
      'Community support',
      'Certificate of completion'
    ],
    level: 'Beginner',
    popular: false,
    emoji: '🌶️'
  },
  {
    id: 2,
    duration: '3 Months',
    weeks: 12,
    price: '₹12,999',
    originalPrice: '₹17,999',
    title: 'Intermediate Mastery',
    description: 'Master traditional recipes and advanced techniques',
    highlights: [
      '36 live cooking sessions',
      'Learn 25+ authentic recipes',
      'Advanced spice blending',
      'Meal planning & nutrition',
      'One-on-one guidance',
      'Professional recipe guide',
      'Lifetime video access',
      'Certificate of expertise'
    ],
    level: 'Intermediate',
    popular: true,
    emoji: '👨‍🍳',
    badge: 'MOST POPULAR'
  },
  {
    id: 3,
    duration: '6 Months',
    weeks: 24,
    price: '₹22,999',
    originalPrice: '₹32,999',
    title: 'Professional Chef',
    description: 'Become proficient in all aspects of North Indian cuisine',
    highlights: [
      '72 live cooking sessions',
      'Master 50+ recipes',
      'Tandoor & clay pot cooking',
      'Menu creation & presentation',
      'Business fundamentals',
      'Catering guidance',
      'Personal mentorship',
      'Lifetime video access',
      'Professional certification'
    ],
    level: 'Advanced',
    popular: false,
    emoji: '🏆'
  },
  {
    id: 4,
    duration: '1 Year',
    weeks: 52,
    price: '₹39,999',
    originalPrice: '₹59,999',
    title: 'Master Chef Program',
    description: 'Comprehensive mastery with chef-level expertise and business skills',
    highlights: [
      '120+ live cooking sessions',
      'Master 100+ recipes',
      'All cooking methods & styles',
      'Regional specialties',
      'Food styling & photography',
      'Recipe development',
      'Business & marketing',
      'Kitchen management',
      'Exclusive mentorship',
      'Lifetime access & updates',
      'Premium certification',
      'Career guidance'
    ],
    level: 'Master',
    popular: false,
    emoji: '👑'
  }
];

interface CourseCardProps {
  course: typeof COURSES[0];
  index: number;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    // Simulate intersection observer for animation trigger
    const timer = setTimeout(() => setIsInView(true), 100 + index * 150);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      className={`relative transition-all duration-700 transform ${
        isInView
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background accent */}
      <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${
        course.popular
          ? 'from-amber-200 via-orange-200 to-rose-200'
          : 'from-amber-100 to-orange-100'
      } opacity-0 ${isHovered ? 'opacity-40' : ''} blur transition-opacity duration-300 -z-10`}></div>

      {/* Card container */}
      <div className={`relative bg-white rounded-2xl overflow-hidden border transition-all duration-300 ${
        course.popular
          ? 'border-amber-200 shadow-2xl'
          : 'border-amber-100 shadow-lg'
      } ${isHovered ? 'shadow-2xl -translate-y-2' : ''}`}>

        {/* Popular badge */}
        {course.badge && (
          <div className="absolute top-6 right-6 z-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
              <Zap className="w-3 h-3" fill="currentColor" />
              {course.badge}
            </div>
          </div>
        )}

        {/* Header section */}
        <div className={`p-8 pb-6 border-b border-amber-100 transition-all duration-300 ${
          course.popular ? 'bg-gradient-to-br from-amber-50 to-orange-50' : 'bg-white'
        }`}>
          <div className="flex items-start justify-between mb-4">
            <div className="text-5xl">{course.emoji}</div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 mb-1">
                {course.level}
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-amber-950">{course.price}</span>
                <span className="text-sm text-amber-600 line-through">{course.originalPrice}</span>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-serif text-amber-950 mb-2">{course.title}</h3>
          <p className="text-sm text-amber-900/70">{course.description}</p>

          {/* Duration tag */}
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full text-sm font-medium text-amber-700 border border-amber-200">
            <Calendar className="w-4 h-4" />
            {course.duration} Program
          </div>
        </div>

        {/* Highlights section */}
        <div className="p-8">
          <h4 className="text-sm font-bold uppercase tracking-widest text-amber-900 mb-5">
            What You'll Learn
          </h4>

          <ul className="space-y-3 mb-8">
            {course.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-3 transition-all duration-300 ${
                  isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}
                style={{ transitionDelay: `${100 + index * 150 + idx * 30}ms` }}
              >
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
                <span className="text-sm text-amber-900/80 leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <button className={`w-full group relative px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 overflow-hidden ${
            course.popular
              ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg hover:shadow-2xl hover:scale-105'
              : 'border-2 border-amber-600 text-amber-700 hover:bg-amber-50'
          }`}>
            <span className="relative z-10 flex items-center justify-center gap-2">
              Enroll Now
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
            {course.popular && (
              <div className="absolute inset-0 bg-gradient-to-r from-amber-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
            )}
          </button>

          {/* Course stats */}
          <div className="mt-6 pt-6 border-t border-amber-100 flex items-center justify-around text-center">
            <div>
              <p className="text-2xl font-bold text-amber-950">{course.weeks}</p>
              <p className="text-xs text-amber-900/60 uppercase tracking-widest mt-1">Sessions</p>
            </div>
            <div className="w-px h-12 bg-amber-200"></div>
            <div>
              <Award className="w-6 h-6 text-orange-600 mx-auto mb-1" />
              <p className="text-xs text-amber-900/60 uppercase tracking-widest">Certificate</p>
            </div>
            <div className="w-px h-12 bg-amber-200"></div>
            <div>
              <Utensils className="w-6 h-6 text-rose-600 mx-auto mb-1" />
              <p className="text-xs text-amber-900/60 uppercase tracking-widest">Recipes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Courses() {
  const [isHeaderInView, setIsHeaderInView] = useState(false);

  useEffect(() => {
    setIsHeaderInView(true);
  }, []);

  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-br from-white via-amber-50 to-orange-50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-100 to-transparent rounded-full blur-3xl opacity-20 -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-rose-100 to-transparent rounded-full blur-3xl opacity-20 -ml-48 -mb-48"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 lg:mb-24 transition-all duration-1000 ${
          isHeaderInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-amber-100 mb-6">
            <Utensils className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-900">Cooking Courses</span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-amber-950 leading-tight mb-6">
            Choose Your
            <span className="block bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
              Learning Journey
            </span>
          </h2>

          <p className="text-lg text-amber-900/70 max-w-2xl mx-auto font-light">
            From beginner to master chef, we have the perfect course to match your culinary goals and pace.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {COURSES.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className={`mt-20 pt-20 border-t border-amber-200 text-center transition-all duration-1000 delay-700 ${
          isHeaderInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h3 className="text-3xl sm:text-4xl font-serif text-amber-950 mb-4">
            Questions About Our Courses?
          </h3>
          <p className="text-amber-900/70 max-w-2xl mx-auto mb-8">
            Schedule a free consultation with Anamika to find the perfect course for your goals.
          </p>

          <button className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
            <span className="flex items-center justify-center gap-2">
              Book Free Consultation
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}