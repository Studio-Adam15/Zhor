import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BotanicalDivider, LeafCornerMark } from './BotanicalOrnament';

export const IntroScene: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftPhotoY = useTransform(scrollYProgress, [0, 1], ['16px', '-16px']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F0E6] py-20 text-[#171615] sm:py-28"
    >
      <LeafCornerMark className="absolute -bottom-8 -right-8 h-56 w-56 text-[#C69A63]/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold text-[#762B35]">
              نبذة عن المطعم · فرع أبو نصير
            </p>

            <h2 className="section-title mt-3 font-display font-bold text-[#171615]">
              كل تفصيلة بتكمل النكهة.
            </h2>

            <p className="mt-6 text-base leading-[1.9] text-[#171615]/80 sm:text-lg">
              في مطعم زهور الشفاء نعتني بأدق تفاصيل الضيافة، بدءاً من اللحوم البلدية الطازجة وتتبيلها المتوازن، وصولاً إلى الشواء على الفحم والتقديم الساخن على مائدتك.
            </p>

            <p className="mt-4 text-base leading-[1.9] text-[#171615]/75">
              تجربة متكاملة تجمع بين المشاوي المشكلة، القلايات، الأطباق الشرقية، والمقبلات اليومية في فرع أبو نصير.
            </p>

            <BotanicalDivider className="mt-8 justify-start text-[#762B35]" />

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#171615]/12 pt-6 sm:grid-cols-2">
              <div>
                <p className="font-display text-base font-bold leading-snug text-[#171615]">
                  لحوم بلدية طازجة
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#635D55]">
                  اختيار يومي لأجود القطع
                </p>
              </div>
              <div>
                <p className="font-display text-base font-bold leading-snug text-[#171615]">
                  صالة وسفري وتواصي
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#635D55]">
                  جاهزون لجمعاتكم ومناسباتكم
                </p>
              </div>
            </div>
          </motion.div>

          {/* Asymmetric Editorial Photo Composition */}
          <div className="grid grid-cols-12 items-stretch gap-4 sm:gap-6 lg:col-span-7">
            <motion.div
              style={{ y: leftPhotoY }}
              initial={{ clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.4 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-7 overflow-hidden rounded-xl bg-[#24211F] will-change-transform"
            >
              <img
                src="/assets/official/MG_6426-scaled-4.jpg"
                alt="عرايس محضرة طازجاً مع عصرة ليمون ومخللات في مطعم زهور الشفاء"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full min-h-[300px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </motion.div>

            <div className="col-span-5 flex flex-col gap-4 sm:gap-6">
              <motion.div
                initial={{ clipPath: 'inset(0% 0% 12% 0%)', opacity: 0.4 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 overflow-hidden rounded-xl bg-[#24211F]"
              >
                <img
                  src="/assets/official/04.jpg"
                  alt="تقديم القلاية في الطاسة النحاسية مع سلطة الجرجير الطازجة واللبن"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[200px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </motion.div>

              <div className="rounded-xl border border-[#171615]/10 bg-[#D8D0C4]/45 p-4 sm:p-5">
                <p className="font-display text-sm font-semibold leading-snug text-[#762B35]">
                  عناية في التقديم
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#171615]/80 sm:text-sm">
                  توازن بين حرارة المشاوي ونضارة الإضافات الجانبية على كل مائدة.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
