
import React from 'react';
import { UserProfile } from '../types';

const Settings: React.FC<{ user: UserProfile }> = ({ user }) => {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-6 md:p-12 max-w-5xl mx-auto w-full space-y-12">
      <header className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight">Settings</h1>
        <p className="text-text-muted">Manage your account and wellness preferences.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        <aside className="w-full lg:w-72 space-y-4 lg:sticky lg:top-12">
          <div className="bg-white dark:bg-surface-dark border rounded-2xl p-4 space-y-1">
             <NavItem icon="person" label="Account" />
             <NavItem icon="spa" label="Wellness Profile" active />
             <NavItem icon="notifications" label="Notifications" />
             <NavItem icon="shield" label="Data & Privacy" />
          </div>
        </aside>

        <main className="flex-1 space-y-10">
          <section className="bg-white dark:bg-surface-dark p-10 rounded-3xl border shadow-sm space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Personal Information</h3>
              <button className="text-primary font-bold">Edit Info</button>
            </div>
            
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Input label="Full Name" value={user.name} />
              <Input label="Age" value={user.age} type="number" />
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-text-muted uppercase">Location</label>
                <div className="relative">
                   <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">location_on</span>
                   <input className="w-full h-12 pl-12 pr-4 bg-background-light dark:bg-background-dark rounded-xl border outline-none focus:ring-1 focus:ring-primary" value="Portland, Oregon, USA" />
                </div>
              </div>
            </form>
          </section>

          <section className="bg-white dark:bg-surface-dark p-10 rounded-3xl border shadow-sm space-y-8">
            <h3 className="text-2xl font-bold">Preferences</h3>
            <div className="space-y-6">
              <Toggle label="Daily Routine Reminders" desc="Nudges for your morning and evening rituals." checked />
              <Toggle label="Weekly Insights" desc="A summary of your progress sent every Sunday." checked />
            </div>
          </section>

          <section className="bg-red-50 dark:bg-red-900/10 p-10 rounded-3xl border border-red-100 dark:border-red-900/30 space-y-4">
             <h4 className="text-red-700 font-bold">Danger Zone</h4>
             <p className="text-sm text-red-600/80">Deleting your account is permanent and will remove all of your health history.</p>
             <button className="px-6 py-2 bg-white dark:bg-background-dark text-red-600 border border-red-200 dark:border-red-800 rounded-xl font-bold">Delete Account</button>
          </section>
        </main>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active }: any) => (
  <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
    active ? 'bg-primary/10 text-primary font-bold' : 'text-text-muted hover:bg-gray-50'
  }`}>
    <span className="material-symbols-outlined">{icon}</span>
    {label}
  </button>
);

const Input = ({ label, value, type = "text" }: any) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-text-muted uppercase">{label}</label>
    <input 
      type={type} 
      defaultValue={value}
      className="w-full h-12 px-4 bg-background-light dark:bg-background-dark rounded-xl border outline-none focus:ring-1 focus:ring-primary font-medium" 
    />
  </div>
);

const Toggle = ({ label, desc, checked }: any) => (
  <div className="flex justify-between items-center gap-4">
    <div>
      <p className="font-bold">{label}</p>
      <p className="text-sm text-text-muted">{desc}</p>
    </div>
    <div className={`w-12 h-6 rounded-full relative transition-all cursor-pointer ${checked ? 'bg-primary' : 'bg-gray-200'}`}>
       <div className={`absolute top-1 size-4 bg-white rounded-full shadow-sm transition-all ${checked ? 'right-1' : 'left-1'}`}></div>
    </div>
  </div>
);

export default Settings;
