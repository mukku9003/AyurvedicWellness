
import React from 'react';

const Journal: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-12 max-w-4xl mx-auto w-full space-y-10">
      <header className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight">Today's Check-in</h1>
        <p className="text-text-muted text-lg">October 24, 2023</p>
      </header>

      <div className="bg-white dark:bg-surface-dark p-8 rounded-3xl border shadow-sm text-center italic text-lg">
        "Good Morning, Sarah. Take a moment to connect with your body."
      </div>

      <section className="space-y-8">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">local_fire_department</span>
          Digestion (Agni)
        </h2>
        
        <div className="space-y-6">
          <RatingGroup title="Bloating Level" labels={['None', 'Mild', 'Moderate', 'Severe']} activeIdx={2} />
          <RatingGroup title="Gas Discomfort" labels={['None', 'Mild', 'Moderate', 'Severe']} activeIdx={0} />
          
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase text-text-muted">Elimination</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <StoolCard icon="scatter_plot" label="Hard" />
              <StoolCard icon="cookie" label="Lumpy" />
              <StoolCard icon="egg" label="Optimal" active />
              <StoolCard icon="blur_on" label="Mushy" />
              <StoolCard icon="water_drop" label="Liquid" />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">bolt</span>
          Vitality
        </h2>
        <div className="bg-white dark:bg-surface-dark p-8 rounded-3xl border shadow-sm space-y-10">
          <Slider label="Appetite" val="Balanced" progress={50} min="Low" max="Ravenous" />
          <Slider label="Energy" val="High" progress={75} min="Sluggish" max="Vibrant" />
          <Slider label="Sleep Quality" val="Restless" progress={30} min="Insomnia" max="Deep" />
        </div>
      </section>

      <div className="sticky bottom-6 pt-4">
         <button className="w-full h-14 bg-primary text-background-dark font-black rounded-2xl shadow-2xl shadow-primary/30 flex items-center justify-center gap-2">
           <span className="material-symbols-outlined">save</span>
           Log Symptoms
         </button>
      </div>
    </div>
  );
};

const RatingGroup = ({ title, labels, activeIdx }: any) => (
  <div className="space-y-3">
    <h3 className="font-bold text-sm uppercase text-text-muted">{title}</h3>
    <div className="grid grid-cols-4 gap-3">
      {labels.map((l: string, i: number) => (
        <button key={l} className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${
          i === activeIdx ? 'border-primary bg-primary/10 text-primary' : 'border-gray-100 dark:border-gray-800'
        }`}>
          <span className="text-xl font-black">{i}</span>
          <span className="text-[10px] font-bold uppercase">{l}</span>
        </button>
      ))}
    </div>
  </div>
);

const StoolCard = ({ icon, label, active }: any) => (
  <div className={`p-4 rounded-xl border-2 transition-all text-center space-y-2 cursor-pointer ${
    active ? 'border-primary bg-primary/10 text-primary' : 'border-gray-100 dark:border-gray-800'
  }`}>
    <span className="material-symbols-outlined text-3xl">{icon}</span>
    <p className="text-[10px] font-bold uppercase">{label}</p>
  </div>
);

const Slider = ({ label, val, progress, min, max }: any) => (
  <div className="space-y-4">
    <div className="flex justify-between items-end">
      <h4 className="font-bold">{label}</h4>
      <span className="text-primary font-bold text-sm">{val}</span>
    </div>
    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full relative">
       <div className="absolute top-1/2 left-0 -translate-y-1/2 h-full bg-primary rounded-full" style={{ width: `${progress}%` }}></div>
       <div className="absolute top-1/2 -translate-y-1/2 size-5 bg-primary border-4 border-white dark:border-surface-dark rounded-full shadow-lg" style={{ left: `calc(${progress}% - 10px)` }}></div>
    </div>
    <div className="flex justify-between text-[10px] font-bold uppercase text-text-muted">
      <span>{min}</span>
      <span>{max}</span>
    </div>
  </div>
);

export default Journal;
