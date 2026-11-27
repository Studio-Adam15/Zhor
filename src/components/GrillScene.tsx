import React, { useEffect, useRef, useState } from 'react';
import { Flame, Play, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { VERIFIED_VIDEOS, VerifiedVideo } from '../data/restaurantMedia';
import { BotanicalDivider } from './BotanicalOrnament';

export const GrillScene: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<VerifiedVideo | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.01, 1.06]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['-4%', '6%']);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    if (activeVideo) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  return (
    <section
      id="grill"
      className="relative overflow-hidden bg-[#171615] py-20 text-[#F5F0E6] sm:py-28"
    >
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#F5F0E6]/10 bg-[#24211F]">
          <div className="relative min-h-[500px] sm:min-h-[580px] lg:min-h-[640px]">
            <motion.div
              style={{ scale: imgScale, y: imgY }}
              className="absolute inset-0 will-change-transform"
              aria-hidden="true"
            >
              <img
                src="/assets/official/Zohoor-Al-Shafa-Pan-scaled.jpg"
                alt="شيف مطعم زهور الشفاء يحضر القلايات والمشاوي على اللهب المباشر"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-l from-[#171615]/95 via-[#171615]/68 to-[#171615]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171615]/92 via-transparent to-[#171615]/35" />

            <motion.div
              animate={{ opacity: [0.15, 0.3, 0.15] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-96 rounded-full bg-[#C69A63]/20 blur-3xl"
            />

            <div className="relative z-10 flex min-h-[500px] flex-col justify-between p-6 sm:min-h-[580px] sm:p-10 lg:min-h-[640px] lg:p-14">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold leading-none text-[#C69A63]">
                  <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>تجربة الشواء على الفحم</span>
                </div>

                <motion.h2
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="section-title mt-4 font-display font-bold text-[#F5F0E6]"
                >
                  على الفحم… بتبدأ الحكاية.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 text-base leading-[1.85] text-[#F5F0E6]/88 sm:text-lg"
                >
                  بين حرارة الجمر ولهب المطبخ المفتوح، تُشوى أسياخ الكباب والشقف والشيش طاووق والريش لتصل طاولتك طازجة بنكهتها الدخانية الأصيلة.
                </motion.p>

                <BotanicalDivider className="mt-7 justify-start text-[#C69A63]" />
              </div>

              {/* Symmetrical Verified Real Video Buttons */}
              <div className="mt-10 border-t border-[#F5F0E6]/15 pt-6">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-xs font-semibold leading-normal text-[#C69A63]">
                      لقطات فيديو حقيقية من مطعم زهور الشفاء
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#D8D0C4]">
                      شاهد تقديم المشاوي والأجواء الفعلية داخل المطعم
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {VERIFIED_VIDEOS.map((video) => (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="group inline-flex h-12 items-center gap-3 rounded-lg border border-[#F5F0E6]/25 bg-[#171615]/85 px-4 text-sm font-medium leading-none text-[#F5F0E6] backdrop-blur-sm transition-all duration-200 hover:border-[#C69A63] hover:text-[#C69A63] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#C69A63]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#762B35] text-[#F5F0E6] transition-colors group-hover:bg-[#C69A63] group-hover:text-[#171615]">
                          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        </span>
                        <span className="truncate">{video.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[#F5F0E6]/15 bg-[#171615]"
            >
              <div className="flex items-center justify-between border-b border-[#F5F0E6]/10 px-5 py-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F0E6]">
                    {activeVideo.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#B9B2A8]">{activeVideo.sourceLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="إغلاق مشغل الفيديو"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5F0E6]/15 text-[#F5F0E6] hover:border-[#C69A63]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex items-center justify-between px-5 py-3 text-xs text-[#B9B2A8]">
                <span>مصدر الفيديو العام</span>
                <a
                  href={activeVideo.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C69A63] hover:underline"
                >
                  <span>مشاهدة على YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
