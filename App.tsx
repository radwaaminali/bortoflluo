
import React, { useEffect, useState } from 'react';
import { STEPS, TEMPLATES, getIcon } from './constants';
import { GoogleGenAI } from "@google/genai";
import StepCard from './components/StepCard';
import { 
  Sparkles, 
  ChevronDown, 
  ArrowUp, 
  CheckCircle2,
  Palette, 
  Star, 
  Cpu, 
  RefreshCcw, 
  Rocket,
  ShieldAlert, 
  Wrench,
  ExternalLink,
  Award,
  HelpCircle,
  Zap,
  TrendingUp,
  MessageSquare,
  Plus,
  Minus,
  Layers,
  Layout as LayoutIcon,
  Copy,
  Check,
  MousePointer2,
  Lightbulb as IdeaIcon,
  FileCode2,
  Lock,
  Unplug,
  MessageCircle,
  Linkedin,
  Instagram,
  Mail
} from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`border rounded-[30px] transition-all duration-500 overflow-hidden ${isOpen ? 'bg-slate-800/60 border-amber-500/50 shadow-lg shadow-amber-500/5' : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'}`}>
      <button 
        onClick={onClick}
        className="w-full p-8 flex items-center justify-between text-right gap-4 group"
      >
        <span className={`text-xl font-black transition-colors duration-300 ${isOpen ? 'text-amber-500' : 'text-slate-200 group-hover:text-amber-400'}`}>
          {question}
        </span>
        <div className={`shrink-0 p-2 rounded-full transition-all duration-500 ${isOpen ? 'bg-amber-500 text-slate-900 rotate-180' : 'bg-slate-700 text-slate-400 group-hover:bg-slate-600'}`}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 border-t border-slate-700' : 'max-h-0 opacity-0'}`}>
        <div className="p-8 text-slate-300 leading-relaxed text-lg">
          {answer}
        </div>
      </div>
    </div>
  );
};

const TemplateCard: React.FC<{ template: any; index: number }> = ({ template, index }) => {
  const [copied, setCopied] = useState(false);

  const copyStructure = () => {
    const text = `Portfolio Template: ${template.name}\n\nStructure:\n${template.structure.map((s: string, i: number) => `${i+1}. ${s}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="bg-slate-800/40 border border-slate-700 p-8 rounded-[40px] flex flex-col hover:border-amber-500/40 transition-all group relative overflow-hidden h-full shadow-2xl animate-reveal"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[60px] pointer-events-none group-hover:bg-amber-500/10 transition-colors animate-blob-drift" />
      
      <div className="flex items-center gap-4 mb-6 relative">
        <div className="p-4 bg-amber-500/10 text-amber-500 rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg shadow-amber-500/5 icon-idle">
          {getIcon(template.icon)}
        </div>
        <h3 className="text-2xl font-black group-hover:text-amber-400 transition-colors">{template.name}</h3>
      </div>
      
      <p className="text-slate-300 mb-6 font-medium leading-relaxed">{template.description}</p>
      
      <div className="space-y-3 mb-8">
        <div className="flex items-center gap-2 text-sm bg-slate-900/40 p-3 rounded-xl border border-slate-700/50">
          <span className="text-amber-500 font-bold whitespace-nowrap">المود:</span>
          <span className="text-slate-400">{template.vibe}</span>
        </div>
        <div className="flex items-center gap-2 text-sm bg-slate-900/40 p-3 rounded-xl border border-slate-700/50">
          <span className="text-amber-500 font-bold whitespace-nowrap">مناسب لـ:</span>
          <span className="text-slate-400">{template.bestFor}</span>
        </div>
      </div>

      <div className="bg-slate-950/50 p-6 rounded-3xl border border-slate-700/50 space-y-4 mb-8 flex-grow shadow-inner">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-2">
          <MousePointer2 size={12} className="animate-bounce" /> ترتيب المحتوى:
        </p>
        {template.structure.map((item: string, i: number) => (
          <div key={i} className="flex items-start gap-3 text-sm text-slate-400 group/item">
            <span className="text-amber-500/30 font-black group-hover/item:text-amber-500 transition-colors">{i + 1}.</span>
            <span className="group-hover/item:text-slate-200 transition-colors">{item}</span>
          </div>
        ))}
      </div>

      <button 
        onClick={copyStructure}
        className={`w-full py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl ${copied ? 'bg-emerald-500 text-white shadow-emerald-500/20' : 'bg-slate-700 hover:bg-slate-600 text-slate-200 hover:text-white border border-slate-600'}`}
      >
        {copied ? <Check size={22} className="animate-in zoom-in" /> : <Copy size={22} />}
        {copied ? 'تم النسخ بنجاح!' : 'نسخ هيكل القالب'}
      </button>
    </div>
  );
};

const DecorativeIcon: React.FC<{ 
  name: string; 
  size: number; 
  isLoaded: boolean; 
  containerClass?: string; 
  delay?: string;
}> = ({ name, size, isLoaded, containerClass = "", delay = "0s" }) => {
  return (
    <div 
      className={`animate-organic-float ${containerClass}`} 
      style={{ animationDelay: delay }}
    >
      <div className={`p-6 rounded-[2.5rem] backdrop-blur-xl transition-all duration-1000 shadow-3xl overflow-hidden relative
        ${isLoaded 
          ? 'bg-slate-800/70 border border-slate-700/50 hover-vibrant cursor-pointer scale-100 opacity-100' 
          : 'skeleton-shimmer border border-slate-700/20 scale-95 opacity-80'}`}
      >
        <div className={`transition-all duration-700 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          {name === "Target" ? getIcon("Target", size) : 
           name === "Palette" ? <Palette size={size} className="icon-idle" /> : 
           <Layers size={size} className="icon-idle" />}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAssetsLoaded, setIsAssetsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  
  // AI Generator State
  const [aiMode, setAiMode] = useState<'idea' | 'template'>('idea');
  const [niche, setNiche] = useState('Social Media');
  const [customIdeaInput, setCustomIdeaInput] = useState('');
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isKeyError, setIsKeyError] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setIsAssetsLoaded(true), 2500);
    const handleScroll = () => {
      window.requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        setShowBackToTop(window.scrollY > 500);
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const progress = (completedSteps.length / STEPS.length) * 100;

  const handleStepToggle = (id: number, completed: boolean) => {
    if (completed) {
      setCompletedSteps(prev => [...new Set([...prev, id])]);
    } else {
      setCompletedSteps(prev => prev.filter(stepId => stepId !== id));
    }
  };

  const handleSelectKey = async () => {
    // @ts-ignore
    if (window.aistudio) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      setIsKeyError(false);
    }
  };

  const generateAI = async () => {
    setIsGenerating(true);
    setAiResult(null);
    setIsKeyError(false);
    
    try {
      // Use process.env.API_KEY as injected by the environment
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let prompt = '';
      
      if (aiMode === 'idea') {
        prompt = `I am a professional graphic designer specializing in ${niche}. Give me an advanced, detailed, and high-impact project idea for my portfolio. 
        Structure the response in Arabic (Egyptian dialect) like a mentor. 
        Include: 1. Project Name, 2. Client Profile, 3. The Challenge, 4. Key Deliverables, 5. The Twist.`;
      } else {
        const input = customIdeaInput || `Professional project in ${niche}`;
        prompt = `Based on this project idea: "${input}", create a professional "Portfolio Case Study Structure" (Template). 
        The structure should be tailored to ${niche} best practices.
        Respond in Arabic (Egyptian dialect) like a senior Creative Director.
        Include sections like: Introduction, The Goal, Research & Strategy, Execution Steps, Final Reveal, and Results. 
        For each section, tell the designer EXACTLY what to write and what visuals/images to include.`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      
      setAiResult(response.text);
    } catch (error: any) {
      console.error("AI Generation Error:", error);
      if (error.message?.includes("API_KEY") || error.message?.includes("403") || error.message?.includes("401")) {
        setIsKeyError(true);
        setAiResult("يا بطل، محتاجين نربط الـ AI بمفتاح شغال. دوس على زرار الربط اللي فوق عشان الخدمة تشتغل.");
      } else {
        setAiResult("حصل مشكلة فنية بسيطة.. جرب تدوس تاني، أو تأكد من جودة الإنترنت عندك.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const scrollToSteps = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('steps');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const handleExternalLink = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

  return (
    <div className="min-h-screen pb-20 relative bg-slate-900 selection:bg-amber-500/30">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1.5 z-[60] bg-slate-800 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-amber-500 to-red-500 transition-all duration-500 ease-out shadow-[0_0_20px_rgba(245,158,11,0.6)] shimmer-overlay"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none z-0">
          <div 
            className="absolute inset-0 opacity-10"
            style={{ 
              backgroundImage: 'radial-gradient(circle, #475569 1.5px, transparent 1.5px)', 
              backgroundSize: '50px 50px',
              transform: `translate3d(0, ${scrollY * 0.05}px, 0)`
            }}
          />
          <div className="absolute top-[-10%] left-[-5%] w-[60rem] h-[60rem] rounded-full blur-[160px] animate-blob-drift bg-amber-500/10 opacity-60" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[60rem] h-[60rem] rounded-full blur-[180px] animate-blob-drift animate-hue bg-red-500/10 opacity-60" style={{ animationDirection: 'reverse' }} />

          <div className="absolute top-[15%] right-[15%] pointer-events-auto hidden lg:block" style={{ transform: `translate3d(0, ${scrollY * 0.4}px, 0)` }}>
            <DecorativeIcon name="Target" size={80} isLoaded={isAssetsLoaded} />
          </div>
          <div className="absolute top-[45%] left-[10%] pointer-events-auto hidden lg:block" style={{ transform: `translate3d(0, ${scrollY * -0.2}px, 0)` }}>
            <DecorativeIcon name="Palette" size={80} isLoaded={isAssetsLoaded} delay="1.5s" containerClass="text-red-500" />
          </div>
          <div className="absolute bottom-[25%] right-[30%] pointer-events-auto hidden lg:block" style={{ transform: `translate3d(0, ${scrollY * 0.25}px, 0)` }}>
            <DecorativeIcon name="Layers" size={60} isLoaded={isAssetsLoaded} delay="3s" containerClass="text-sky-400" />
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <span className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-amber-500/10 text-amber-500 text-sm font-black mb-8 border border-amber-500/20 group hover:bg-amber-500/20 transition-all cursor-default shadow-xl">
              <Sparkles size={20} className="group-hover:animate-spin" />
              {completedSteps.length === STEPS.length ? "أنت الآن جاهز لسوق العمل! 🚀" : "دليلك الكامل للبورتفوليو الاحترافي"}
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.15] tracking-tight text-white">
              🎯 إزاي تعمل <span className="gradient-text animate-pulse">بورتفوليو</span> <br />
              يجيب لك عملاء؟
            </h1>
            <p className="text-2xl md:text-3xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
              بص يا فنان 👀.. الشغل الكتير مش هو اللي بيجيب عملاء، الشغل <span className="text-slate-200">"المظبوط"</span> هو اللي بيعمل كده.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <button onClick={scrollToSteps} className="px-12 py-6 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-2xl rounded-full transition-all shadow-2xl shadow-amber-500/20 active:scale-95 group flex items-center justify-center gap-4">
                ابدأ رحلتك
                <ChevronDown size={32} className="group-hover:translate-y-2 transition-transform" />
              </button>
              <a href="#ai-hub" className="px-12 py-6 bg-slate-800 hover:bg-slate-700 text-white font-black text-2xl rounded-full border border-slate-700 transition-all shadow-2xl active:scale-95 group flex items-center justify-center gap-4">
                <Cpu size={30} className="group-hover:rotate-[360deg] group-hover:text-amber-400 transition-all duration-700" />
                Creative Hub (AI)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* AI Hub Section (Updated for Connectivity) */}
      <section id="ai-hub" className="container mx-auto px-4 py-24 scroll-mt-24 relative z-10">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-[70px] p-10 md:p-20 relative overflow-hidden shadow-3xl">
          <div className="absolute -top-20 -left-20 w-[30rem] h-[30rem] bg-amber-500/10 blur-[130px] pointer-events-none animate-pulse" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="p-8 bg-amber-500/10 text-amber-500 rounded-[40px] mb-10 border border-amber-500/20 shadow-2xl icon-idle">
              <Sparkles size={72} className="animate-pulse" />
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter text-white">Creative Hub (AI)</h2>
            
            {/* Connection Toggle for AI Studio Environment */}
            <div className="mb-12 flex flex-col items-center animate-in fade-in duration-1000">
               <button 
                  onClick={handleSelectKey}
                  className="px-8 py-4 bg-slate-700 hover:bg-slate-600 text-amber-500 font-black rounded-2xl border border-amber-500/30 flex items-center gap-3 transition-all active:scale-95 shadow-lg group"
               >
                 <Unplug size={24} className="group-hover:rotate-12 transition-transform" />
                 ربط خدمة الـ AI (في حال لم تعمل)
               </button>
               <p className="mt-4 text-slate-500 text-sm flex items-center gap-2">
                 <ShieldAlert size={16} /> خدمة الـ AI تتطلب مفتاحاً من مشروع مدفوع. 
                 <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="underline text-amber-500/70 hover:text-amber-500">تفاصيل الفواتير</a>
               </p>
            </div>

            <p className="text-2xl text-slate-400 max-w-4xl mb-16 leading-relaxed font-medium">
              محتاج فكرة مشروع جديدة؟ ولا معاك فكرة ومحتاج <span className="text-slate-100">"هيكل احترافي"</span> يعرضها للعميل؟ الذكاء الاصطناعي في خدمتك.
            </p>

            {/* Mode Switcher */}
            <div className="flex bg-slate-950/50 p-3 rounded-[35px] border border-slate-700 mb-16 w-full max-w-2xl relative">
              <button 
                onClick={() => { setAiMode('idea'); setAiResult(null); }}
                className={`flex-1 py-5 rounded-[28px] font-black text-xl transition-all flex items-center justify-center gap-3 relative z-10 ${aiMode === 'idea' ? 'text-slate-950' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <IdeaIcon size={24} />
                توليد فكرة مشروع
              </button>
              <button 
                onClick={() => { setAiMode('template'); setAiResult(null); }}
                className={`flex-1 py-5 rounded-[28px] font-black text-xl transition-all flex items-center justify-center gap-3 relative z-10 ${aiMode === 'template' ? 'text-slate-950' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <FileCode2 size={24} />
                توليد هيكل Case Study
              </button>
              <div 
                className={`absolute top-3 bottom-3 w-[calc(50%-12px)] bg-amber-500 rounded-[28px] transition-all duration-500 ease-spring ${aiMode === 'template' ? 'translate-x-[calc(-100%-1px)]' : 'translate-x-0'}`}
              />
            </div>

            <div className="w-full max-w-3xl space-y-12">
              {aiMode === 'idea' ? (
                <div className="flex flex-wrap justify-center gap-5">
                  {['Social Media', 'Branding', 'UI/UX', 'Packaging', 'Typography', 'Logo Design'].map((item) => (
                    <button
                      key={item}
                      onClick={() => setNiche(item)}
                      className={`px-10 py-4 rounded-[25px] font-black text-lg transition-all border-2 ${niche === item ? 'bg-amber-500 border-amber-500 text-slate-950 shadow-2xl scale-110' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-amber-500/50'}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-6 w-full">
                  <p className="text-right text-slate-400 font-bold px-4 mb-2">ايه فكرة المشروع اللي عايز تعملها بورتفوليو؟</p>
                  <textarea 
                    value={customIdeaInput}
                    onChange={(e) => setCustomIdeaInput(e.target.value)}
                    placeholder="مثلاً: تصميم هوية بصرية لكافيه بيقدم قهوة مختصة بروح شبابية.."
                    className="w-full h-40 bg-slate-950/50 border-2 border-slate-700 rounded-[35px] p-8 text-white text-xl text-right focus:border-amber-500 outline-none transition-all placeholder:text-slate-700 font-medium"
                  />
                </div>
              )}

              <button 
                onClick={generateAI}
                disabled={isGenerating}
                className="w-full py-8 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-black text-3xl rounded-[35px] shadow-3xl hover:shadow-amber-500/40 active:scale-95 transition-all flex items-center justify-center gap-5 disabled:opacity-50"
              >
                {isGenerating ? <RefreshCcw size={40} className="animate-spin" /> : <Sparkles size={40} />}
                {isGenerating ? 'جاري التحليل والبناء...' : (aiMode === 'idea' ? 'توليد فكرة خرافية' : 'توليد الهيكل المخصص')}
              </button>
            </div>

            {aiResult && (
              <div className="mt-20 w-full max-w-5xl bg-slate-950/70 backdrop-blur-2xl border border-amber-500/30 p-12 md:p-20 rounded-[60px] text-right shadow-inner animate-reveal relative group">
                <div className="absolute -top-8 -right-8 bg-amber-500 text-slate-950 px-10 py-4 rounded-full font-black shadow-2xl transform rotate-6 group-hover:rotate-0 transition-transform text-xl flex items-center gap-3">
                  {aiMode === 'idea' ? <IdeaIcon size={24} /> : <FileCode2 size={24} />}
                  النتيجة ✨
                </div>
                <div className="text-slate-200 text-2xl leading-relaxed whitespace-pre-wrap font-medium">
                  {aiResult}
                </div>
                {isKeyError && (
                   <button 
                      onClick={handleSelectKey}
                      className="mt-8 px-8 py-4 bg-amber-500 text-slate-950 font-black rounded-xl flex items-center gap-3 mx-auto"
                   >
                     <Lock size={20} /> ربط الـ API Key الآن
                   </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Steps Section */}
      <section id="steps" className="container mx-auto px-4 py-24 scroll-mt-24 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 border-b border-slate-800/80 pb-12">
          <div className="text-right">
            <h2 className="text-5xl font-black mb-4 flex items-center gap-5 text-white">
               <Award className="text-amber-500 animate-bounce" size={48} /> خريطة الطريق
            </h2>
            <p className="text-xl text-slate-400 font-medium">10 خطوات عملية من الصفر للاحتراف</p>
          </div>
          <div className="bg-slate-800/60 px-10 py-6 rounded-[35px] border border-slate-700 flex items-center gap-8 shadow-3xl backdrop-blur-md">
            <div className="text-right">
              <p className="text-xs text-slate-500 font-black uppercase tracking-[0.2em]">التقدم الحالي</p>
              <p className="text-amber-500 text-4xl font-black">{Math.round(progress)}%</p>
            </div>
            <div className="w-20 h-20 rounded-full border-[6px] border-slate-700 border-t-amber-500 animate-spin-slow flex items-center justify-center relative shadow-inner">
               <CheckCircle2 className={`text-amber-500 transition-all duration-700 ${progress === 100 ? 'opacity-100 scale-125' : 'opacity-20 scale-100'}`} size={32} />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {STEPS.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} onToggle={handleStepToggle} />
          ))}
        </div>
      </section>

      {/* Templates Section */}
      <section className="container mx-auto px-4 py-32 scroll-mt-24 relative z-10">
        <div className="text-center mb-20 relative">
          <div className="inline-flex p-6 bg-amber-500/10 text-amber-500 rounded-[30px] mb-8 shadow-2xl border border-amber-500/20 icon-idle">
            <LayoutIcon size={48} />
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white">قوالب 'هيكلية' جاهزة</h2>
          <p className="text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-medium">
            مجموعة من الهياكل الكلاسيكية الناجحة اللي تقدر تبدأ بيها فوراً وتضمن عرض احترافي.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TEMPLATES.map((template, idx) => (
            <TemplateCard key={template.id} template={template} index={idx} />
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-32 scroll-mt-24 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-24">
            <div className="inline-flex p-6 bg-amber-500/10 text-amber-500 rounded-[30px] mb-8 shadow-2xl border border-amber-500/20 icon-idle">
              <HelpCircle size={48} />
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-6 text-white">أسئلة بتيجي في بالك</h2>
            <p className="text-2xl text-slate-400 font-medium">كل اللي محتاج تعرفه عشان تبدأ صح وتتجنب الحيرة</p>
          </div>
          <div className="space-y-6">
            {/* Added sample FAQ items for context */}
            {[
              { q: "هل لازم بورتفوليو فيه 50 مشروع؟", a: "لأ طبعاً! 5-8 مشاريع قوية ومبهرة أحسن بكتير من 50 مشروع مستواهم عادي." },
              { q: "إيه الفرق بين Behance و Instagram؟", a: "Behance ده المعرض الرسمي (Case Study)، انستجرام ده مكانه تخطف بيه العين وكواليس يومك." }
            ].map((faq, i) => (
              <div key={i} className="animate-reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <FAQItem 
                  question={faq.q} 
                  answer={faq.a} 
                  isOpen={openFaqIndex === i} 
                  onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="contact" className="container mx-auto px-4 py-24 text-center scroll-mt-24 relative z-10">
        <div className="max-w-5xl mx-auto p-16 md:p-24 bg-slate-800/40 rounded-[80px] border border-slate-700/50 backdrop-blur-xl relative overflow-hidden group shadow-3xl">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 via-red-500 to-amber-500 animate-hue" />
          <div className="relative inline-block mb-12">
             <div className="w-48 h-48 bg-gradient-to-tr from-amber-500 to-red-600 rounded-full mx-auto flex items-center justify-center text-8xl font-black text-white shadow-3xl group-hover:scale-110 transition-transform duration-700 icon-idle relative z-10">
              إ
            </div>
            <div className="absolute -bottom-4 -right-4 bg-emerald-500 p-5 rounded-full border-[10px] border-slate-900 shadow-2xl group-hover:rotate-[360deg] transition-transform duration-1000 z-20">
              <CheckCircle2 size={40} className="text-white" />
            </div>
          </div>
          <h2 className="text-6xl md:text-7xl font-black mb-8 tracking-tighter text-white">أنا إسلام خليفة</h2>
          <p className="text-3xl text-slate-400 mb-16 leading-relaxed max-w-4xl mx-auto font-medium">
            هدفي إنك متبقاش مجرد شخص بيعرف يستخدم برامج، هدفي إنك تكون <span className="text-amber-500 font-black">مصمم بجد</span> فاهم هو بيعمل إيه وليه.
            <br />
            <span className="text-amber-500 font-black mt-10 block text-4xl md:text-5xl italic tracking-tight animate-pulse">#وخليك_عارف_قدام_مش_متابعني_فايتك_كتير</span>
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <SocialButton onClick={() => handleExternalLink('https://wa.me/201000000000')} icon={<MessageCircle size={32} />} label="واتساب" color="bg-green-600" />
            <SocialButton onClick={() => handleExternalLink('https://linkedin.com/in/islamkhalifa')} icon={<Linkedin size={32} />} label="لينكدإن" color="bg-blue-700" />
            <SocialButton onClick={() => handleExternalLink('https://instagram.com/islamkhalifa')} icon={<Instagram size={32} />} label="انستجرام" color="bg-pink-600" />
            <SocialButton onClick={() => window.location.href = 'mailto:contact@islamkhalifa.com'} icon={<Mail size={32} />} label="إيميل" color="bg-red-600" />
          </div>
        </div>
      </section>

      <footer className="text-center py-24 text-slate-600 text-lg border-t border-slate-800/50 mt-24 relative z-10">
        <p className="font-medium">© {new Date().getFullYear()} إسلام خليفة - دليلك للنجاح في عالم التصميم</p>
      </footer>

      <div className="fixed bottom-12 right-12 z-50 flex flex-col gap-8">
        {showBackToTop && (
          <button onClick={scrollToTop} className="w-20 h-20 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center shadow-3xl hover:bg-amber-400 transition-all active:scale-90 hover:-translate-y-2 animate-bounce">
            <ArrowUp size={40} strokeWidth={4} />
          </button>
        )}
      </div>
    </div>
  );
};

interface SocialButtonProps {
  icon: React.ReactNode;
  label: string;
  color: string;
  onClick: () => void;
}

const SocialButton: React.FC<SocialButtonProps> = ({ icon, label, color, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-6 px-12 py-6 rounded-[35px] text-white font-black text-2xl transition-all hover:scale-110 active:scale-95 shadow-3xl ${color} hover:brightness-110 group relative overflow-hidden`}
  >
    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
    <span className="group-hover:rotate-12 group-hover:scale-125 transition-all relative z-10">
      {icon}
    </span>
    <span className="relative z-10">{label}</span>
  </button>
);

export default App;
