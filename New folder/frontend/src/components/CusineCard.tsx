import React, { useEffect, useState } from 'react';
import { ChefHat, Flame, Leaf, Egg, Utensils, Star } from 'lucide-react';

const CUISINE_DATA = {
  overview: {
    title: "North Indian Cuisine",
    description: "North Indian cuisine is known for its rich culture, aromatic spices, and exquisite flavors. Highly influenced by Mughals, Persians, and Central Asian traditions, this cuisine celebrates wheat-based breads, dairy products, and a sophisticated blend of spices.",
    highlights: [
      { icon: "🌾", text: "Wheat-based breads (Roti, Naan, Paratha, Puri)" },
      { icon: "🥛", text: "Dairy products (Curd, Buttermilk, Lassi)" },
      { icon: "🌶️", text: "Aromatic spices (Cumin, Garam Masala, Cardamom)" },
      { icon: "🔥", text: "Tandoor cooking (Traditional clay oven)" }
    ],
    regions: "Rajasthan • Gujarat • Maharashtra • Punjab • Haryana • Himachal Pradesh • Uttar Pradesh • Bihar • Jammu-Kashmir"
  },
  categories: [
    {
      id: 'breads',
      name: 'Breads',
      icon: '🍞',
      color: 'amber',
      description: 'Traditional wheat-based breads that are staples of North Indian cuisine',
      dishes: [
        'Butter Naan',
        'Tandoori Roti',
        'Tava Roti',
        'Stuffed Paratha (Aalu, Paneer, Gobhi)',
        'Laccha Paratha',
        'Puri',
        'Miss Roti',
        'Mix Roti'
      ]
    },
    {
      id: 'vegetables',
      name: 'Vegetable Main Courses',
      icon: '🥬',
      color: 'green',
      description: 'Rich and flavorful vegetable curries with aromatic spices',
      dishes: [
        'Shahi Paneer / Matar Paneer / Paneer Lababdar / Palak Paneer',
        'Chhole',
        'Gatte ki Sabji',
        'Pitor ki Sabji',
        'Aalu Gobhi',
        'Dum Aalu',
        'Daal Makhni / Shahi Daal / Daal Tadka',
        'Rajma Chawal',
        'Curry'
      ]
    },
    {
      id: 'non-veg',
      name: 'Non-Vegetarian',
      icon: '🍗',
      color: 'rose',
      description: 'Meat-based delicacies with traditional spice blends',
      dishes: [
        'Mutton Korma',
        'Rogan Josh',
        'Butter Chicken',
        'Tandoori Chicken',
        'Chicken Tikka Masala'
      ]
    },
    {
      id: 'rice',
      name: 'Rice Dishes',
      icon: '🍚',
      color: 'orange',
      description: 'Fragrant rice preparations infused with spices',
      dishes: [
        'Jeera Rice',
        'Pulao',
        'Chicken Biryani',
        'Veg Biryani',
        'Kashmiri Pulao',
        'Curry-Rice'
      ]
    },
    {
      id: 'starters',
      name: 'Starters & Snacks',
      icon: '🥟',
      color: 'yellow',
      description: 'Crispy appetizers perfect for any occasion',
      dishes: [
        'Aloo Tikki',
        'Samosa',
        'Kachori',
        'Mirchi Bada',
        'Bread Pakora',
        'Vada Pav',
        'Pav Bhaji'
      ]
    },
    {
      id: 'desserts',
      name: 'Desserts & Sweets',
      icon: '🍬',
      color: 'fuchsia',
      description: 'Traditional sweet delicacies that end meals perfectly',
      dishes: [
        'Gulab Jamun',
        'Gajar Ka Halwa',
        'Rasmalai',
        'Moong Daal ka Halwa',
        'Rasgulla',
        'Sonapapdi',
        'Kaju Katli',
        'Jalebi',
        'Feeni',
        'Ghevar',
        'Rabdi',
        'Sondesh',
        'Cheena Toast',
        'Malpua',
        'Puranpoli',
        'Milk Cake'
      ]
    }
  ]
};

interface DishItemProps {
  dish: string;
  index: number;
  isInView: boolean;
  categoryColor: string;
}

const DishItem: React.FC<DishItemProps> = ({ dish, index, isInView, categoryColor }) => {
  return (
    <div
      className={`flex items-start gap-3 transition-all duration-500 ${
        isInView
          ? 'opacity-100 translate-x-0'
          : 'opacity-0 translate-x-4'
      }`}
      style={{ transitionDelay: `${index * 40}ms` }}
    >
      <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-${categoryColor}-300 to-${categoryColor}-500 flex items-center justify-center mt-0.5 shadow-md`}>
        <span className="text-xs font-bold text-white">✓</span>
      </div>
      <span className="text-sm text-amber-900/85 leading-relaxed font-light">{dish}</span>
    </div>
  );
};

interface CategoryCardProps {
  category: typeof CUISINE_DATA.categories[0];
  index: number;
  isInView: boolean;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, index, isInView }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDishes, setShowDishes] = useState(false);

  const colorMap: Record<string, string> = {
    'amber': 'from-amber-400 to-amber-600',
    'green': 'from-emerald-400 to-emerald-600',
    'rose': 'from-rose-400 to-rose-600',
    'orange': 'from-orange-400 to-orange-600',
    'yellow': 'from-yellow-400 to-yellow-600',
    'fuchsia': 'from-fuchsia-400 to-fuchsia-600'
  };

  const bgColorMap: Record<string, string> = {
    'amber': 'bg-amber-50 border-amber-200',
    'green': 'bg-green-50 border-emerald-200',
    'rose': 'bg-rose-50 border-rose-200',
    'orange': 'bg-orange-50 border-orange-200',
    'yellow': 'bg-yellow-50 border-yellow-200',
    'fuchsia': 'bg-fuchsia-50 border-fuchsia-200'
  };

  return (
    <div
      className={`transition-all duration-700 transform ${
        isInView
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {/* Card */}
      <div className={`relative rounded-2xl border-2 overflow-hidden transition-all duration-300 bg-white shadow-lg ${
        isExpanded
          ? `shadow-2xl -translate-y-1 ${bgColorMap[category.color]} border-${category.color}-300`
          : `border-${category.color}-100 ${bgColorMap[category.color]}`
      }`}>

        {/* Header */}
        <button
          onClick={() => setShowDishes(!showDishes)}
          className="w-full p-6 text-left transition-all duration-300"
        >
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              <div className={`text-4xl`}>{category.icon}</div>
              <div>
                <h3 className="text-xl font-serif text-amber-950 font-semibold">
                  {category.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 mt-1">
                  {category.dishes.length} Dishes
                </p>
              </div>
            </div>
            <div className={`transform transition-transform duration-300 ${showDishes ? 'rotate-180' : ''}`}>
              <ChefHat className="w-6 h-6 text-amber-600" />
            </div>
          </div>

          <p className="text-sm text-amber-900/70 leading-relaxed">
            {category.description}
          </p>
        </button>

        {/* Dishes section */}
        <div className={`overflow-hidden transition-all duration-500 ${
          showDishes
            ? 'max-h-96 opacity-100'
            : 'max-h-0 opacity-0'
        }`}>
          <div className="px-6 pb-6 border-t border-amber-200 space-y-3">
            {category.dishes.map((dish, idx) => (
              <DishItem
                key={idx}
                dish={dish}
                index={idx}
                isInView={showDishes}
                categoryColor={category.color}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Cuisine() {
  const [isHeaderInView, setIsHeaderInView] = useState(false);
  const [activeHighlight, setActiveHighlight] = useState(0);

  useEffect(() => {
    setIsHeaderInView(true);

    // Auto-rotate highlights
    const interval = setInterval(() => {
      setActiveHighlight((prev) => (prev + 1) % CUISINE_DATA.overview.highlights.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-br from-white via-amber-25 to-orange-25 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-bl from-orange-100 to-transparent rounded-full blur-3xl opacity-30 -mr-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-rose-100 to-transparent rounded-full blur-3xl opacity-20 -ml-48 -mb-48"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className={`mb-20 transition-all duration-1000 ${
          isHeaderInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-amber-100 mb-6">
            <Flame className="w-4 h-4 text-amber-600" fill="currentColor" />
            <span className="text-sm font-medium text-amber-900">Our Cuisine</span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-amber-950 leading-tight mb-6">
            Master the Rich
            <span className="block bg-gradient-to-r from-amber-700 via-orange-600 to-rose-600 bg-clip-text text-transparent">
              Flavors of North India
            </span>
          </h2>

          <p className="text-lg text-amber-900/70 max-w-3xl font-light leading-relaxed mb-8">
            {CUISINE_DATA.overview.description}
          </p>

          {/* Regions highlight */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-lg text-sm text-amber-900 font-medium">
            <Utensils className="w-4 h-4" />
            {CUISINE_DATA.overview.regions}
          </div>
        </div>

        {/* Highlights Section */}
        <div className="mb-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CUISINE_DATA.overview.highlights.map((highlight, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border-2 border-amber-100 transition-all duration-500 cursor-pointer ${
                activeHighlight === idx
                  ? 'bg-gradient-to-br from-amber-100 to-orange-100 border-amber-300 shadow-lg scale-105'
                  : 'bg-white hover:bg-amber-50'
              }`}
              onMouseEnter={() => setActiveHighlight(idx)}
            >
              <p className="text-4xl mb-3">{highlight.icon}</p>
              <p className="text-sm text-amber-900 leading-relaxed font-light">
                {highlight.text}
              </p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="relative my-20 flex items-center justify-center">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
          <div className="relative bg-white px-4">
            <Flame className="w-6 h-6 text-amber-600" fill="currentColor" />
          </div>
        </div>

        {/* Categories Section */}
        <div className={`transition-all duration-1000 delay-300 ${
          isHeaderInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="mb-12">
            <h3 className="text-4xl font-serif text-amber-950 mb-2">What You'll Master</h3>
            <p className="text-amber-900/70 font-light">Click on any category to explore the dishes you'll learn to prepare</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CUISINE_DATA.categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                index={index}
                isInView={isHeaderInView}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`mt-20 pt-20 border-t border-amber-200 text-center transition-all duration-1000 delay-700 ${
          isHeaderInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h3 className="text-3xl sm:text-4xl font-serif text-amber-950 mb-4">
            Ready to Master North Indian Cooking?
          </h3>
          <p className="text-amber-900/70 max-w-2xl mx-auto mb-8 font-light">
            Learn from Anamika and discover the secrets behind these authentic recipes. Each course is designed to build your skills from basics to mastery.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
              <span className="flex items-center justify-center gap-2">
                Explore Courses
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </button>

            <button className="px-8 py-4 border-2 border-amber-600 text-amber-700 rounded-lg font-semibold text-lg hover:bg-amber-50 transition-all duration-300 flex items-center justify-center gap-2 group">
              Learn More
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}