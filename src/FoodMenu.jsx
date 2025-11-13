import React, { useState, useEffect, useRef } from 'react';

function MenuPage({ onBackClick }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const menuData = [
    {
      id: 'curries',
      icon: '🟩',
      title: 'CURRIES (VEG)',
      color: '#22c55e',
      items: [
        { name: 'Chana Masala', price: 0 },
        { name: 'Veg Stew', price: 0 },
        { name: 'Veg Kadai', price: 0 },
        { name: 'Dal Fry', price: 0 },
        { name: 'Green Peas Masala', price: 0 },
        { name: 'Mix Veg Masala', price: 0 }
      ]
    },
    {
      id: 'meals',
      icon: '🟩',
      title: 'MEALS',
      color: '#22c55e',
      items: [
        { name: 'Veg Meals', price: 0 },
        { name: 'Fish Curry Meals', price: 0 },
        { name: 'Chicken Curry Meals', price: 0 }
      ]
    },
    {
      id: 'egg',
      icon: '🟨',
      title: 'EGG',
      color: '#eab308',
      items: [
        { name: 'Egg Curry', price: 0 },
        { name: 'Egg Roast', price: 0 },
        { name: 'Egg Masala', price: 0 },
        { name: 'Omelette', price: 0 },
        { name: 'Egg Burji', price: 0 }
      ]
    },
    {
      id: 'kappa',
      icon: '🟧',
      title: 'KAPPA / TAPIOCA',
      color: '#f97316',
      items: [
        { name: 'Kappa', price: 0 },
        { name: 'Kappa Biryani (Fish)', price: 0 },
        { name: 'Kappa Biryani (Prawns)', price: 0 },
        { name: 'Kappa Biryani (Chicken)', price: 0 },
        { name: 'Paal Kappa', price: 0 },
        { name: 'Paal Kappa Chicken (Boneless) Combo', price: 0 },
        { name: 'Paal Kappa Fish Curry Combo', price: 0 },
        { name: 'Chicken Kappa Biryani', price: 0 },
        { name: 'Fish Kappa Biryani', price: 0 },
        { name: 'Prawns Kappa Biryani', price: 0 }
      ]
    },
    {
      id: 'chicken',
      icon: '🟥',
      title: 'CHICKEN',
      color: '#ef4444',
      items: [
        { name: 'Chicken Roast', price: 0 },
        { name: 'Chicken Perattu', price: 0 },
        { name: 'Chicken Ullarthu', price: 0 },
        { name: 'Chicken Chettinadu', price: 0 },
        { name: 'Chicken Thoran', price: 0 },
        { name: 'Chicken Kondattum', price: 0 },
        { name: 'Chicken Pollichadu', price: 0 },
        { name: 'Chicken 65', price: 0 },
        { name: 'Chicken Special Fry', price: 0 },
        { name: 'Chicken Nirvana', price: 0 },
        { name: 'Chicken Stew', price: 0 },
        { name: 'Chicken Curry', price: 0 },
        { name: 'Kadai Chicken', price: 0 }
      ]
    },
    {
      id: 'seafood',
      icon: '🐟',
      title: 'SEAFOOD',
      color: '#3b82f6',
      items: [
        { name: 'Fish Curry', price: 0 },
        { name: 'Ayala Fry', price: 0 },
        { name: 'Mathi Fry (2 pieces)', price: 0 },
        { name: 'Tuna Fry', price: 0 },
        { name: 'Natholi Fry', price: 0 },
        { name: 'Natholi Peera', price: 0 },
        { name: 'Fish Molee', price: 0 },
        { name: 'Karimeen Fry', price: 0 },
        { name: 'Neymeen Fry', price: 0 },
        { name: 'Special Fish Ullarthu', price: 0 },
        { name: 'Fish Nirvana', price: 0 },
        { name: 'Fish Coconut Curry', price: 0 },
        { name: 'Malabar Fish Curry', price: 0 },
        { name: 'Fish Shappu Curry', price: 0 },
        { name: 'Prawns Fry', price: 0 },
        { name: 'Prawns Roast', price: 0 },
        { name: 'Paal Konju', price: 0 },
        { name: 'Prawns Coconut Fry', price: 0 },
        { name: 'Crab Roast', price: 0 },
        { name: 'Crab Masala', price: 0 }
      ]
    },
    {
      id: 'biryani',
      icon: '🍚',
      title: 'BIRYANI',
      color: '#f59e0b',
      items: [
        { name: 'Veg Biryani', price: 0 },
        { name: 'Sambhar Biryani', price: 0 },
        { name: 'Egg Biryani', price: 0 },
        { name: 'Malabar Chicken Biryani (Kaima Rice)', price: 0 },
        { name: 'Prawns Biryani', price: 0 },
        { name: 'Fish Biryani (Neymeen)', price: 0 },
        { name: 'Veg Pothi Biryani', price: 0 },
        { name: 'Chicken Pothi Biryani', price: 0 },
        { name: 'Prawns Pothi Biryani', price: 0 },
        { name: 'Fish Pothi Biryani', price: 0 }
      ]
    },
    {
      id: 'breakfast',
      icon: '🥞',
      title: 'BREAKFAST',
      color: '#a855f7',
      items: [
        { name: 'Idiyappam', price: 0 },
        { name: 'Palappam', price: 0 },
        { name: 'Kerala Porotta', price: 0 },
        { name: 'Egg Appam', price: 0 },
        { name: 'Puttu (One Piece)', price: 0 },
        { name: 'Cheratta Puttu', price: 0 },
        { name: 'Pidi', price: 0 },
        { name: 'Plain Dosa', price: 0 },
        { name: 'Masala Dosa', price: 0 },
        { name: 'Butter Masala Dosa', price: 0 },
        { name: 'Paneer Masala Dosa', price: 0 },
        { name: 'Ghee Roast', price: 0 },
        { name: 'Onion Uthappam', price: 0 },
        { name: 'Tomato Onion Uthappam', price: 0 },
        { name: 'Thattu Dosa', price: 0 },
        { name: 'Idli (4 pcs)', price: 0 },
        { name: '3 Appam/Dosa/Porotta/Idiyappam + 1 Puttu + Veg Curry', price: 0, subtitle: 'COMBO' },
        { name: 'Egg Curry & Masala', price: 0, subtitle: 'COMBO' },
        { name: 'Chicken Curry', price: 0, subtitle: 'COMBO' },
        { name: 'Fish Curry', price: 0, subtitle: 'COMBO' },
        { name: 'Irachi Curry', price: 0, subtitle: 'COMBO' }
      ]
    },
    {
      id: 'special',
      icon: '🌿',
      title: 'KERALA ON HILLS SPECIAL',
      color: '#14b8a6',
      items: [
        { name: 'Veg Pothichoru', price: 0 },
        { name: 'Egg Pothichoru', price: 0 },
        { name: 'Chicken Pothichoru', price: 0 },
        { name: 'Fish Pothichoru', price: 0 },
        { name: 'Prawns Pothichoru', price: 0 },
        { name: 'Pazhamkanji', price: 0 },
        { name: 'Chattichoru', price: 0 },
        { name: 'Nidhi Porotta', price: 0 },
        { name: 'Puttu Biryani (Chicken/Irachi/Fish/Prawns)', price: 0 },
        { name: 'Kothu Porotta (Chicken/Irachi/Fish/Prawns)', price: 0 }
      ]
    },
    {
      id: 'barbeque',
      icon: '🔥',
      title: 'BARREL BARBEQUE',
      color: '#dc2626',
      items: [
        { name: 'Fish Barbeque', price: 0 },
        { name: 'Chicken Barbeque', price: 0 }
      ]
    },
    {
      id: 'beverages',
      icon: '☕',
      title: 'BEVERAGES',
      color: '#92400e',
      items: [
        { name: 'Tea', price: 0, subtitle: 'HOT' },
        { name: 'Coffee', price: 0, subtitle: 'HOT' },
        { name: 'Kattan Kappi', price: 0, subtitle: 'HOT' },
        { name: 'Sulaimani', price: 0, subtitle: 'HOT' },
        { name: 'Soda Naranga', price: 0, subtitle: 'COLD' },
        { name: 'Passion Fruit', price: 0, subtitle: 'COLD' },
        { name: 'Lime', price: 0, subtitle: 'COLD' },
        { name: 'Grape', price: 0, subtitle: 'COLD' },
        { name: 'Pineapple', price: 0, subtitle: 'COLD' },
        { name: 'Kulukki Sarbath', price: 0, subtitle: 'COLD' },
        { name: 'Boost Kulukki', price: 0, subtitle: 'COLD' },
        { name: 'Narnendi Sarbath', price: 0, subtitle: 'COLD' },
        { name: 'Lassi', price: 0, subtitle: 'COLD' },
        { name: 'Morum Vellam', price: 0, subtitle: 'COLD' },
        { name: 'Water Bottle', price: 0, subtitle: 'COLD' },
        { name: 'Cold Drinks', price: 0, subtitle: 'COLD' }
      ]
    },
    {
      id: 'chinese',
      icon: '🍜',
      title: 'CHINESE',
      color: '#16a34a',
      items: [
        { name: 'Veg Noodles', price: 0, subtitle: 'VEG' },
        { name: 'Veg Fried Rice', price: 0, subtitle: 'VEG' },
        { name: 'Chilli Honey Mushroom', price: 0, subtitle: 'VEG' },
        { name: 'Chilli Paneer', price: 0, subtitle: 'VEG' },
        { name: 'Honey Chilli Paneer', price: 0, subtitle: 'VEG' },
        { name: 'Chicken Noodles', price: 0, subtitle: 'NON-VEG' },
        { name: 'Egg Noodles', price: 0, subtitle: 'NON-VEG' },
        { name: 'Chicken Fried Rice', price: 0, subtitle: 'NON-VEG' },
        { name: 'Meat Fried Rice', price: 0, subtitle: 'NON-VEG' },
        { name: 'Egg Fried Rice', price: 0, subtitle: 'NON-VEG' },
        { name: 'Fish Fried Rice', price: 0, subtitle: 'NON-VEG' },
        { name: 'Prawns Fried Rice', price: 0, subtitle: 'NON-VEG' },
        { name: 'Chilli Chicken', price: 0, subtitle: 'NON-VEG' },
        { name: 'Chilli Irachi', price: 0, subtitle: 'NON-VEG' },
        { name: 'Chilli Prawns', price: 0, subtitle: 'NON-VEG' },
        { name: 'Chilli Fish', price: 0, subtitle: 'NON-VEG' },
        { name: 'Chilli Dragon Chicken', price: 0, subtitle: 'NON-VEG' },
        { name: 'Honey Chicken', price: 0, subtitle: 'NON-VEG' },
        { name: 'Honey Chilli Meat', price: 0, subtitle: 'NON-VEG' },
        { name: 'Butter Garlic Prawns', price: 0, subtitle: 'NON-VEG' },
        { name: 'Pepper Chicken', price: 0, subtitle: 'NON-VEG' },
        { name: 'Garlic Chicken', price: 0, subtitle: 'NON-VEG' }
      ]
    }
  ];

  const filteredMenu = activeCategory === 'all' 
    ? menuData 
    : menuData.filter(cat => cat.id === activeCategory);

  const scrollToCategory = (categoryId) => {
    setActiveCategory(categoryId);
    if (categoryId !== 'all') {
      setTimeout(() => {
        const element = document.getElementById(categoryId);
        if (element) {
          const offset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Overlay for better readability */}
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
      {/* Compact Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={onBackClick}
            className="flex items-center gap-2 text-slate-600 hover:text-orange-600 font-medium text-sm transition-colors duration-300"
          >
            <span className="text-lg">←</span>
            <span>BACK</span>
          </button>
          <div className="flex items-center gap-2 text-orange-600 text-xs font-semibold tracking-wider">
            <span>🍛</span>
            <span className="hidden sm:inline">AUTHENTIC KERALA CUISINE</span>
          </div>
        </div>
      </div>

      {/* Compact Hero */}
      <section 
        ref={heroRef}
        className="py-8 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-orange-50/50 to-transparent"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 leading-tight" 
            style={{ 
              color: '#1a1a1a',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.6s ease-out 0.2s'
            }}
          >
            Our Menu
          </h1>
          
          <p 
            className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.6s ease-out 0.3s'
            }}
          >
            Traditional Kerala flavors crafted with authentic spices
          </p>
        </div>
      </section>

      {/* Menu Layout with Sidebar */}
      <div className="flex max-w-7xl mx-auto">
        {/* Left Sidebar - Category Navigation */}
        <aside className="hidden lg:block w-64 sticky top-0 h-screen border-r border-slate-200 bg-white/80 backdrop-blur-md">
          <div className="p-4 h-full overflow-y-auto">
            <h3 className="text-xs font-bold text-slate-500 tracking-wider mb-3 px-2">CATEGORIES</h3>
            <nav className="space-y-0.5">
              <button
                onClick={() => scrollToCategory('all')}
                className={`w-full text-left px-3 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  activeCategory === 'all'
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30'
                    : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🍽️</span>
                  <span>All Items</span>
                </div>
              </button>
              {menuData.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => scrollToCategory(cat.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'text-white shadow-lg'
                      : 'text-slate-700 hover:bg-white/60'
                  }`}
                  style={{
                    backgroundColor: activeCategory === cat.id ? cat.color : 'transparent',
                    boxShadow: activeCategory === cat.id ? `0 8px 20px -5px ${cat.color}40` : 'none'
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{cat.icon}</span>
                    <span className="line-clamp-2 leading-tight">{cat.title}</span>
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Mobile Category Filter */}
        <div className="lg:hidden fixed top-12 left-0 right-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 py-2 px-4 shadow-sm">
          <div className="overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              <button
                onClick={() => scrollToCategory('all')}
                className={`px-3 py-1.5 rounded-full font-medium text-xs tracking-wide transition-all duration-300 whitespace-nowrap ${
                  activeCategory === 'all'
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-white/60 text-slate-700 hover:bg-white'
                }`}
              >
                🍽️ ALL
              </button>
              {menuData.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => scrollToCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-full font-medium text-xs tracking-wide transition-all duration-300 whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'text-white shadow-lg'
                      : 'bg-white/60 text-slate-700 hover:bg-white'
                  }`}
                  style={{
                    backgroundColor: activeCategory === cat.id ? cat.color : undefined
                  }}
                >
                  {cat.icon} {cat.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 py-6 px-4 sm:px-6 lg:px-8 mt-14 lg:mt-0">
          <div className="max-w-5xl mx-auto">
            <div className="space-y-12">
              {filteredMenu.map((category, idx) => (
                <MenuCategory key={category.id} category={category} index={idx} />
              ))}
            </div>
          </div>
        </main>
      </div>
      </div>
    </div>
  );
}

function MenuCategory({ category, index }) {
  const [isVisible, setIsVisible] = useState(false);
  const categoryRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (categoryRef.current) {
      observer.observe(categoryRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={categoryRef}
      id={category.id}
      className="scroll-mt-20"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s ease-out ${index * 0.1}s`
      }}
    >
      <div className="mb-5">
        <div 
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl mb-4"
          style={{ 
            backgroundColor: `${category.color}15`,
            border: `2px solid ${category.color}30`
          }}
        >
          <span className="text-2xl">{category.icon}</span>
          <h2 
            className="text-xl sm:text-2xl font-bold tracking-tight" 
            style={{ color: category.color }}
          >
            {category.title}
          </h2>
        </div>
        
        <div className="h-0.5 w-16 rounded-full" style={{ backgroundColor: category.color }}></div>
      </div>
      
      <div className="grid sm:grid-cols-2 gap-3">
        {category.items.map((item, itemIdx) => (
          <MenuItem 
            key={itemIdx} 
            item={item} 
            color={category.color}
            delay={itemIdx * 0.05}
            isVisible={isVisible}
          />
        ))}
      </div>
    </div>
  );
}

function MenuItem({ item, color, delay, isVisible }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative overflow-hidden rounded-lg bg-white/90 backdrop-blur-sm border-2 border-slate-100 hover:border-slate-200 transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.4s ease-out ${delay}s`,
        boxShadow: isHovered ? `0 8px 30px -10px ${color}30` : '0 1px 3px rgba(0,0,0,0.04)'
      }}
    >
      {/* Hover gradient overlay */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${color}08 0%, transparent 100%)`
        }}
      ></div>
      
      {/* Content */}
      <div className="relative p-3.5 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 
              className="text-slate-800 font-semibold text-sm leading-tight truncate"
              style={{
                transform: isHovered ? 'translateX(3px)' : 'translateX(0)',
                transition: 'transform 0.3s ease-out'
              }}
            >
              {item.name}
            </h3>
            {item.subtitle && (
              <span 
                className="text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap"
                style={{
                  backgroundColor: `${color}20`,
                  color: color
                }}
              >
                {item.subtitle}
              </span>
            )}
          </div>
          {item.price === 0 && (
            <p className="text-xs text-slate-500 font-medium mt-0.5">Price on request</p>
          )}
        </div>
        
        {item.price > 0 ? (
          <div 
            className="flex items-center gap-0.5 px-3 py-1.5 rounded-md font-bold text-base whitespace-nowrap"
            style={{ 
              backgroundColor: isHovered ? color : `${color}15`,
              color: isHovered ? 'white' : color,
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.3s ease-out'
            }}
          >
            <span className="text-xs">₹</span>
            <span>{item.price}</span>
          </div>
        ) : (
          <div 
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ 
              backgroundColor: color,
              transform: isHovered ? 'scale(1.5)' : 'scale(1)',
              transition: 'transform 0.3s ease-out'
            }}
          ></div>
        )}
      </div>
      
      {/* Bottom accent line */}
      <div 
        className="h-0.5 w-0 group-hover:w-full transition-all duration-500 ease-out"
        style={{ backgroundColor: color }}
      ></div>
    </div>
  );
}

export default MenuPage;