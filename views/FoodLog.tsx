
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface FoodLogProps {
  user: UserProfile;
}

const FoodLog: React.FC<FoodLogProps> = ({ user }) => {
  const [search, setSearch] = useState('');
  const [showAnalysis, setShowAnalysis] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-12 max-w-5xl mx-auto w-full space-y-10">
      <header className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight">Log your nourishment</h1>
        <p className="text-text-muted">Mindful eating starts with awareness. What did you eat today?</p>
      </header>

      <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 border shadow-sm space-y-10">
        <div className="relative group">
          <label className="block text-sm font-bold mb-3 uppercase text-text-muted">Search Food Item</label>
          <div className="flex items-center h-14 px-5 bg-background-light dark:bg-background-dark border rounded-2xl focus-within:ring-2 focus-within:ring-primary transition-all">
            <span className="material-symbols-outlined text-gray-400 mr-3">search</span>
            <input 
              className="flex-1 bg-transparent border-none outline-none font-medium" 
              placeholder="Search for quinoa, tea, almonds..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="material-symbols-outlined text-gray-400">mic</span>
          </div>

          {search.length > 2 && (
            <div className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-surface-dark border rounded-2xl shadow-xl z-10 overflow-hidden animate-in fade-in slide-in-from-top-4">
              <SuggestionItem title="Quinoa Vegetable Bowl" kcal="250 kcal" onSelect={() => setSearch('Quinoa Vegetable Bowl')} />
              <SuggestionItem title="Green Mung Dal" kcal="180 kcal" onSelect={() => setSearch('Green Mung Dal')} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <label className="text-sm font-bold uppercase text-text-muted col-span-full">Digestive Impact</label>
          <ImpactCard icon="eco" title="Light" type="Sattvic" active />
          <ImpactCard icon="restaurant" title="Medium" type="Balanced" />
          <ImpactCard icon="dinner_dining" title="Heavy" type="Tamasic" />
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/30 flex gap-4">
          <span className="material-symbols-outlined text-blue-500">tips_and_updates</span>
          <div>
            <p className="font-bold text-blue-900 dark:text-blue-200">Dosha Tip</p>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1 leading-relaxed">
              Warm, cooked foods are best for your current Vata imbalance. Avoid iced drinks during meals.
            </p>
          </div>
        </div>

        <button 
          onClick={() => setShowAnalysis(true)}
          className="w-full h-14 bg-primary hover:bg-green-400 text-background-dark font-black rounded-2xl shadow-xl shadow-primary/25 transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">check_circle</span>
          Analyze & Log Meal
        </button>
      </div>

      {showAnalysis && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-surface-dark w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-8 space-y-8">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase">Analysis Result</span>
                  <h2 className="text-3xl font-black">Moderate Conflict</h2>
                </div>
                <button onClick={() => setShowAnalysis(false)} className="text-gray-400">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="flex flex-col md:flex-row gap-6 p-6 rounded-2xl bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800">
                <div className="flex-1 space-y-4">
                   <p className="font-bold text-orange-800 dark:text-orange-200">Viruddha Aahar (Incompatible Combination)</p>
                   <p className="text-sm text-orange-700 dark:text-orange-300 leading-relaxed">
                     Milk and Citrus (Orange) should not be combined. It curdles in the stomach and creates <span className="italic">Ama</span> (toxins).
                   </p>
                   <div className="p-4 bg-primary/10 rounded-xl border border-primary/20 flex gap-3">
                     <span className="material-symbols-outlined text-primary">lightbulb</span>
                     <p className="text-sm"><strong>Suggestion:</strong> Try dates or almonds instead of citrus for sweetness.</p>
                   </div>
                </div>
              </div>

              <button 
                onClick={() => setShowAnalysis(false)}
                className="w-full h-12 bg-primary text-background-dark font-bold rounded-xl"
              >
                Log Anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SuggestionItem = ({ title, kcal, onSelect }: any) => (
  <button onClick={onSelect} className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 text-left">
    <div className="flex items-center gap-3">
      <div className="size-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500">
        <span className="material-symbols-outlined">rice_bowl</span>
      </div>
      <div>
        <p className="font-bold text-sm">{title}</p>
        <p className="text-xs text-text-muted">{kcal}</p>
      </div>
    </div>
    <span className="material-symbols-outlined text-gray-300">add_circle</span>
  </button>
);

const ImpactCard = ({ icon, title, type, active }: any) => (
  <div className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 cursor-pointer ${
    active ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-gray-100 dark:border-gray-800'
  }`}>
    <span className={`material-symbols-outlined text-3xl ${active ? 'text-primary' : 'text-gray-400'}`}>{icon}</span>
    <p className="font-bold">{title}</p>
    <p className="text-xs text-text-muted">{type}</p>
  </div>
);

export default FoodLog;
