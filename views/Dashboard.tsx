
import React from 'react';
import { UserProfile } from '../types';

interface DashboardProps {
  user: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="flex-1 flex flex-col xl:flex-row h-full overflow-y-auto no-scrollbar">
      {/* Main Content Area */}
      <div className="flex-1 p-6 md:p-10 space-y-10 max-w-5xl mx-auto w-full">
        <header className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight">Good morning, {user.name.split(' ')[0]}</h1>
          <p className="text-text-muted text-lg">Today's energy is vibrant. Let's focus on grounding.</p>
        </header>

        {/* Hero Focus Card */}
        <section className="rounded-2xl overflow-hidden bg-white dark:bg-surface-dark border flex flex-col md:flex-row h-auto md:h-64 shadow-sm">
          <div 
            className="w-full md:w-1/3 bg-cover bg-center h-48 md:h-auto"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBK0Y3cCfBtnoTyqTWfmFvEP3DP07I9G2bnR7t8ZoZjnJUs98_-x_XHUfpXrRJqIk3kJVTN4Wskf38Ds6mDuL8y7t6fkOBS04M1Qls9uUglFpG2_2f1EdwSnWsm1bxGz-pSxgJt4IG8_bLZxdAs3ReI1GZ2ix60o_lFVvTjJWTDHS-OuCRrrmWjNCD3bKGze5plHlCp4vHatKYjvrY3c6T2j6g7636I8h1mHVlydtK9-YNmxQkZAoMOUvO3lQIY1lJO3cRoywxTtdUQ')` }}
          />
          <div className="flex-1 p-8 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase">
              <span className="material-symbols-outlined text-lg">info</span>
              Focus Theme
            </div>
            <h3 className="text-2xl font-bold">Kapha Imbalance Detected</h3>
            <p className="text-text-muted leading-relaxed">
              Your recent logs suggest sluggish digestion. Invigorate your system with warming spices.
            </p>
            <div className="flex gap-3 pt-2">
              <button className="bg-primary text-background-dark px-6 py-2 rounded-xl font-bold text-sm">View Recipes</button>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Sleep Score" val="85" unit="/ 100" icon="bedtime" progress={85} />
          <StatCard title="Hydration" val="1.2" unit="/ 2.5 L" icon="water_drop" progress={48} />
          <StatCard title="Mood" val="Energetic" icon="sentiment_satisfied" progress={75} />
        </section>

        {/* Routine */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Daily Routine (Dinacharya)</h2>
            <button className="text-primary font-bold">Edit Schedule</button>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-2xl p-8 border space-y-8 shadow-sm">
            <TimelineItem done title="Wake Up & Hydrate" time="06:30 AM" desc="Drink warm water with lemon." />
            <TimelineItem active title="Focus Work Block" time="10:30 AM" desc="Deep work session. No distractions." icon="self_improvement" />
            <TimelineItem title="Lunch: Largest Meal" time="12:30 PM" desc="Include all 6 tastes." icon="restaurant" />
          </div>
        </section>
      </div>

      {/* Side Profile Info */}
      <aside className="w-full xl:w-96 p-8 bg-gray-50/50 dark:bg-black/10 border-l space-y-8">
        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border shadow-sm">
          <h3 className="font-bold text-lg mb-6">Current Balance</h3>
          <div className="space-y-6">
            <BalanceBar label="Vata" color="blue" percent={30} />
            <BalanceBar label="Pitta" color="red" percent={75} status="High" />
            <BalanceBar label="Kapha" color="green" percent={50} />
          </div>
        </div>

        <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border shadow-sm space-y-6">
          <h3 className="font-bold text-lg">Quick Log</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase text-text-muted">Meal</p>
              <input 
                className="w-full h-12 px-4 rounded-xl border bg-background-light dark:bg-background-dark outline-none" 
                placeholder="Oatmeal with berries..."
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase text-text-muted">Water</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map(i => <span key={i} className={`material-symbols-outlined ${i < 4 ? 'text-blue-500 filled' : 'text-gray-300'}`}>water_drop</span>)}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

const TimelineItem = ({ done, active, title, time, desc, icon }: any) => (
  <div className="flex gap-4 relative">
    <div className="flex flex-col items-center">
      <div className={`p-2 rounded-full z-10 ${done ? 'bg-primary/20 text-primary' : active ? 'bg-primary text-background-dark shadow-lg' : 'bg-gray-100 dark:bg-gray-800'}`}>
        <span className="material-symbols-outlined text-sm font-bold">
          {done ? 'check' : icon || 'circle'}
        </span>
      </div>
      <div className="w-px h-full bg-gray-100 dark:bg-gray-800 absolute top-4"></div>
    </div>
    <div className={`flex-1 ${done ? 'opacity-50' : ''}`}>
      <div className="flex justify-between items-start">
        <h4 className={`font-bold ${active ? 'text-primary' : ''} ${done ? 'line-through' : ''}`}>{title}</h4>
        <span className="text-xs font-bold text-text-muted">{time}</span>
      </div>
      <p className="text-sm text-text-muted mt-1">{desc}</p>
    </div>
  </div>
);

const StatCard = ({ title, val, unit, icon, progress }: any) => (
  <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border shadow-sm space-y-3">
    <div className="flex justify-between text-text-muted text-sm font-bold uppercase">
      {title}
      <span className="material-symbols-outlined text-primary">{icon}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="text-3xl font-black">{val}</span>
      {unit && <span className="text-sm text-text-muted">{unit}</span>}
    </div>
    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
      <div className="h-full bg-primary" style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);

const BalanceBar = ({ label, color, percent, status }: any) => (
  <div className="space-y-1">
    <div className="flex justify-between items-center text-sm font-bold">
      <span className="text-text-muted">{label}</span>
      <span className={`text-${color}-500`}>{status || 'Balanced'}</span>
    </div>
    <div className="h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
      <div className={`h-full bg-${color}-400`} style={{ width: `${percent}%` }}></div>
    </div>
  </div>
);

export default Dashboard;
