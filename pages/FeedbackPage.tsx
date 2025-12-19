import React, { useState } from 'react';
import { STAFF_MEMBERS } from '../constants';
import { Star, Send, ChevronLeft, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '../types';

export const FeedbackPage: React.FC = () => {
    const navigate = useNavigate();
    const [selectedStaff, setSelectedStaff] = useState(STAFF_MEMBERS[0].id);
    const [rating, setRating] = useState(0);

    return (
        <div className="pt-6 px-6 min-h-screen relative overflow-hidden">
             {/* Background Blob */}
             <div className="fixed top-0 left-0 w-full h-[300px] bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />

             <div className="flex items-center mb-8 relative z-10">
                <button onClick={() => navigate(AppRoute.HOME)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white transition-colors backdrop-blur-md border border-white/5">
                    <ChevronLeft size={20} />
                </button>
                <h1 className="text-xl font-bold ml-4 text-white">Tu Opinión</h1>
            </div>

            <div className="glass-card rounded-[2rem] p-8 text-center mb-8 animate-slide-up">
                 <div className="w-16 h-16 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/30 text-white">
                    <MessageSquare size={32} fill="currentColor" fillOpacity={0.2} />
                 </div>
                 <h2 className="text-xl font-bold text-white mb-2">¡Ayúdanos a mejorar!</h2>
                 <p className="text-slate-400 text-sm">Tu feedback es crucial para premiar a nuestro mejor talento.</p>
            </div>

            <div className="mb-8 animate-slide-up delay-100">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 block">¿A quién evaluamos?</label>
                <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-4 px-1">
                    {STAFF_MEMBERS.map(staff => (
                        <div 
                            key={staff.id}
                            onClick={() => setSelectedStaff(staff.id)}
                            className={`flex-shrink-0 flex flex-col items-center space-y-3 cursor-pointer transition-all duration-300 ${selectedStaff === staff.id ? 'opacity-100 scale-105' : 'opacity-40 grayscale scale-100'}`}
                        >
                            <div className={`relative p-1 rounded-full border-2 ${selectedStaff === staff.id ? 'border-cyan-500' : 'border-transparent'}`}>
                                <img src={staff.avatarUrl} className="w-16 h-16 rounded-full object-cover" />
                                {selectedStaff === staff.id && (
                                    <div className="absolute -bottom-1 -right-1 bg-cyan-500 rounded-full p-1 border-2 border-slate-900">
                                        <Star size={10} fill="currentColor" className="text-slate-900" />
                                    </div>
                                )}
                            </div>
                            <span className="text-xs font-bold text-center w-20 truncate text-white">{staff.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-8 animate-slide-up delay-200">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 block">Calificación General</label>
                <div className="glass-card rounded-2xl p-4 flex justify-between items-center px-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                            key={star} 
                            onClick={() => setRating(star)}
                            className="transition-transform active:scale-90 hover:scale-110 focus:outline-none"
                        >
                            <Star 
                                size={36} 
                                className={`transition-colors duration-300 ${star <= rating ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]" : "text-slate-700"}`} 
                                strokeWidth={star <= rating ? 0 : 1.5}
                            />
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-8 animate-slide-up delay-300">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 block">Comentarios</label>
                <textarea 
                    className="w-full bg-slate-900/50 border border-white/10 rounded-2xl p-5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500 transition-all h-32 resize-none text-sm leading-relaxed"
                    placeholder="Cuéntanos qué fue lo que más te gustó..."
                ></textarea>
            </div>

            <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-bold shadow-lg hover:bg-slate-200 transition-colors flex items-center justify-center animate-slide-up delay-300">
                <Send size={18} className="mr-2" />
                Enviar Feedback
            </button>
            <div className="h-10"></div>
        </div>
    );
};