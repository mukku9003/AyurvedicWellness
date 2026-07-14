
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface DisclaimerProps {
  onAccept: () => void;
}

const Disclaimer: React.FC<DisclaimerProps> = ({ onAccept }) => {
  const navigate = useNavigate();

  const handleAccept = () => {
    onAccept();
    navigate('/onboarding');
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar py-12 px-4 max-w-4xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-black tracking-tight">Important: Please Read First</h1>
        <p className="text-text-muted text-lg">Transparency and safety are our priorities.</p>
      </div>

      <div className="rounded-2xl overflow-hidden shadow-xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row">
        <div className="md:w-1/3 bg-cover bg-center h-48 md:h-auto" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuA5sx2BgtQsvJlwfyI9maGrkl38iwrB5zIHxGck49GXn81zgQvZ0P0myAGt8ojsjAmNSW8HzEIkj9Fiog9a0E4FD3IAcJ_RmkQbWtwbSelhpTh-6pzkAQZzh2qJasL4ycdkRP62-JpugRW6V-lrX0qAw6d92zNB0JyVlmTEi5s0xljO7LcOB9V9Ff7NlaQt1vndfGPU6Za2GAbhc4IxoNXpNMyyV-8EXly8iAlJIQUBGYYoaIPffcUZU_NSZb_AOLRh6_cghaeXmpQ9')` }}></div>
        <div className="p-8 md:w-2/3 space-y-6 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-amber-500">
            <span className="material-symbols-outlined">info</span>
            <span className="text-xs font-bold uppercase">Disclaimer</span>
          </div>
          <h2 className="text-2xl font-bold">Your Guide, Not Your Doctor</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            This application functions as a lifestyle coach based on ancient Ayurvedic principles. It is <strong>not intended to diagnose, treat, or prevent any disease.</strong> Always consult with a qualified healthcare professional.
          </p>
          <button 
            onClick={handleAccept}
            className="bg-primary hover:bg-green-400 text-background-dark font-bold py-3 px-8 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            I Understand & Accept
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold">The Wisdom of Doshas</h3>
        <p className="text-text-muted">Ayurveda teaches that well-being comes from balancing three fundamental energies.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <EduCard icon="air" title="Vata Energy" color="blue" desc="Associated with movement and change. Creativity and flexibility." />
        <EduCard icon="local_fire_department" title="Pitta Energy" color="orange" desc="Associated with metabolism. Intelligence and strong digestion." />
        <EduCard icon="water_drop" title="Kapha Energy" color="green" desc="Associated with structure. Calmness and endurance." />
      </div>
    </div>
  );
};

const EduCard = ({ icon, title, desc, color }: { icon: string, title: string, desc: string, color: string }) => (
  <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-surface-dark space-y-4">
    <div className={`size-12 rounded-full flex items-center justify-center bg-${color}-50 text-${color}-600`}>
      <span className="material-symbols-outlined text-2xl">{icon}</span>
    </div>
    <h4 className="font-bold">{title}</h4>
    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
  </div>
);

export default Disclaimer;
