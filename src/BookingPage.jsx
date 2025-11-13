import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, Mail, Phone, User, MapPin, Utensils, Sparkles, Heart, Gift, Leaf, Music, ArrowLeft } from 'lucide-react';

function BookingPage({ onBackClick }) {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    tablePreference: '',
    cuisinePreference: '',
    occasion: '',
    bananaLeaf: false,
    kathakaliDecor: false,
    chendaMelam: false,
    flowerSetup: false,
    nilavilakku: false,
    preOrder: [],
    specialRequests: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePreOrderChange = (dish) => {
    setFormData(prev => ({
      ...prev,
      preOrder: prev.preOrder.includes(dish)
        ? prev.preOrder.filter(d => d !== dish)
        : [...prev.preOrder, dish]
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert('Please fill in all required fields');
      return;
    }
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
    console.log('Booking submitted:', formData);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a1f1f' }}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(249, 115, 22, 0.5); }
          50% { box-shadow: 0 0 40px rgba(249, 115, 22, 0.8); }
        }
        .custom-checkbox:checked {
          background-color: #f97316;
          border-color: #f97316;
        }
      `}</style>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 opacity-5" style={{ animation: 'float 6s ease-in-out infinite' }}>
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="50" fill="#F97316" />
          </svg>
        </div>
        <div className="absolute bottom-20 right-10 opacity-5" style={{ animation: 'float 8s ease-in-out infinite', animationDelay: '2s' }}>
          <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
            <path d="M50,10 Q70,30 50,50 Q30,30 50,10 Z" fill="#16A34A" />
            <path d="M50,50 Q70,70 50,90 Q30,70 50,50 Z" fill="#16A34A" />
          </svg>
        </div>
      </div>

      {/* Header Section */}
      <div className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 text-center">
        {/* Back Button */}
        <button
          onClick={onBackClick}
          className="absolute left-4 top-12 sm:left-8 flex items-center gap-2 text-white hover:text-orange-500 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold">Back to Home</span>
        </button>

        <div 
          className="max-w-4xl mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(-30px)',
            transition: 'all 1s ease-out'
          }}
        >
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3">
              <div className="w-16 h-px bg-linear-to-r from-transparent to-orange-500"></div>
              <Leaf className="text-orange-500 w-8 h-8" />
              <div className="w-16 h-px bg-linear-to-l from-transparent to-orange-500"></div>
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white mb-4 leading-tight">
            Reserve Your <span className="text-orange-500">Kerala</span> Experience
          </h1>
          <p className="text-slate-200 text-lg md:text-xl max-w-2xl mx-auto">
            Book a table and immerse yourself in authentic Kerala flavours and traditions
          </p>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div 
          className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 text-white px-8 py-4 rounded-lg shadow-2xl"
          style={{ animation: 'fadeInUp 0.5s ease-out' }}
        >
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6" />
            <span className="font-semibold">Booking submitted successfully! We'll confirm shortly.</span>
          </div>
        </div>
      )}

      {/* Main Form */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-lg shadow-2xl p-6 sm:p-8 md:p-12">
          
          {/* Basic Details Section */}
          <div 
            className="mb-12"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: 'fadeInUp 0.8s ease-out 0.2s backwards'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900">Guest Details</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="Enter your name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Guests *</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                >
                  {[...Array(15)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'Guest' : 'Guests'}</option>
                  ))}
                  <option value="15+">15+ Guests</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Time Slot *</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                >
                  <option value="">Select time</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="12:30">12:30 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="13:30">1:30 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="18:30">6:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="20:30">8:30 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table Preferences */}
          <div 
            className="mb-12"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: 'fadeInUp 0.8s ease-out 0.4s backwards'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900">Table Preference</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { value: 'indoor', label: 'Indoor (A/C)', icon: '❄️' },
                { value: 'outdoor', label: 'Outdoor Garden', icon: '🌿' },
                { value: 'traditional', label: 'Traditional Floor Seating', icon: '🍃' },
                { value: 'family', label: 'Family Section', icon: '👨‍👩‍👧‍👦' },
                { value: 'riverside', label: 'Riverside Patio', icon: '🌊' },
                { value: 'rooftop', label: 'Rooftop Dining', icon: '✨' }
              ].map((option) => (
                <div
                  key={option.value}
                  onClick={() => setFormData(prev => ({ ...prev, tablePreference: option.value }))}
                  className={`relative flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.tablePreference === option.value
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-300 hover:border-orange-300'
                  }`}
                >
                  <span className="text-2xl">{option.icon}</span>
                  <span className="font-medium text-gray-700">{option.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cuisine Preferences */}
          <div 
            className="mb-12"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: 'fadeInUp 0.8s ease-out 0.6s backwards'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900">Cuisine Preference</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { value: 'veg', label: 'Vegetarian Kerala Meal', icon: '🥗' },
                { value: 'nonveg', label: 'Non-Veg Kerala Meal', icon: '🍗' },
                { value: 'seafood', label: 'Seafood Special', icon: '🦐' },
                { value: 'syrian', label: 'Syrian Christian Cuisine', icon: '🍛' },
                { value: 'chef', label: "Chef's Recommendation", icon: '👨‍🍳' },
                { value: 'sadya', label: 'Sadya (Traditional Feast)', icon: '🌿' }
              ].map((option) => (
                <div
                  key={option.value}
                  onClick={() => setFormData(prev => ({ ...prev, cuisinePreference: option.value }))}
                  className={`relative flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.cuisinePreference === option.value
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-300 hover:border-orange-300'
                  }`}
                >
                  <span className="text-2xl">{option.icon}</span>
                  <span className="font-medium text-gray-700">{option.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Occasion Type */}
          <div 
            className="mb-12"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: 'fadeInUp 0.8s ease-out 0.8s backwards'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900">Special Occasion</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { value: 'regular', label: 'Regular Dining', icon: '🍽️' },
                { value: 'birthday', label: 'Birthday / Anniversary', icon: '🎂' },
                { value: 'romantic', label: 'Romantic Dinner', icon: '💑' },
                { value: 'family', label: 'Family Gathering', icon: '👨‍👩‍👧‍👦' },
                { value: 'corporate', label: 'Corporate Event', icon: '💼' },
                { value: 'festival', label: 'Festival Celebration', icon: '🎊' }
              ].map((option) => (
                <div
                  key={option.value}
                  onClick={() => setFormData(prev => ({ ...prev, occasion: option.value }))}
                  className={`relative flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.occasion === option.value
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-300 hover:border-orange-300'
                  }`}
                >
                  <span className="text-2xl">{option.icon}</span>
                  <span className="font-medium text-gray-700">{option.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Traditional Add-ons */}
          <div 
            className="mb-12"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: 'fadeInUp 0.8s ease-out 1s backwards'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900">Traditional Add-ons</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { name: 'bananaLeaf', label: 'Banana Leaf Service', icon: '🌿', desc: 'Authentic Kerala-style serving' },
                { name: 'kathakaliDecor', label: 'Kathakali-style Decoration', icon: '🎭', desc: 'Traditional art-themed setup' },
                { name: 'chendaMelam', label: 'Live Chenda Melam', icon: '🥁', desc: 'Traditional drum performance' },
                { name: 'flowerSetup', label: 'Pookkalam Setup', icon: '🌸', desc: 'Beautiful floral arrangements' },
                { name: 'nilavilakku', label: 'Nilavilakku Candlelight', icon: '🪔', desc: 'Traditional Kerala lamp ambiance' }
              ].map((addon) => (
                <div
                  key={addon.name}
                  onClick={() => setFormData(prev => ({ ...prev, [addon.name]: !prev[addon.name] }))}
                  className={`relative flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData[addon.name]
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-300 hover:border-orange-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    name={addon.name}
                    checked={formData[addon.name]}
                    onChange={handleInputChange}
                    className="mt-1 w-5 h-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500 custom-checkbox"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{addon.icon}</span>
                      <span className="font-medium text-gray-900">{addon.label}</span>
                    </div>
                    <p className="text-sm text-gray-600">{addon.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pre-orders */}
          <div 
            className="mb-12"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: 'fadeInUp 0.8s ease-out 1.2s backwards'
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-900">Pre-order Specialties</h2>
            </div>
            <p className="text-gray-600 mb-4">Reserve your favorite dishes in advance</p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { value: 'parotta', label: 'Kerala Parotta & Chicken', icon: '🥘' },
                { value: 'karimeen', label: 'Karimeen Pollichathu', icon: '🐟' },
                { value: 'biryani', label: 'Malabar Biryani', icon: '🍛' },
                { value: 'appam', label: 'Appam & Stew', icon: '🥞' },
                { value: 'avial', label: 'Avial / Thoran Combo', icon: '🥗' },
                { value: 'fish-curry', label: 'Fish Moilee', icon: '🍲' }
              ].map((dish) => (
                <div
                  key={dish.value}
                  onClick={() => handlePreOrderChange(dish.value)}
                  className={`relative flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.preOrder.includes(dish.value)
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-300 hover:border-orange-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.preOrder.includes(dish.value)}
                    onChange={() => handlePreOrderChange(dish.value)}
                    className="w-5 h-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500 custom-checkbox"
                  />
                  <span className="text-2xl">{dish.icon}</span>
                  <span className="font-medium text-gray-700 flex-1">{dish.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Special Requests */}
          <div 
            className="mb-8"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: 'fadeInUp 0.8s ease-out 1.4s backwards'
            }}
          >
            <label className="block text-lg font-semibold text-gray-900 mb-3">
              Special Requests or Dietary Preferences
            </label>
            <textarea
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleInputChange}
              rows="4"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none transition-colors resize-none"
              placeholder="Any special arrangements? (e.g., Jain food, birthday cake, high chair for kids, allergies, etc.)"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div 
            className="text-center"
            style={{
              opacity: isVisible ? 1 : 0,
              animation: 'fadeInUp 0.8s ease-out 1.6s backwards'
            }}
          >
            <button
              onClick={handleSubmit}
              className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-12 py-4 text-lg font-bold rounded-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl relative overflow-hidden group"
              style={{ animation: 'pulse-glow 2s ease-in-out infinite' }}
            >
              <span className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                CONFIRM RESERVATION
              </span>
            </button>
            
            <p className="mt-6 text-gray-600">
              Or call us directly at <a href="tel:+91 111111111" className="text-orange-600 font-semibold hover:text-orange-700">+91 111111111</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;