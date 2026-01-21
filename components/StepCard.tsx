
import React, { useState } from 'react';
import { Step } from '../types';
import { getIcon } from '../constants';
import { CheckCircle2, AlertTriangle, Lightbulb as BulbIcon, ChevronDown, ChevronUp, Square, CheckSquare } from 'lucide-react';

interface StepCardProps {
  step: Step;
  index: number;
  onToggle: (id: number, completed: boolean) => void;
}

const StepCard: React.FC<StepCardProps> = ({ step, index, onToggle }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [showExtras, setShowExtras] = useState(false);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newState = !isCompleted;
    setIsCompleted(newState);
    onToggle(step.id, newState);
  };

  return (
    <div 
      className={`relative group p-8 rounded-[40px] border transition-all duration-700 flex flex-col h-full animate-reveal
        ${isCompleted 
          ? 'bg-emerald-500/10 border-emerald-500/40 shadow-2xl shadow-emerald-500/10 translate-y-[-8px]' 
          : 'bg-slate-800/40 border-slate-700/50 hover:border-amber-500/40 hover:bg-slate-800/70 hover:shadow-3xl hover:shadow-amber-500/10'
        }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Step Number Badge */}
      <div className={`absolute -top-4 -right-4 w-10 h-10 rounded-full flex items-center justify-center text-sm font-black shadow-2xl transition-all duration-500 z-10
        ${isCompleted ? 'bg-emerald-500 text-white rotate-[720deg] scale-110' : 'bg-slate-700 text-slate-400'}`}>
        {step.id}
      </div>
      
      <div className="flex items-start justify-between gap-4 mb-6 relative">
        <div className="flex items-center gap-5">
          <div className={`p-4 rounded-2xl transition-all duration-500 icon-idle ${isCompleted ? 'bg-emerald-500/20 text-emerald-400 scale-125 rotate-6' : 'bg-amber-500/10 text-amber-500'}`}>
            {getIcon(step.icon)}
          </div>
          <h3 className={`text-2xl font-black leading-tight transition-colors duration-500 ${isCompleted ? 'text-emerald-400' : 'text-white group-hover:text-amber-400'}`}>
            {step.title}
          </h3>
        </div>

        <button 
          onClick={handleToggle}
          aria-label={isCompleted ? "Mark as incomplete" : "Mark as complete"}
          className={`shrink-0 mt-1 transition-all duration-300 active:scale-50 hover:scale-125 ${isCompleted ? 'text-emerald-500' : 'text-slate-600 hover:text-amber-500'}`}
        >
          {isCompleted ? (
            <CheckSquare size={36} fill="currentColor" fillOpacity="0.2" className="animate-in zoom-in" />
          ) : (
            <Square size={36} />
          )}
        </button>
      </div>

      <div className="space-y-4 mb-8 flex-grow">
        {step.content.map((line, idx) => (
          <p 
            key={idx} 
            className={`text-slate-300 text-base leading-relaxed transition-all duration-500 font-medium ${isCompleted ? 'opacity-40 line-through decoration-emerald-500/40 translate-x-2' : 'opacity-100'} ${
              line.startsWith('❌') ? 'text-red-400/90' : 
              line.startsWith('✔️') ? 'text-emerald-400/90' : ''
            }`}
          >
            {line}
          </p>
        ))}
      </div>

      {/* Extras Toggle Section */}
      <div className={`mt-auto border-t transition-colors duration-500 pt-6 ${isCompleted ? 'border-emerald-500/20' : 'border-slate-700/50'}`}>
        <button 
          onClick={() => setShowExtras(!showExtras)}
          className={`flex items-center justify-between w-full transition-all text-xs font-black uppercase tracking-[0.2em] group/btn ${isCompleted ? 'text-emerald-500/70 hover:text-emerald-400' : 'text-slate-500 hover:text-slate-200'}`}
        >
          <span>نصائح وحركات إضافية</span>
          <div className={`transition-transform duration-500 ${showExtras ? 'rotate-180 bg-amber-500/20 text-amber-500' : 'bg-slate-700 text-slate-500'} p-1.5 rounded-full`}>
            <ChevronDown size={20} />
          </div>
        </button>
        
        {showExtras && (
          <div className="mt-6 space-y-5 animate-in fade-in slide-in-from-top-4 duration-500">
            {step.proTip && (
              <div className="bg-amber-500/5 p-5 rounded-[25px] border border-amber-500/10 group/tip shadow-inner">
                <div className="flex items-center gap-3 text-amber-500 mb-3 text-sm font-black">
                  <BulbIcon size={18} className="animate-pulse" /> نصيحة فنان:
                </div>
                <p className="text-slate-300 text-sm leading-relaxed font-medium">{step.proTip}</p>
              </div>
            )}
            {step.commonMistake && (
              <div className="bg-red-500/5 p-5 rounded-[25px] border border-red-500/10 group/mistake shadow-inner">
                <div className="flex items-center gap-3 text-red-400 mb-3 text-sm font-black">
                  <AlertTriangle size={18} className="animate-bounce" /> غلطة شائعة:
                </div>
                <p className="text-slate-300 text-sm leading-relaxed font-medium">{step.commonMistake}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StepCard;
