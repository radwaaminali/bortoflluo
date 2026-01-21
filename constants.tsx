
import React from 'react';
import { Step, PortfolioTemplate } from './types';
import { 
  Target, 
  Palette, 
  Star, 
  Lightbulb, 
  Layout, 
  Eye, 
  MessageSquare, 
  RefreshCw,
  Users,
  DollarSign,
  FileText,
  Zap,
  Briefcase,
  Grid,
  UserCheck
} from 'lucide-react';

const AnimatedTargetIcon = ({ size = 24 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className="overflow-visible"
  >
    {/* Target Body with pulsing animation */}
    <g className="animate-target-rings">
      {/* Outer Red Ring */}
      <circle cx="50" cy="50" r="45" fill="#EF4444" stroke="black" strokeWidth="4" />
      {/* Middle White Ring */}
      <circle cx="50" cy="50" r="30" fill="white" stroke="black" strokeWidth="4" />
      {/* Inner Red Circle */}
      <circle cx="50" cy="50" r="15" fill="#EF4444" stroke="black" strokeWidth="4" />
    </g>
    
    {/* Arrow with vibrate animation */}
    <g className="animate-target-arrow">
      {/* Arrow Shaft */}
      <path d="M85 15L55 45" stroke="black" strokeWidth="6" strokeLinecap="round" />
      <path d="M85 15L55 45" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
      
      {/* Arrow Head */}
      <path d="M50 50L62 42L58 58L50 50Z" fill="#38BDF8" stroke="black" strokeWidth="2" />
      
      {/* Arrow Fletching */}
      <path d="M88 12C88 12 92 18 85 25C78 32 72 28 72 28L80 20L88 12Z" fill="#38BDF8" stroke="black" strokeWidth="2" />
    </g>
  </svg>
);

export const STEPS: Step[] = [
  {
    id: 1,
    title: "تحديد التخصص (The Niche)",
    icon: "Target",
    content: [
      "✔️ اختار مجال واحد: (سوشيال ميديا، براندينج، مطبوعات، UI/UX).",
      "❌ بلاش جملة: 'أنا مصمم جرافيك وبس'.",
      "💡 العميل بيدور على متخصص يحل مشكلة معينة مش واحد بيجرب في كله."
    ],
    proTip: "لو محتار، شوف أكتر مجال إنت شاطر فيه وبتحب تعمله من غير ما تزهق، ده اللي هيديك طاقة تكمل.",
    commonMistake: "كتابة 'بتاع كله' في البايو بيخليك تبان هاوي مش محترف."
  },
  {
    id: 2,
    title: "بناء مشاريع 'وهمية' ذكية",
    icon: "Palette",
    content: [
      "✔️ لو معندكش عملاء، اختار براند موجود وطوره (Re-design).",
      "✔️ اعمل براند من خيالك لمجال عليه طلب (مطاعم، عقارات، كافيهات).",
      "✔️ ركز على حل مشكلة مش مجرد 'شكل حلو'."
    ],
    proTip: "ممكن تستخدم مولد الأفكار اللي تحت عشان يديك فكرة مشروع 'صعبة' تطلع فيها عضلاتك في التصميم.",
    commonMistake: "عمل مشاريع تقليدية جداً زي 'تصميم كارت شخصي' بس، ده مش بيبهر العميل."
  },
  {
    id: 3,
    title: "فلترة الأعمال (Selection)",
    icon: "Star",
    content: [
      "✔️ حط أحسن 5 لـ 8 مشاريع عندك بس.",
      "✔️ شيل أي شغل قديم مستواه أقل من مستواك الحالي.",
      "✔️ الجودة بتجيب عملاء، الكمية بتجيب صداع."
    ],
    proTip: "قاعدة الـ 3 ثواني: لو المشروع مبهرهش العميل في أول 3 ثواني، غالباً هيقلب للي بعده.",
    commonMistake: "حط شغل 'المدرسة' أو 'البدايات' عشان تملى البورتفوليو."
  },
  {
    id: 4,
    title: "كتابة دراسة الحالة (Case Study)",
    icon: "Lightbulb",
    content: [
      "✔️ احكي القصة: المشكلة إيه؟ الفكرة جت منين؟ الحل نفذته إزاي؟",
      "✔️ اعرض 'Sketch' أو 'Brainstorming' لشغلك.",
      "✔️ وضح النتيجة النهائية في أرض الواقع (Mockups)."
    ],
    proTip: "العميل بيشتري 'دماغك' مش 'إيدك'. لما تشرح فكرتك، إنت بتثبت إنك فاهم تسويق مش بس ديزاين.",
    commonMistake: "رفع صورة التصميم النهائي بس من غير أي شرح."
  },
  {
    id: 5,
    title: "منصة العرض المناسبة",
    icon: "Layout",
    content: [
      "✔️ Behance هو الأساس لكل المصمين.",
      "✔️ Instagram لعرض 'كواليس' الشغل والـ Shorts.",
      "✔️ LinkedIn للصيد الثقيل والشركات الكبيرة."
    ],
    proTip: "رتب بروفايلك على Behance بحيث يكون أول مشروع هو 'أقوى مشروع' عملته في حياتك.",
    commonMistake: "إرسال ملفات PDF تقيلة جداً في الحجم بتعطل العميل."
  },
  {
    id: 6,
    title: "تجربة العميل (User Experience)",
    icon: "Eye",
    content: [
      "✔️ البورتفوليو لازم يفتح بسرعة وصوره تكون واضحة.",
      "✔️ التنقل بين المشاريع يكون سهل.",
      "✔️ الخطوط تكون مريحة للعين والقراءة."
    ],
    proTip: "جرب تفتح البورتفوليو بتاعك من الموبايل، لو لقيت شكل المشاريع وحش، العميل كمان هيشوفه وحش.",
    commonMistake: "استخدام ألوان فاقعة جداً في خلفية الموقع بتداري على جمال التصميم."
  },
  {
    id: 7,
    title: "سهولة التواصل (Call to Action)",
    icon: "MessageSquare",
    content: [
      "✔️ رقم الواتساب، الإيميل، ولينك لينكدإن لازم يكونوا واضحين.",
      "✔️ حط زرار 'اطلب تصميمك الآن' في نهاية كل مشروع.",
      "✔️ رد بسرعة على الرسايل اللي بتجيلك."
    ],
    proTip: "اعمل 'Template' لردودك عشان تكون احترافية وسريعة أول ما عميل يكلمك.",
    commonMistake: "تجاهل الرسايل أو التأخر في الرد بيضيع عليك فرص ذهبية."
  },
  {
    id: 8,
    title: "التطوير المستمر",
    icon: "RefreshCw",
    content: [
      "✔️ كل 3 شهور راجع شغلك وشوف إيه الجديد اللي ممكن تضيفه.",
      "✔️ اتعلم مهارة جديدة (تحريك، رسم، AI) وضيفها لشغلك.",
      "✔️ البورتفوليو الناجح مبيخلصش."
    ],
    proTip: "تابع مصممين عالميين وشوف بيعرضوا شغلهم إزاي، 'تغذية بصرية' لعرض الشغل مش بس للتصميم نفسه.",
    commonMistake: "الرضا عن المستوى الحالي والتوقف عن تحديث البورتفوليو."
  },
  {
    id: 9,
    title: "بناء العلاقات (Networking)",
    icon: "Users",
    content: [
      "✔️ تفاعل مع المصممين والشركات على LinkedIn.",
      "✔️ انشر دروس تعليمية صغيرة أو نصائح (Building in Public).",
      "✔️ احضر فعاليات وورش عمل في مجالك."
    ],
    proTip: "الكلمة الحلوة والتعليق المفيد بيخلوك ظاهر للعملاء المحتملين والشركات الكبيرة.",
    commonMistake: "الاعتماد على انتظار العميل يكلمك لوحده من غير ما تسوق لنفسك."
  },
  {
    id: 10,
    title: "التسعير والتعامل المهني",
    icon: "DollarSign",
    content: [
      "✔️ اعرف قيمة شغلك ومتبيعش بأسعار رخيصة 'تحرق' السوق.",
      "✔️ استخدم عقد أو اتفاقية مكتوبة لكل مشروع.",
      "✔️ اطلب 'Feedback' من العميل بعد ما تخلص."
    ],
    proTip: "لو العميل فصّاله كتير في البداية، غالباً هيكون تعامله متعب في النهاية. اتعلم تقول 'لأ' بأدب.",
    commonMistake: "البدء في الشغل من غير عربون أو اتفاق واضح على عدد التعديلات."
  }
];

export const TEMPLATES: PortfolioTemplate[] = [
  {
    id: 1,
    name: "هيكل 'راوي القصص' (Storyteller)",
    description: "مثالي للي بيحب يشرح كل تفصيلة في مشروعه ويبين ذكائه.",
    vibe: "احترافي، هادي، ومركز على المحتوى.",
    bestFor: "مصممي UI/UX ومصممي البراندينج.",
    icon: "FileText",
    structure: [
      "صورة غلاف مبهرة للمشروع.",
      "اسم المشروع ودورك فيه (Logo Designer, UX Researcher).",
      "المشكلة (The Problem): ليه العميل احتاجك؟",
      "الحل (The Solution): إزاي فكرت ووصلت للنتيجة؟",
      "كواليس الشغل (The Process): سكتشات ومراحل التفكير.",
      "النتيجة النهائية (The Result): صور واقعية (Mockups).",
      "رأيك الشخصي أو Feedback من العميل."
    ]
  },
  {
    id: 2,
    name: "هيكل 'الصدمة البصرية' (Visual Punch)",
    description: "ركز على الصور الكبيرة والألوان اللي تخطف العين فوراً.",
    vibe: "مودرن، جريء، وسريع.",
    bestFor: "مصممي السوشيال ميديا والإعلانات.",
    icon: "Zap",
    structure: [
      "أقوى صورة في المشروع كغلاف (Hero Image).",
      "عنوان المشروع بكلمة واحدة.",
      "شرح بسيط جداً (سطر واحد).",
      "مجموعة صور متتالية بجودة عالية جداً.",
      "فيديو قصير للمشروع لو أمكن (Reel).",
      "زرار تواصل سريع في النهاية."
    ]
  },
  {
    id: 3,
    name: "هيكل 'الشبكة البسيطة' (Minimal Grid)",
    description: "للمصمم اللي عايز العميل يشوف 'إنتاجيته' وتنوع شغله بسرعة.",
    vibe: "نظيف، مرتب، وعملي.",
    bestFor: "مصممي الجرافيك والرسامين (Illustrators).",
    icon: "Grid",
    structure: [
      "شبكة صور مربعة متساوية الأحجام.",
      "تأثير Hover يظهر اسم المشروع عند الوقوف عليه.",
      "صفحة داخلية بسيطة لكل مشروع.",
      "تركيز 90% على الصور و 10% على النص.",
      "معلومات تواصل في الـ Footer فقط."
    ]
  },
  {
    id: 4,
    name: "هيكل 'البراند الشخصي' (The Persona)",
    description: "لو إنت 'Creative Director' أو عايز تبيع شخصيتك مع شغلك.",
    vibe: "إنساني، دافئ، ومميز.",
    bestFor: "المصممين الـ Freelancers اللي بيبنوا Personal Brand.",
    icon: "UserCheck",
    structure: [
      "فيديو مقدمة منك أو صورة بورتيريه احترافية.",
      "فلسفتك في التصميم (Design Manifesto).",
      "أهم 3 مشاريع غيرت مسيرتك.",
      "توصيات (Testimonials) من عملاء حقيقيين.",
      "لينكات لدروس أو مقالات كتبتها.",
      "دعوة واضحة للقهوة أو الكلام (Virtual Coffee)."
    ]
  },
  {
    id: 5,
    name: "هيكل 'صائد الشركات' (Corporate Pro)",
    description: "منظم جداً وبيحسس اللي بيقرأه إنه بيكلم وكالة مش فرد.",
    vibe: "رسمي، منظم، وموثوق.",
    bestFor: "الوكالات الإبداعية والمصممين الكبار.",
    icon: "Briefcase",
    structure: [
      "عنوان واضح (Client Name + Year).",
      "فريق العمل والمهمات الموكلة.",
      "الأهداف الاستراتيجية للمشروع.",
      "تطبيق الهوية البصرية على كل الوسائل.",
      "تحليل النتائج (إزاي التصميم زود مبيعات العميل).",
      "طريقة التواصل الرسمية."
    ]
  }
];

export const getIcon = (name: string, size?: number) => {
  switch (name) {
    case "Target": return <AnimatedTargetIcon size={size || 32} />;
    case "Palette": return <Palette className="w-6 h-6" size={size} />;
    case "Star": return <Star className="w-6 h-6" size={size} />;
    case "Lightbulb": return <Lightbulb className="w-6 h-6" size={size} />;
    case "Layout": return <Layout className="w-6 h-6" size={size} />;
    case "Eye": return <Eye className="w-6 h-6" size={size} />;
    case "MessageSquare": return <MessageSquare className="w-6 h-6" size={size} />;
    case "RefreshCw": return <RefreshCw className="w-6 h-6" size={size} />;
    case "Users": return <Users className="w-6 h-6" size={size} />;
    case "DollarSign": return <DollarSign className="w-6 h-6" size={size} />;
    case "FileText": return <FileText className="w-6 h-6" size={size} />;
    case "Zap": return <Zap className="w-6 h-6" size={size} />;
    case "Briefcase": return <Briefcase className="w-6 h-6" size={size} />;
    case "Grid": return <Grid className="w-6 h-6" size={size} />;
    case "UserCheck": return <UserCheck className="w-6 h-6" size={size} />;
    default: return <AnimatedTargetIcon size={size || 32} />;
  }
};
