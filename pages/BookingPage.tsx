import React, { useState, useEffect, useRef } from 'react';
import { Clock, CheckCircle2, ChevronLeft, ChevronRight, Calendar as CalIcon, Sparkles, ArrowRight, MapPin, FileText, X, ClipboardList, Sun, Moon, Zap, Star, Shield, Scan } from 'lucide-react';
import { STAFF_MEMBERS, BOOKING_TIMES } from '../constants';
import { Staff, AppRoute, BookingSlot } from '../types';
import { useNavigate } from 'react-router-dom';

enum BookingStep {
  DATE_TIME,
  STAFF,
  CONFIRMATION
}

export const BookingPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<BookingStep>(BookingStep.DATE_TIME);
  const [selectedDate, setSelectedDate] = useState<number>(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [showTicket, setShowTicket] = useState(false);
  
  // Carousel State
  const [currentStaffIndex, setCurrentStaffIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const dates = [
    { day: 'HOY', num: 12, label: 'OCT', available: true },
    { day: 'MAÑ', num: 13, label: 'OCT', available: true },
    { day: 'JUE', num: 14, label: 'OCT', available: true },
    { day: 'VIE', num: 15, label: 'OCT', available: false },
    { day: 'SÁB', num: 16, label: 'OCT', available: true },
  ];

  const morningSlots = BOOKING_TIMES.filter(t => parseInt(t.time) < 12);
  const afternoonSlots = BOOKING_TIMES.filter(t => parseInt(t.time) >= 12);

  // Initialize selected staff
  useEffect(() => {
    if (STAFF_MEMBERS.length > 0 && !selectedStaff) {
        setSelectedStaff(STAFF_MEMBERS[0]);
    }
  }, []);

  // Update selected staff when index changes
  useEffect(() => {
    setSelectedStaff(STAFF_MEMBERS[currentStaffIndex]);
  }, [currentStaffIndex]);

  const handleNext = () => {
    if (step === BookingStep.DATE_TIME && selectedTime) setStep(BookingStep.STAFF);
    else if (step === BookingStep.STAFF && selectedStaff) setStep(BookingStep.CONFIRMATION);
  };

  const handleBack = () => {
    if (step === BookingStep.CONFIRMATION) setStep(BookingStep.STAFF);
    else if (step === BookingStep.STAFF) setStep(BookingStep.DATE_TIME);
    else navigate(AppRoute.HOME);
  };

  // Carousel Logic
  const nextStaff = () => {
    if (currentStaffIndex < STAFF_MEMBERS.length - 1) {
        setCurrentStaffIndex(prev => prev + 1);
    }
  };

  const prevStaff = () => {
    if (currentStaffIndex > 0) {
        setCurrentStaffIndex(prev => prev - 1);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) nextStaff();
    if (isRightSwipe) prevStaff();
  };

  return (
    <div className="min-h-screen pb-40 pt-6 px-6 relative overflow-hidden flex flex-col bg-[#020617] text-white">
       {/* Background Effects */}
       <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black z-0 pointer-events-none"></div>
       <div className="fixed top-[-20%] right-[-20%] w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative z-20 animate-slide-up">
        <button onClick={handleBack} className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-300 hover:bg-white/10 transition-all">
          <ChevronLeft size={20} />
        </button>
        <div className="flex flex-col items-end">
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Paso {step + 1}/3</span>
             <div className="flex space-x-1 mt-1">
                {[0, 1, 2].map(i => (
                    <div key={i} className={`h-1 w-6 rounded-full transition-colors ${step >= i ? 'bg-cyan-500' : 'bg-slate-800'}`}></div>
                ))}
             </div>
        </div>
      </div>

      <div className="flex-1 relative z-10 flex flex-col">
        {step === BookingStep.DATE_TIME && (
            <div className="animate-slide-up delay-100">
                 <h1 className="text-3xl font-black mb-1">Elige Turno</h1>
                 <p className="text-slate-400 text-sm mb-8">Sincroniza tu agenda con nosotros.</p>

                 {/* Date Selector */}
                 <div className="mb-8 overflow-visible">
                    <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-2">
                        {dates.map((d, index) => (
                            <button
                                key={index}
                                disabled={!d.available}
                                onClick={() => setSelectedDate(index)}
                                className={`flex-shrink-0 relative w-[72px] h-[90px] rounded-2xl flex flex-col items-center justify-center transition-all duration-300 ${
                                    selectedDate === index 
                                    ? 'bg-cyan-500 text-slate-950 scale-110 shadow-[0_0_20px_rgba(34,211,238,0.4)] z-10' 
                                    : d.available 
                                        ? 'bg-slate-800/50 border border-white/10 text-slate-400' 
                                        : 'bg-slate-900/50 border border-white/5 text-slate-700 opacity-50'
                                }`}
                            >
                                <span className="text-[10px] font-bold uppercase mb-1">{d.day}</span>
                                <span className="text-2xl font-black leading-none">{d.num}</span>
                                <span className="text-[9px] font-medium mt-1">{d.label}</span>
                            </button>
                        ))}
                    </div>
                 </div>

                 {/* Time Slots */}
                 <div className="space-y-6">
                    <div>
                        <div className="flex items-center mb-3">
                            <Sun size={14} className="text-amber-400 mr-2" />
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mañana</span>
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                            {morningSlots.map((slot) => (
                                <TimeSlot key={slot.time} slot={slot} selected={selectedTime === slot.time} onSelect={() => setSelectedTime(slot.time)} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center mb-3">
                            <Moon size={14} className="text-indigo-400 mr-2" />
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tarde</span>
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                            {afternoonSlots.map((slot) => (
                                <TimeSlot key={slot.time} slot={slot} selected={selectedTime === slot.time} onSelect={() => setSelectedTime(slot.time)} />
                            ))}
                        </div>
                    </div>
                 </div>
            </div>
        )}

        {step === BookingStep.STAFF && (
            <div className="flex flex-col h-full animate-slide-up delay-100">
                 <div className="text-center mb-6">
                    <h1 className="text-3xl font-black mb-1">Expertos</h1>
                    <p className="text-slate-400 text-sm">Desliza para seleccionar tu especialista.</p>
                 </div>

                 {/* 3D Carousel Container */}
                 <div 
                    className="relative flex-1 flex items-center justify-center perspective-1000 min-h-[400px]"
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                 >
                    {/* Navigation Arrows (Desktop Friendly) */}
                    {currentStaffIndex > 0 && (
                        <button onClick={prevStaff} className="absolute left-0 z-30 p-2 bg-white/10 rounded-full hover:bg-white/20 backdrop-blur-md">
                            <ChevronLeft size={24} />
                        </button>
                    )}
                    {currentStaffIndex < STAFF_MEMBERS.length - 1 && (
                        <button onClick={nextStaff} className="absolute right-0 z-30 p-2 bg-white/10 rounded-full hover:bg-white/20 backdrop-blur-md">
                            <ChevronRight size={24} />
                        </button>
                    )}

                    {/* Cards */}
                    <div className="relative w-full h-[450px] flex items-center justify-center preserve-3d">
                        {STAFF_MEMBERS.map((staff, index) => {
                            const offset = index - currentStaffIndex;
                            const isActive = offset === 0;
                            const isPrev = offset === -1;
                            const isNext = offset === 1;
                            
                            // Determine styles based on position
                            let transform = 'translateX(0) scale(0.8) opacity(0)';
                            let zIndex = 0;
                            let opacity = 0;

                            if (isActive) {
                                transform = 'translateX(0) scale(1) rotateY(0deg)';
                                zIndex = 20;
                                opacity = 1;
                            } else if (isPrev) {
                                transform = 'translateX(-110%) scale(0.85) rotateY(15deg)';
                                zIndex = 10;
                                opacity = 0.5;
                            } else if (isNext) {
                                transform = 'translateX(110%) scale(0.85) rotateY(-15deg)';
                                zIndex = 10;
                                opacity = 0.5;
                            }

                            if (Math.abs(offset) > 1) return null; // Hide distant cards

                            return (
                                <div 
                                    key={staff.id}
                                    className="absolute w-[80%] max-w-[300px] transition-all duration-500 ease-out will-change-transform"
                                    style={{ transform, zIndex, opacity }}
                                >
                                    {/* The Card */}
                                    <div className="relative rounded-[2.5rem] overflow-hidden bg-slate-900 shadow-2xl border border-white/10 aspect-[3/4]">
                                        
                                        {/* Image */}
                                        <div className="absolute inset-0">
                                            <img src={staff.avatarUrl} alt={staff.name} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                                        </div>

                                        {/* Content */}
                                        <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full">
                                            <div className="mb-4">
                                                <h2 className="text-3xl font-black text-white leading-none mb-1 shadow-black drop-shadow-lg">{staff.name}</h2>
                                                <p className="text-cyan-400 font-bold text-xs uppercase tracking-widest">{staff.role}</p>
                                            </div>

                                            {/* Skills */}
                                            {isActive && (
                                                <div className="space-y-3 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10 animate-slide-up delay-200">
                                                    <SkillBar label="Velocidad" value={staff.id === '2' ? 95 : 80} color="bg-amber-400" />
                                                    <SkillBar label="Detalle" value={staff.id === '1' || staff.id === '3' ? 98 : 85} color="bg-purple-400" />
                                                    
                                                    <div className="flex items-center justify-between pt-2 border-t border-white/10 mt-2">
                                                        <div className="flex items-center text-amber-400">
                                                            <Star size={14} fill="currentColor" className="mr-1"/>
                                                            <span className="font-bold text-sm">{staff.rating}</span>
                                                        </div>
                                                        <span className="text-[10px] text-slate-400">{staff.likes} likes</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                 </div>
            </div>
        )}

        {step === BookingStep.CONFIRMATION && (
            <div className="flex-1 flex flex-col items-center justify-center animate-slide-up delay-100 relative z-20">
                <div className="relative w-full max-w-sm bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 text-center shadow-2xl overflow-hidden">
                    {/* Decorative Glow */}
                    <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 animate-spin-slow pointer-events-none"></div>

                    <div className="relative z-10">
                    {/* Success Header */}
                    <div className="mb-6">
                        <h2 className="text-3xl font-black text-white mb-1 tracking-tight">¡Confirmado!</h2>
                        <p className="text-cyan-400 font-bold text-xs uppercase tracking-widest">Reserva Exitosa</p>
                    </div>

                    {/* QR Code Section */}
                    <div className="bg-white p-4 rounded-2xl inline-block shadow-[0_0_30px_rgba(255,255,255,0.1)] mb-6 relative group transform hover:scale-105 transition-transform">
                        <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=IWASH-${selectedDate}-${selectedTime}`} 
                            className="w-48 h-48 mix-blend-multiply" 
                            alt="QR Code"
                        />
                        <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500 animate-[scan_2s_linear_infinite] opacity-50"></div>
                    </div>

                    {/* Warning */}
                    <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 mb-6 flex items-start text-left">
                        <div className="mt-0.5 mr-3 text-amber-400">
                            <Scan size={16} />
                        </div>
                        <p className="text-[11px] text-amber-200/80 leading-tight">
                            <span className="font-bold text-amber-400 block mb-0.5">Importante</span>
                            Presenta este código QR al llegar al local para validar tu acceso.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <button 
                            onClick={() => setShowTicket(true)}
                            className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-white/5 transition-all flex items-center justify-center group"
                        >
                            <FileText size={18} className="mr-2 text-cyan-400 group-hover:scale-110 transition-transform" />
                            Ver Detalles del Ticket
                        </button>
                        
                        <button 
                            onClick={() => navigate(AppRoute.HOME)}
                            className="w-full py-3.5 bg-white text-slate-950 font-bold rounded-xl shadow-lg hover:bg-slate-200 transition-colors"
                        >
                            Volver al Inicio
                        </button>
                    </div>
                    </div>
                </div>

                {/* Ticket Details Modal Overlay */}
                {showTicket && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowTicket(false)}></div>
                        <div className="bg-[#0f172a] w-full max-w-sm rounded-[2rem] border border-white/10 p-6 relative shadow-2xl animate-in zoom-in-95 duration-300">
                            <button onClick={() => setShowTicket(false)} className="absolute top-4 right-4 p-2 bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors z-20">
                                <X size={20} />
                            </button>
                            
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                                <Sparkles className="text-cyan-400 mr-2" size={20} />
                                Detalles del Servicio
                            </h3>

                            {/* Ticket Content */}
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <img src={selectedStaff?.avatarUrl} className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-700" />
                                    <div>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase">Especialista</p>
                                        <p className="text-white font-bold text-lg">{selectedStaff?.name}</p>
                                        <p className="text-cyan-400 text-xs font-bold uppercase tracking-wider">{selectedStaff?.role}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 bg-white/5 rounded-2xl p-4">
                                    <div>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Fecha</p>
                                        <div className="flex items-center text-white font-bold">
                                            <CalIcon size={16} className="mr-2 text-slate-400"/>
                                            {dates[selectedDate].num} {dates[selectedDate].label}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Hora</p>
                                        <div className="flex items-center text-white font-bold">
                                            <Clock size={16} className="mr-2 text-slate-400"/>
                                            {selectedTime}
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="border-t border-dashed border-white/10 pt-6">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase">Total Estimado</p>
                                            <p className="text-2xl font-black text-white">S/ 45.00</p>
                                        </div>
                                        <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-lg text-xs font-bold border border-green-500/30">
                                            Pagado
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        )}
      </div>

      {/* Primary Action Button (Floating Dock) */}
      {step !== BookingStep.CONFIRMATION && (
        <div className="fixed bottom-28 left-0 right-0 px-6 z-40 flex justify-center pointer-events-none">
          <button
            disabled={(step === BookingStep.DATE_TIME && !selectedTime)}
            onClick={handleNext}
            className="pointer-events-auto w-full max-w-sm bg-gradient-to-r from-white to-slate-200 text-slate-950 h-16 rounded-[2rem] font-black text-lg shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)] disabled:opacity-0 disabled:translate-y-10 disabled:pointer-events-none hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-between px-2 pl-8 group"
          >
            <span>CONTINUAR</span>
            <div className="w-12 h-12 bg-slate-950 rounded-full flex items-center justify-center text-white group-hover:rotate-0 transition-transform duration-300">
                <ArrowRight size={24} />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

// Simplified Components
const TimeSlot: React.FC<{ slot: BookingSlot, selected: boolean, onSelect: () => void }> = ({ slot, selected, onSelect }) => (
    <button
        disabled={!slot.available}
        onClick={onSelect}
        className={`relative h-10 rounded-xl text-xs font-bold transition-all duration-300 border ${
            !slot.available 
            ? 'bg-transparent border-transparent text-slate-600 cursor-not-allowed' 
            : selected
                ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)] scale-105 z-10'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
        }`}
    >
        {slot.time}
    </button>
);

const SkillBar: React.FC<{ label: string, value: number, color: string }> = ({ label, value, color }) => (
    <div>
        <div className="flex justify-between text-[9px] uppercase font-bold text-slate-400 mb-1">
            <span>{label}</span>
            <span>{value}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-700/50 rounded-full overflow-hidden">
            <div className={`h-full ${color} rounded-full shadow-[0_0_8px_currentColor]`} style={{ width: `${value}%` }}></div>
        </div>
    </div>
);