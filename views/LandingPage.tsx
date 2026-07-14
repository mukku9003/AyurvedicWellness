
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark overflow-y-auto no-scrollbar">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-[#e7f3eb] dark:border-gray-800 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
        <div className="px-4 md:px-10 py-3 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl text-primary">spa</span>
            <h2 className="text-xl font-bold">Dosha Coach</h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/onboarding')}
              className="px-5 py-2 bg-primary hover:bg-primary/90 rounded-xl text-background-dark font-bold text-sm shadow-lg shadow-primary/20"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="w-full px-4 py-12 md:py-24 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-green-700 text-xs font-bold uppercase">
            <span className="material-symbols-outlined text-sm">wb_sunny</span>
            Daily Wellness Companion
          </div>
          <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
            Unlock Your Body’s <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-600">Natural Rhythm</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
            Personalized decision support for your diet, sleep, and energy. Ancient wisdom meets modern lifestyle coaching.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/disclaimer')}
              className="px-8 py-3 bg-primary rounded-xl font-bold hover:scale-105 transition-transform shadow-xl shadow-primary/25 text-background-dark"
            >
              Discover Your Profile
            </button>
          </div>
        </div>
        <div className="lg:w-1/2 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-emerald-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-2xl">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB29Xr3mltBoyql-OuyDF8ykgL-S4IkM75HzLSQHaZIjhJz9PH3krr8-Z3veY2jbW3OWnkQo0Uh_AeyyYAaybfhbOvC8zB0NuQDLBXRtJJQ5woc18Xn4pYDS-O8h7RRsU8gHht8EnVgt5PCgf9clbqoXKIjZyvaOSQ74JPBHPjfRhMD6FONZr21VzkEKnoe8jfzXwQK4SNjPjFnLgAko0qEMhxmfuwcWCbNn-mrv9SxJtQK_u6cQU9QWzze6x7Aitwr3bdnC4bS-FcJ"
              className="w-full h-full object-cover"
              alt="Zen Wellness"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20">
              <div className="flex items-center gap-3">
                <div className="bg-primary/20 p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined">insights</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase">Daily Insight</p>
                  <p className="text-sm font-medium">High Vata energy today. Try warm foods to stay grounded.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white dark:bg-surface-dark py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <FeatureCard 
            icon="accessibility_new" 
            title="Know Your Body" 
            desc="Understand your unique constitution and how it reacts to stress and seasons." 
          />
          <FeatureCard 
            icon="restaurant" 
            title="Eat for Energy" 
            desc="Get personalized food recommendations that fuel you without strict dieting." 
          />
          <FeatureCard 
            icon="bedtime" 
            title="Sleep Better" 
            desc="Align your rest with your natural energy cycles for brighter mornings." 
          />
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: string, title: string, desc: string }) => (
  <div className="p-8 rounded-2xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-800 flex flex-col items-center gap-4 transition-transform hover:-translate-y-2">
    <div className="size-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{desc}</p>
  </div>
);

export default LandingPage;
