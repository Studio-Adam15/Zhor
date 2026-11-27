import React, { useEffect, useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { RESTAURANT_INFO } from '../data/restaurantMedia';

const NAV_LINKS = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'عن المطعم', href: '#about' },
  { label: 'على الفحم', href: '#grill' },
  { label: 'المنيو', href: '#menu' },
  { label: 'معرض الصور', href: '#gallery' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#171615]/90 backdrop-blur-md border-b border-[#F5F0E6]/10 shadow-lg shadow-black/20'
            : 'bg-gradient-to-b from-[#171615]/85 via-[#171615]/35 to-transparent'
        }`}
      >
        <motion.div
          style={{ scaleX, transformOrigin: 'right' }}
          className="h-[2px] w-full bg-[#C69A63]"
          aria-hidden="true"
        />

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:gap-8 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#hero"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 rounded-sm leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69A63]"
            aria-label="مطعم زهور الشفاء — العودة للأعلى"
          >
            <img
              src={RESTAURANT_INFO.officialLogo}
              alt="شعار مطعم زهور الشفاء"
              className="h-9 w-auto object-contain sm:h-10"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-base font-bold leading-none text-[#F5F0E6] sm:text-lg">
              زهور الشفاء
            </span>
          </a>

          {/* Zone 2: Navigation links */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#F5F0E6]/90"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative inline-flex items-center py-2 leading-none whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#C69A63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69A63] after:absolute after:bottom-0 after:right-0 after:h-px after:w-0 after:bg-[#C69A63] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#location"
              className="hidden sm:inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#C69A63] px-4 text-sm font-semibold leading-none text-[#171615] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#D7B485] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F0E6]"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>موقع المطعم</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="فتح قائمة التنقل"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5F0E6]/20 bg-[#24211F]/70 text-[#F5F0E6] transition-colors hover:border-[#C69A63]/60 md:hidden focus-visible:outline-2 focus-visible:outline-[#C69A63]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* RTL Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="fixed top-0 right-0 bottom-0 flex w-72 max-w-[84vw] flex-col justify-between border-l border-[#F5F0E6]/10 bg-[#171615] p-6"
              aria-label="القائمة الجانبية"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#F5F0E6]/10 pb-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={RESTAURANT_INFO.officialLogo}
                      alt="شعار مطعم زهور الشفاء"
                      className="h-9 w-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-display text-base font-bold leading-none text-[#F5F0E6]">
                      زهور الشفاء
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="إغلاق القائمة"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5F0E6]/15 text-[#F5F0E6] hover:border-[#C69A63]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04, duration: 0.25 }}
                      onClick={() => setMobileOpen(false)}
                      className="flex h-11 items-center rounded-lg px-3 text-base font-medium text-[#F5F0E6]/90 transition-colors hover:bg-[#24211F] hover:text-[#C69A63]"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#F5F0E6]/10 pt-5">
                <p className="text-xs text-[#B9B2A8]">{RESTAURANT_INFO.districtAr}</p>
                <a
                  href="#location"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#C69A63] px-4 text-sm font-semibold text-[#171615] hover:bg-[#D7B485]"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>موقع المطعم والاتجاهات</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
