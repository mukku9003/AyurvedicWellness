
import React from 'react';

const Programs: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar py-12 px-6 md:px-12 max-w-7xl mx-auto w-full space-y-12">
      <header className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
          <span className="px-3 py-1 bg-primary/20 text-green-700 rounded-full text-xs font-bold uppercase">Premium Access</span>
          <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
            Accelerate healing with <br/>
            <span className="text-primary">Micro-Programs</span>
          </h1>
          <p className="text-lg text-text-muted max-w-xl">
            Short, targeted protocols designed to reset your balance. Start feeling better in days, not months.
          </p>
          <div className="flex gap-4">
            <button className="bg-primary px-8 py-3 rounded-xl font-bold text-background-dark shadow-xl shadow-primary/25">Unlock All Plans</button>
            <button className="px-8 py-3 rounded-xl border font-bold">Learn More</button>
          </div>
        </div>
        <div className="flex-1 w-full lg:max-w-[50%]">
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-gray-200">
            <img src="https://picsum.photos/800/600?nature" className="w-full h-full object-cover" alt="Healing nature" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div className="text-white space-y-1">
                <p className="font-bold text-lg">Featured: Bloating Reset</p>
                <p className="text-sm opacity-80">Join 2,400+ members starting today.</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="space-y-8 pt-12 border-t">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">auto_awesome</span>
          Recommended for you
        </h2>
        
        <div className="bg-white dark:bg-surface-dark p-8 md:p-12 rounded-[2.5rem] border shadow-sm flex flex-col lg:flex-row gap-12 relative overflow-hidden group">
          <div className="absolute top-6 right-6 px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-full text-white text-xs font-bold flex items-center gap-1.5">
             <span className="material-symbols-outlined text-sm">lock</span>
             LOCKED
          </div>
          
          <div className="flex-1 space-y-8 flex flex-col justify-center">
            <h3 className="text-4xl font-black">7-Day Bloating Reset</h3>
            <p className="text-lg text-text-muted leading-relaxed">
              Reduce inflammation and improve digestion in one week. Includes exclusive recipes and tracking.
            </p>
            <ul className="space-y-3">
              <ListItem text="Daily routine checklist & reminders" />
              <ListItem text="Exclusive gut-healing recipes" />
              <ListItem text="Expert video guides" />
            </ul>
            <button className="bg-primary px-10 py-4 rounded-2xl font-black text-background-dark shadow-xl shadow-primary/25 w-fit">
              Upgrade to Unlock
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 flex-1">
             <PreviewCard img="https://picsum.photos/400/300?1" title="Daily Checklist" />
             <PreviewCard img="https://picsum.photos/400/300?2" title="Education" />
             <div className="col-span-2 p-4 bg-background-light dark:bg-background-dark rounded-2xl border flex items-center gap-4">
               <div className="w-16 h-16 rounded-xl bg-gray-200 overflow-hidden shrink-0">
                 <img src="https://picsum.photos/200/200?3" className="w-full h-full object-cover" alt="preview" />
               </div>
               <div className="flex-1 space-y-2">
                 <p className="font-bold text-sm">Simple Streak</p>
                 <div className="h-2 w-32 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[60%]"></div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ListItem = ({ text }: { text: string }) => (
  <li className="flex items-center gap-3">
    <span className="material-symbols-outlined text-primary">check_circle</span>
    <span className="font-medium">{text}</span>
  </li>
);

const PreviewCard = ({ img, title }: any) => (
  <div className="p-3 bg-background-light dark:bg-background-dark border rounded-2xl space-y-2">
    <div className="aspect-video rounded-lg overflow-hidden relative">
      <img src={img} className="w-full h-full object-cover grayscale opacity-50" alt="locked content" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="material-symbols-outlined text-white">lock</span>
      </div>
    </div>
    <p className="font-bold text-xs text-center">{title}</p>
  </div>
);

export default Programs;
