
import React from 'react';
import { UserProfile } from '../types';

const Analysis: React.FC<{ user: UserProfile }> = ({ user }) => {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-12 max-w-6xl mx-auto w-full space-y-12">
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <p className="text-primary font-bold uppercase tracking-widest text-xs">Your Unique Constitution</p>
          <h1 className="text-4xl font-black">Understanding Your Body</h1>
        </div>
        <button className="flex items-center gap-2 px-6 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm font-bold">
          <span className="material-symbols-outlined text-lg">share</span>
          Share Profile
        </button>
      </header>

      {/* Hero Result */}
      <section className="relative rounded-3xl overflow-hidden min-h-[400px] flex flex-col justify-end p-10 group shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
          style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBmEfOfRcMDgRYYym97Rb7rAsJeZQtNkkIQPp5hCgckycfvcA5qG40YVi3WYXHyz1LwuzGKh4N728uJPcCWY3dLYiAlenophUSNygII40fyyhRZ962XJ9CbUTd4mCuRzBro_-Uh_ZJvZEU8khcTvSngeUfsAR4fxW0FWTRpe0BvloiCfa-iyeZ6evY1WgtC3wMT55pfQseY25O8A6M2zkmdOVZjxqG5nEtXyjZyyUF1g4STt0iKfdJ23uyY-bDZdzUwYwG1kxBr3SHO')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-end gap-10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/20 backdrop-blur-md rounded-full border border-primary/30 text-primary text-xs font-black uppercase">
              <span className="material-symbols-outlined text-sm">verified</span>
              Analysis Complete
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight">
              You are <span className="text-primary">{user.constitution?.dominant}</span> Dominant
            </h2>
            <p className="text-gray-200 text-xl font-medium leading-relaxed">
              The Dynamic Visionary. You carry the heat of transformation and the wind of movement.
            </p>
          </div>

          <div className="w-full lg:w-72 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl space-y-6">
            <p className="text-white text-sm font-bold uppercase tracking-wider">Breakdown</p>
            <MiniBar label="Pitta" val={45} color="red" />
            <MiniBar label="Vata" val={40} color="blue" />
            <MiniBar label="Kapha" val={15} color="green" />
          </div>
        </div>
      </section>

      {/* Blueprint */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h3 className="text-2xl font-black">Your Wellness Blueprint</h3>
          <p className="text-text-muted">Key indicators derived from your nature.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TraitCard icon="accessibility_new" title="Your Body" traits={['Athletic Build', 'Warm Temperature', 'Sharp Eyesight']} />
          <TraitCard icon="gastroenterology" title="Gut Risks" color="orange" traits={['Acidity & Heartburn', 'Quick Metabolism', 'Spice Sensitivity']} danger />
          <TraitCard icon="self_improvement" title="Cautions" color="purple" traits={['Avoid Skipping Meals', 'Limit Competition', 'Watch for Burnout']} warning />
        </div>
      </section>
    </div>
  );
};

const MiniBar = ({ label, val, color }: any) => (
  <div className="space-y-1">
    <div className="flex justify-between text-xs text-white font-bold">
      <span>{label}</span>
      <span>{val}%</span>
    </div>
    <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
      <div className={`h-full bg-${color}-400`} style={{ width: `${val}%` }}></div>
    </div>
  </div>
);

const TraitCard = ({ icon, title, traits, danger, warning }: any) => (
  <div className="bg-white dark:bg-surface-dark p-8 rounded-3xl border shadow-sm space-y-6">
    <div className="flex items-center gap-3 border-b pb-4">
      <div className="size-10 bg-gray-50 dark:bg-background-dark rounded-full flex items-center justify-center text-primary">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <h4 className="text-lg font-bold">{title}</h4>
    </div>
    <ul className="space-y-4">
      {traits.map((t: string) => (
        <li key={t} className="flex gap-3 items-center">
          <span className={`material-symbols-outlined text-lg ${danger ? 'text-red-500' : warning ? 'text-purple-500' : 'text-primary'}`}>
            {danger ? 'warning' : warning ? 'do_not_disturb_on' : 'check_circle'}
          </span>
          <span className="text-sm font-semibold">{t}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Analysis;
