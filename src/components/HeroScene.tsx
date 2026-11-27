import React, { useRef } from 'react';
import { MapPin, UtensilsCrossed } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { RESTAURANT_INFO } from '../data/restaurantMedia';

export const HeroScene: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#171615] pt-24 pb-20"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <picture>
          <source
            media="(max-width: 639px)"
            srcSet="/assets/official/MG_6662-scaled.jpg"
          />
          <img
            src="/assets/official/ZEY00229-1-scaled-3.jpg"
            alt="مشاوي مطعم زهور الشفاء فوق جمر الفحم المتوهج"
            className="h-full w-full object-cover object-center animate-ken-burns"
            referrerPolicy="no-referrer"
            fetchPriority="high"
          />
        </picture>

        <div className="absolute inset-0 bg-gradient-to-l from-[#171615]/95 via-[#171615]/70 to-[#171615]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171615] via-transparent to-[#171615]/55" />

        <motion.div
          animate={{ opacity: [0.16, 0.28, 0.16] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-96 rounded-full bg-[#C69A63]/20 blur-3xl"
        />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 text-sm font-medium leading-normal text-[#C69A63]"
          >
            أبو نصير — عمّان، الأردن
          </motion.p>

          <h1 className="hero-title font-display font-extrabold text-[#F5F0E6]">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              زهور الشفاء
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="hero-subtitle mt-2 block font-semibold text-[#C69A63]"
            >
              {RESTAURANT_INFO.taglineAr}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#F5F0E6]/90 sm:text-lg"
          >
            من المشاوي على الفحم، للمذاق اللي بتحبه وبتتذكره.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#menu"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-[#C69A63] px-6 text-sm font-semibold leading-none text-[#171615] whitespace-nowrap transition-all duration-200 hover:bg-[#D7B485] active:scale-[0.98] sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F0E6]"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>اكتشف المنيو</span>
            </a>

            <a
              href="#location"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg border border-[#F5F0E6]/35 bg-[#171615]/60 px-6 text-sm font-medium leading-none text-[#F5F0E6] whitespace-nowrap backdrop-blur-sm transition-all duration-200 hover:border-[#C69A63] hover:text-[#C69A63] active:scale-[0.98] sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A63]"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>موقع المطعم</span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      <a
        href="#about"
        aria-label="التمرير لأسفل"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-[#D8D0C4]/80 transition-colors hover:text-[#C69A63]"
      >
        <span className="h-7 w-[1px] overflow-hidden bg-[#F5F0E6]/20 relative block">
          <motion.span
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#C69A63]"
          />
        </span>
      </a>
    </section>
  );
};
