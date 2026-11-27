import React from 'react';
import { ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data/restaurantMedia';
import { LeafCornerMark } from './BotanicalOrnament';

export const LocationFooter: React.FC = () => {
  return (
    <footer
      id="location"
      className="relative overflow-hidden bg-[#171615] pt-20 pb-12 text-[#F5F0E6] sm:pt-28"
    >
      <LeafCornerMark className="absolute top-6 left-6 h-60 w-60 text-[#C69A63]/10" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 rounded-2xl border border-[#F5F0E6]/10 bg-[#24211F]/70 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* CTA & Contact Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold text-[#C69A63]">
                الموقع والتواصل · فرع أبو نصير
              </p>

              <h2 className="section-title mt-3 font-display font-bold text-[#F5F0E6]">
                زهور الشفاء — بنستناك.
              </h2>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F5F0E6]/88 sm:text-lg">
                اكتشف موقعنا وخلي زيارتك القادمة على زهور الشفاء.
              </p>

              <div className="mt-6 space-y-4 border-t border-[#F5F0E6]/10 pt-6 text-sm text-[#D8D0C4]">
                <div className="flex items-start gap-2.5 text-[#F5F0E6]">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C69A63]" aria-hidden="true" />
                  <p className="leading-relaxed">{RESTAURANT_INFO.addressDetailAr}</p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#F5F0E6]/8 bg-[#171615]/50 px-4 py-3">
                    <p className="text-xs text-[#B9B2A8]">الهاتف الموحد</p>
                    <a
                      href={`tel:${RESTAURANT_INFO.phones.unified}`}
                      dir="ltr"
                      className="mt-1 inline-block text-base font-semibold tabular-nums text-[#F5F0E6] hover:text-[#C69A63]"
                    >
                      {RESTAURANT_INFO.phones.unified}
                    </a>
                  </div>

                  <div className="rounded-lg border border-[#F5F0E6]/8 bg-[#171615]/50 px-4 py-3">
                    <p className="text-xs text-[#B9B2A8]">هاتف فرع أبو نصير</p>
                    <a
                      href={`tel:${RESTAURANT_INFO.phones.branch}`}
                      dir="ltr"
                      className="mt-1 inline-block text-base font-semibold tabular-nums text-[#F5F0E6] hover:text-[#C69A63]"
                    >
                      {RESTAURANT_INFO.phones.branch}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Uniform Height Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#C69A63] px-4 text-sm font-semibold leading-none text-[#171615] whitespace-nowrap transition-all duration-200 hover:bg-[#D7B485] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#F5F0E6]"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>احصل على الاتجاهات</span>
              </a>

              <a
                href={`tel:${RESTAURANT_INFO.phones.unified}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#762B35] px-4 text-sm font-semibold leading-none text-[#F5F0E6] whitespace-nowrap transition-all duration-200 hover:bg-[#8C3440] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#C69A63]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>اتصل بنا</span>
              </a>

              <a
                href={RESTAURANT_INFO.phones.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#F5F0E6]/25 bg-[#171615] px-4 text-sm font-medium leading-none text-[#F5F0E6] whitespace-nowrap transition-all duration-200 hover:border-[#C69A63] hover:text-[#C69A63] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#C69A63]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>واتساب</span>
              </a>
            </div>
          </motion.div>

          {/* Verified Google Maps Location Card */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="relative h-64 w-full overflow-hidden rounded-xl border border-[#F5F0E6]/10 bg-[#171615] sm:h-72 lg:flex-1">
              <iframe
                title="موقع مطعم زهور الشفاء — أبو نصير على خرائط جوجل"
                src={`https://maps.google.com/maps?q=${RESTAURANT_INFO.coordinates.lat},${RESTAURANT_INFO.coordinates.lng}&z=16&output=embed&hl=ar`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[20%] contrast-[1.04]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 text-xs text-[#D8D0C4] sm:grid-cols-2">
              {RESTAURANT_INFO.mapsLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 rounded-lg border border-[#F5F0E6]/10 bg-[#171615]/60 px-3.5 py-2.5 text-[#C69A63] transition-colors hover:border-[#C69A63]/40"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Aligned Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-[#F5F0E6]/10 pt-8 text-xs text-[#B9B2A8] lg:flex-row">
          <div className="flex items-center gap-3 shrink-0">
            <img
              src={RESTAURANT_INFO.officialLogo}
              alt="شعار مطعم زهور الشفاء"
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="whitespace-nowrap">مطعم زهور الشفاء — أبو نصير، عمّان</span>
          </div>

          <nav aria-label="روابط سريعة" className="flex flex-wrap items-center justify-center gap-6">
            <a href="#hero" className="whitespace-nowrap hover:text-[#F5F0E6] transition-colors">
              الرئيسية
            </a>
            <a href="#about" className="whitespace-nowrap hover:text-[#F5F0E6] transition-colors">
              عن المطعم
            </a>
            <a href="#grill" className="whitespace-nowrap hover:text-[#F5F0E6] transition-colors">
              على الفحم
            </a>
            <a href="#menu" className="whitespace-nowrap hover:text-[#F5F0E6] transition-colors">
              المنيو
            </a>
            <a href="#gallery" className="whitespace-nowrap hover:text-[#F5F0E6] transition-colors">
              معرض الصور
            </a>
          </nav>

          <p className="whitespace-nowrap">© {new Date().getFullYear()} مطعم زهور الشفاء — أبو نصير</p>
        </div>
      </div>
    </footer>
  );
};
