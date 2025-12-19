import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRoute, UserProfile } from '../types';
import { CAR_DATABASE } from '../constants';
import { ChevronRight, Car, User, Sparkles, CheckCircle2 } from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [model, setModel] = useState('');
  const [loading, setLoading] = useState(false);

  const carBrands = Object.keys(CAR_DATABASE).filter(k => k !== 'Generic');

  const handleFinish = () => {
    if (!name || !selectedBrand || !model) return;

    setLoading(true);

    const newUser: UserProfile = {
      name: name,
      memberSince: new Date().toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }),
      totalSavings: 0,
      washesCount: 0,
      membershipTier: 'Free',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400', // Default avatar
      vehicleBrand: selectedBrand,
      vehicleModel: model,
      vehicleImage: CAR_DATABASE[selectedBrand] || CAR_DATABASE['Generic']
    };

    // Simulate system configuration effect
    setTimeout(() => {
      // Save user
      localStorage.setItem('iwash_user', JSON.stringify(newUser));
      
      // Dispatch storage event to notify other components immediately
      window.dispatchEvent(new Event('storage'));
      
      // Navigate smoothly without reloading the page
      navigate(AppRoute.HOME);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-hidden flex flex-col items-center justify-center p-6">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 pointer-events-none"></div>
      <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
      
      {/* Step 1: Identity */}
      {step === 1 && (
        <div className="w-full max-w-md animate-slide-up relative z-10">
          <div className="mb-10 text-center">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                <User size={32} className="text-cyan-400" />
            </div>
            <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Identificación</h1>
            <p className="text-slate-400">¿Cómo deberíamos llamarte?</p>
          </div>

          <div className="space-y-6">
             <div className="relative group">
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre (Ej. Eduardo)"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-2xl p-5 text-xl text-center text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-bold"
                  autoFocus
                />
                <div className="absolute inset-0 rounded-2xl bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
             </div>

             <button 
                disabled={name.length < 2}
                onClick={() => setStep(2)}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center"
             >
                Continuar <ChevronRight className="ml-2" />
             </button>
          </div>
        </div>
      )}

      {/* Step 2: Vehicle */}
      {step === 2 && !loading && (
        <div className="w-full max-w-md animate-slide-up relative z-10">
           <div className="mb-8 text-center">
            <div className="w-16 h-16 bg-purple-500/10 rounded-2xl border border-purple-500/20 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                <Car size={32} className="text-purple-400" />
            </div>
            <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Tu Máquina</h1>
            <p className="text-slate-400">Personalizando tu experiencia...</p>
          </div>

          <div className="space-y-4">
             {/* Brand Selector */}
             <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block pl-2">Marca</label>
                <div className="grid grid-cols-2 gap-3 mb-4">
                   {carBrands.map(brand => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                          selectedBrand === brand 
                          ? 'bg-white text-slate-950 border-white shadow-[0_0_15px_rgba(255,255,255,0.3)] scale-105' 
                          : 'bg-slate-800/50 text-slate-400 border-white/5 hover:bg-slate-800'
                        }`}
                      >
                        {brand}
                      </button>
                   ))}
                </div>
             </div>

             {/* Model Input */}
             <div className="relative">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block pl-2">Modelo</label>
                <input 
                  type="text" 
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="Ej. Corolla, Serie 3, Civic..."
                  className="w-full bg-slate-900/50 border border-white/10 rounded-2xl p-4 text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-medium"
                />
             </div>

             <button 
                disabled={!selectedBrand || model.length < 2}
                onClick={handleFinish}
                className="w-full py-4 mt-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold rounded-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center"
             >
                <Sparkles size={18} className="mr-2" />
                Finalizar Configuración
             </button>
             
             <button onClick={() => setStep(1)} className="w-full py-3 text-slate-500 text-sm font-medium hover:text-white transition-colors">
                 Volver
             </button>
          </div>
        </div>
      )}

      {/* Step 3: Loading System */}
      {loading && (
        <div className="text-center animate-pulse z-10">
            <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-t-cyan-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-4 bg-cyan-500/20 rounded-full blur-xl animate-pulse"></div>
            </div>
            <h2 className="text-2xl font-black text-white mb-2">Configurando HUD</h2>
            <p className="text-cyan-400 font-mono text-sm tracking-widest">
                CARGANDO PREFERENCIAS...
            </p>
        </div>
      )}
    </div>
  );
};