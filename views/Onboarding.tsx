
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfile } from '../types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    name: '',
    age: 25,
    gender: 'Female',
    location: '',
    sleepHabit: 'early_bird',
    diet: 'vegetarian'
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleFinish = () => {
    onComplete(formData as UserProfile);
    navigate('/dashboard');
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar py-10 px-4 max-w-3xl mx-auto space-y-8">
      {/* Progress */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }}></div>
          </div>
          <span className="text-xs font-bold text-primary uppercase">Step {step} of 3</span>
        </div>
        <h1 className="text-3xl font-black">Personalize your path</h1>
      </div>

      <div className="bg-white dark:bg-surface-dark rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-8">
        {step === 1 && (
          <div className="space-y-6">
            <SectionHeader icon="person" title="About You" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <InputGroup label="Full Name" placeholder="Enter your name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} />
              <InputGroup label="Age" type="number" placeholder="e.g. 28" value={formData.age?.toString()} onChange={(v) => setFormData({...formData, age: parseInt(v)})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Gender Identity</label>
              <div className="flex flex-wrap gap-3">
                {['Female', 'Male', 'Non-binary'].map(g => (
                  <ChoiceButton key={g} active={formData.gender === g} onClick={() => setFormData({...formData, gender: g})} label={g} />
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <SectionHeader icon="self_improvement" title="Lifestyle Habits" />
            <div className="space-y-4">
              <label className="text-sm font-medium">Wake/Sleep Preference</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <HabitCard 
                  icon="wb_sunny" 
                  title="Early Bird" 
                  active={formData.sleepHabit === 'early_bird'} 
                  onClick={() => setFormData({...formData, sleepHabit: 'early_bird'})} 
                  desc="Active mornings, early nights" 
                />
                <HabitCard 
                  icon="bedtime" 
                  title="Night Owl" 
                  active={formData.sleepHabit === 'night_owl'} 
                  onClick={() => setFormData({...formData, sleepHabit: 'night_owl'})} 
                  desc="Slow mornings, active nights" 
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <SectionHeader icon="restaurant" title="Dietary Preference" />
            <div className="flex flex-wrap gap-4">
              <ChoiceButton active={formData.diet === 'vegetarian'} onClick={() => setFormData({...formData, diet: 'vegetarian'})} label="Vegetarian" />
              <ChoiceButton active={formData.diet === 'non-veg'} onClick={() => setFormData({...formData, diet: 'non-veg'})} label="Non-Veg" />
              <ChoiceButton active={formData.diet === 'eggitarian'} onClick={() => setFormData({...formData, diet: 'eggitarian'})} label="Eggitarian" />
            </div>
          </div>
        )}

        <div className="pt-6 border-t flex justify-between gap-4">
          <button 
            disabled={step === 1}
            onClick={prevStep} 
            className="px-8 h-12 rounded-xl border font-bold hover:bg-gray-50 dark:hover:bg-white/5 disabled:opacity-0 transition-all"
          >
            Back
          </button>
          <button 
            onClick={step === 3 ? handleFinish : nextStep}
            className="flex-1 bg-primary text-background-dark font-bold h-12 rounded-xl shadow-lg shadow-primary/20"
          >
            {step === 3 ? 'Create Profile' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

const SectionHeader = ({ icon, title }: { icon: string, title: string }) => (
  <div className="flex items-center gap-2 pb-4 border-b">
    <span className="material-symbols-outlined text-primary">{icon}</span>
    <h3 className="text-lg font-bold">{title}</h3>
  </div>
);

const InputGroup = ({ label, placeholder, value, onChange, type = "text" }: any) => (
  <div className="space-y-2">
    <label className="text-sm font-medium">{label}</label>
    <input 
      type={type} 
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      placeholder={placeholder}
      className="w-full h-12 px-4 rounded-xl bg-background-light dark:bg-background-dark border focus:ring-1 focus:ring-primary outline-none"
    />
  </div>
);

const ChoiceButton = ({ active, onClick, label }: any) => (
  <button 
    onClick={onClick}
    type="button"
    className={`px-5 py-2.5 rounded-xl border font-medium transition-all ${
      active ? 'bg-primary/10 border-primary text-primary' : 'hover:border-primary/50'
    }`}
  >
    {label}
  </button>
);

const HabitCard = ({ icon, title, desc, active, onClick }: any) => (
  <button 
    onClick={onClick}
    type="button"
    className={`p-6 rounded-xl border flex flex-col items-center gap-3 transition-all ${
      active ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'hover:border-primary/50'
    }`}
  >
    <span className={`material-symbols-outlined text-4xl ${active ? 'text-primary' : 'text-gray-400'}`}>{icon}</span>
    <div className="text-center">
      <div className="font-bold">{title}</div>
      <div className="text-xs text-text-muted mt-1">{desc}</div>
    </div>
  </button>
);

export default Onboarding;
