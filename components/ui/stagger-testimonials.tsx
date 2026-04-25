'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';

const SQRT_5000 = Math.sqrt(5000);

interface TestimonialData {
  tempId: number;
  testimonial: string;
  by: string;
  role: string;
  imgSrc: string;
}

const testimonialsData: Record<string, TestimonialData[]> = {
  en: [
    {
      tempId: 0,
      testimonial:
        "Donald completely transformed our brand identity. The new visual system increased our client engagement by 40% within the first quarter.",
      by: 'Sarah Al-Rashid',
      role: 'Marketing Director, Tactix Marketing',
      imgSrc: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 1,
      testimonial:
        "Working with Donald was a game-changer. His UI/UX redesign of our fintech platform reduced user drop-off by 60%.",
      by: 'Omar Hassan',
      role: 'CTO, FinFlow Dubai',
      imgSrc: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 2,
      testimonial:
        "The resin art pieces Donald created for our luxury hotel lobby are absolutely stunning. Guests constantly ask about them.",
      by: 'Elena Volkov',
      role: 'Interior Designer, Moscow',
      imgSrc: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 3,
      testimonial:
        "Donald's automation workflows saved our team 20+ hours per week. His understanding of both design and AI is rare.",
      by: 'James Chen',
      role: 'Operations Lead, InnovateCo',
      imgSrc: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 4,
      testimonial:
        "We hired Donald for a government campaign and the results exceeded all expectations. Professional, creative, and always on time.",
      by: 'Fatima Al-Zahra',
      role: 'Project Manager, Abu Dhabi Govt',
      imgSrc: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 5,
      testimonial:
        "The brand identity Donald crafted for our startup helped us secure Series A funding. Investors loved the visual story.",
      by: 'Marcus Johnson',
      role: 'Founder, TechStart Africa',
      imgSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
  ],
  fr: [
    {
      tempId: 0,
      testimonial:
        "Donald a complètement transformé notre identité de marque. Le nouveau système visuel a augmenté notre engagement client de 40% dès le premier trimestre.",
      by: 'Sarah Al-Rashid',
      role: 'Directrice Marketing, Tactix Marketing',
      imgSrc: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 1,
      testimonial:
        "Travailler avec Donald a tout changé. Sa refonte UI/UX de notre plateforme fintech a réduit l'abandon utilisateur de 60%.",
      by: 'Omar Hassan',
      role: 'CTO, FinFlow Dubaï',
      imgSrc: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 2,
      testimonial:
        "Les œuvres en résine que Donald a créées pour le lobby de notre hôtel de luxe sont absolument magnifiques. Les clients ne cessent de nous en parler.",
      by: 'Elena Volkov',
      role: 'Designer d\'intérieur, Moscou',
      imgSrc: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 3,
      testimonial:
        "Les workflows d'automatisation de Donald ont fait gagner 20+ heures par semaine à notre équipe. Sa compréhension du design et de l'IA est rare.",
      by: 'James Chen',
      role: 'Responsable Opérations, InnovateCo',
      imgSrc: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 4,
      testimonial:
        "Nous avons embauché Donald pour une campagne gouvernementale et les résultats ont dépassé toutes les attentes. Professionnel, créatif et toujours ponctuel.",
      by: 'Fatima Al-Zahra',
      role: 'Cheffe de Projet, Gouvernement Abu Dhabi',
      imgSrc: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 5,
      testimonial:
        "L'identité visuelle que Donald a conçue pour notre startup nous a aidés à lever des fonds Série A. Les investisseurs ont adoré l'histoire visuelle.",
      by: 'Marcus Johnson',
      role: 'Fondateur, TechStart Africa',
      imgSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
  ],
  ru: [
    {
      tempId: 0,
      testimonial:
        "Дональд полностью преобразил нашу айдентику. Новая визуальная система увеличила вовлеченность клиентов на 40% уже в первом квартале.",
      by: 'Сара Аль-Рашид',
      role: 'Директор по маркетингу, Tactix Marketing',
      imgSrc: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 1,
      testimonial:
        "Работа с Дональдом изменила всё. Его редизайн UI/UX для нашей фintech-платформы сократил отказ пользователей на 60%.",
      by: 'Омар Хасан',
      role: 'CTO, FinFlow Дубай',
      imgSrc: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 2,
      testimonial:
        "Резиновые арт-объекты, которые Дональд создал для лобби нашего отеля, просто потрясающие. Гости постоянно спрашивают о них.",
      by: 'Елена Волкова',
      role: 'Дизайнер интерьера, Москва',
      imgSrc: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 3,
      testimonial:
        "Рабочие процессы автоматизации Дональда сэкономили нашей команде 20+ часов в неделю. Его понимание дизайна и ИИ редкость.",
      by: 'Джеймс Чен',
      role: 'Руководитель операций, InnovateCo',
      imgSrc: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 4,
      testimonial:
        "Мы наняли Дональда для правительственной кампании, и результаты превзошли все ожидания. Профессионал, креатив и всегда в срок.",
      by: 'Фатима Аз-Захра',
      role: 'Руководитель проекта, Правительство Абу-Даби',
      imgSrc: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 5,
      testimonial:
        "Айдентика, которую Дональд разработал для нашего стартапа, помогла нам привлечь инвестиции Series A. Инвесторам очень понравилась визуальная история.",
      by: 'Маркус Джонсон',
      role: 'Основатель, TechStart Africa',
      imgSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
  ],
  ar: [
    {
      tempId: 0,
      testimonial:
        "قام دونالد بتحويل هوية علامتنا التجارية بالكامل. النظام البصري الجديد زاد تفاعل العملاء بنسبة 40% في الربع الأول.",
      by: 'سارة الرشيد',
      role: 'مديرة التسويق، تاكتكس للتسويق',
      imgSrc: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 1,
      testimonial:
        "كان العمل مع دونالد نقطة تحول. أعاد تصميم واجهة المستخدم لتطبيقنا المالي، مما قلل من معدل التخلي بنسبة 60%.",
      by: 'عمر حسن',
      role: 'CTO، فين فلو دبي',
      imgSrc: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 2,
      testimonial:
        "القطع الفنية من الراتنج التي أنشأها دونالد لردهة فندقنا الفاخر مذهلة للغاية. لا يتوقف الضيوف عن السؤال عنها.",
      by: 'إلينا فولكوف',
      role: 'مصممة داخلية، موسكو',
      imgSrc: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 3,
      testimonial:
        "أدت سير عمل الأتمتة الخاصة بدونالد إلى توفير أكثر من 20 ساعة أسبوعيًا لفريقنا. فهمه للتصميم والذكاء الاصطناعي نادر.",
      by: 'جيمس تشن',
      role: 'قائد العمليات، إنوفايتكو',
      imgSrc: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 4,
      testimonial:
        "وظفنا دونالد لحملة حكومية وكانت النتائج تفوق كل التوقعات. محترف ومبدع ودقيق في المواعيد دائمًا.",
      by: 'فاطمة الزهراء',
      role: 'مديرة المشروع، حكومة أبوظبي',
      imgSrc: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=150&h=150&fit=crop&crop=face',
    },
    {
      tempId: 5,
      testimonial:
        "ساعدتنا هوية العلامة التجارية التي صممها دونالد لشركتنا الناشئة في جمع تمويل السلسلة أ. أحب المستثمرون القصة البصرية.",
      by: 'ماركوس جونسون',
      role: 'المؤسس، تيك ستارت أفريقيا',
      imgSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
  ],
};

interface TestimonialCardProps {
  position: number;
  testimonial: TestimonialData;
  handleMove: (steps: number) => void;
  cardSize: number;
  isRTL: boolean;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position,
  testimonial,
  handleMove,
  cardSize,
  isRTL,
}) => {
  const isCenter = position === 0;

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        'absolute left-1/2 top-1/2 cursor-pointer border p-8 transition-all duration-500 ease-in-out',
        isCenter
          ? 'z-10 border-blue-200/40 bg-[#0a0a1a]/95 backdrop-blur-md'
          : 'z-0 border-white/10 bg-[#070612]/80 backdrop-blur-sm hover:border-white/20'
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / (isRTL ? -1.5 : 1.5)) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? (isRTL ? -2.5 : 2.5) : (isRTL ? 2.5 : -2.5)}deg)
        `,
        boxShadow: isCenter
          ? '0px 8px 0px 4px rgba(191,219,254,0.15)'
          : '0px 0px 0px 0px transparent',
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-blue-200/30"
        style={{
          right: -2,
          top: 48,
          width: SQRT_5000,
          height: 2,
        }}
      />
      <div className="flex items-start gap-3 mb-4">
        <img
          src={testimonial.imgSrc}
          alt={testimonial.by.split(',')[0]}
          className="h-14 w-12 object-cover object-top rounded-sm"
          style={{
            boxShadow: '3px 3px 0px rgba(7,6,18,0.8)',
          }}
        />
        <Quote className="h-5 w-5 text-blue-200/60 shrink-0 mt-1" />
      </div>
      <h3
        className={cn(
          'text-base sm:text-lg font-medium leading-relaxed',
          isCenter ? 'text-white' : 'text-white/80'
        )}
      >
        "{testimonial.testimonial}"
      </h3>
      <div className="absolute bottom-8 left-8 right-8">
        <p
          className={cn(
            'text-sm font-medium',
            isCenter ? 'text-blue-200' : 'text-blue-200/70'
          )}
        >
          {testimonial.by}
        </p>
        <p
          className={cn(
            'text-xs italic',
            isCenter ? 'text-white/60' : 'text-white/40'
          )}
        >
          {testimonial.role}
        </p>
      </div>
    </div>
  );
};

export const StaggerTestimonials: React.FC = () => {
  const { lang, isRTL } = useLanguage();
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState<TestimonialData[]>(
    testimonialsData[lang] || testimonialsData.en
  );

  // Reset testimonials when language changes
  useEffect(() => {
    setTestimonialsList(testimonialsData[lang] || testimonialsData.en);
  }, [lang]);

  const handleMove = (steps: number) => {
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia('(min-width: 640px)');
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: 600, backgroundColor: '#070612' }}
    >
      {testimonialsList.map((testimonial, index) => {
        const position =
          testimonialsList.length % 2
            ? index - (testimonialsList.length + 1) / 2
            : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
            isRTL={isRTL}
          />
        );
      })}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          onClick={() => handleMove(-1)}
          className={cn(
            'flex h-14 w-14 items-center justify-center text-2xl transition-colors',
            'bg-[#0a0a1a] border border-white/10 text-white/60',
            'hover:bg-blue-200/10 hover:text-blue-200 hover:border-blue-200/30'
          )}
          aria-label="Previous testimonial"
        >
          {isRTL ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>
        <button
          onClick={() => handleMove(1)}
          className={cn(
            'flex h-14 w-14 items-center justify-center text-2xl transition-colors',
            'bg-[#0a0a1a] border border-white/10 text-white/60',
            'hover:bg-blue-200/10 hover:text-blue-200 hover:border-blue-200/30'
          )}
          aria-label="Next testimonial"
        >
          {isRTL ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
};
