import React from 'react';
import { motion } from 'motion/react';
import { BotanicalDivider } from './BotanicalOrnament';

export const RestaurantScene: React.FC = () => {
  return (
    <section
      id="restaurant"
      className="bg-[#24211F] py-20 text-[#F5F0E6] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold text-[#C69A63]">
              المطعم والأجواء
            </p>

            <h2 className="section-title mt-3 font-display font-bold text-[#F5F0E6]">
              مكان بتجمع فيه الناس، وبتضل فيه الذكريات.
            </h2>

            <p className="mt-6 text-base leading-[1.9] text-[#F5F0E6]/88 sm:text-lg">
              واجهة معمارية دافئة وإضاءة مسائية هادئة تقودك إلى صالة رحبة مهيأة لجمعات العائلة والأصدقاء حول موائد المشاوي الساخنة والولائم الشرقية.
            </p>

            <BotanicalDivider className="mt-8 justify-start text-[#C69A63]" />

            <div className="mt-7 space-y-2 text-sm text-[#D8D0C4]">
              <p>عمّان — أبو نصير، بالقرب من مدينة الجبيهة الترويحية</p>
              <p>جلسات عائلية · استقبال وطلبات سفري · تواصي</p>
            </div>
          </motion.div>

          {/* Architectural & Interior Stack (High-Res Only) */}
          <div className="grid grid-cols-12 gap-4 sm:gap-5 lg:col-span-7">
            <motion.div
              initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.4 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 sm:col-span-7 overflow-hidden rounded-2xl border border-[#F5F0E6]/10 bg-[#171615]"
            >
              <img
                src="/assets/official/11.jpg"
                alt="الواجهة الخارجية لمطعم زهور الشفاء مع الإضاءة الذهبية المسائية"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full min-h-[320px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </motion.div>

            <div className="col-span-12 sm:col-span-5 flex flex-col gap-4 sm:gap-5">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 overflow-hidden rounded-2xl border border-[#F5F0E6]/10 bg-[#171615]"
              >
                <img
                  src="/assets/official/009.jpg"
                  alt="المدخل المعماري لمطعم زهور الشفاء وشعار المطعم ليلاً"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[180px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 overflow-hidden rounded-2xl border border-[#F5F0E6]/10 bg-[#171615]"
              >
                <img
                  src="/assets/official/Zohoor-Al-Shafa-Stuffed-lamb-scaled.jpg"
                  alt="صالة الضيافة الداخلية في مطعم زهور الشفاء مع تقديم الولائم"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[170px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
