import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ABU_NSAIR_TAKEAWAY_OFFER,
  MENU_CATEGORIES,
  MenuCategory,
} from '../data/menuData';

type ServiceMode = 'dineIn' | 'takeaway';

export const MenuScene: React.FC = () => {
  const [serviceMode, setServiceMode] = useState<ServiceMode>('dineIn');
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<MenuCategory['id']>('grills');

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ?? MENU_CATEGORIES[0];
  const activeItems =
    serviceMode === 'dineIn' ? activeCategory.dineInItems : activeCategory.takeawayItems;

  return (
    <section
      id="menu"
      className="bg-[#24211F] py-20 text-[#F5F0E6] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Menu Header & Service Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5F0E6]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#C69A63]">
              قائمة الطعام والأسعار · بالدينار الأردني
            </p>
            <h2 className="section-title mt-3 font-display font-bold text-[#F5F0E6]">
              منيو مطعم زهور الشفاء
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D8D0C4]">
              أسعار معتمدة لطلبات الصالة والسفري عبر القوائم الرسمية للمطعم وعروض فرع أبو نصير.
            </p>
          </div>

          <div
            role="group"
            aria-label="اختيار نوع القائمة"
            className="inline-flex w-full sm:w-auto rounded-xl border border-[#F5F0E6]/12 bg-[#171615] p-1.5"
          >
            <button
              type="button"
              onClick={() => setServiceMode('dineIn')}
              className={`flex-1 sm:flex-initial inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium leading-none whitespace-nowrap transition-all duration-200 ${
                serviceMode === 'dineIn'
                  ? 'bg-[#C69A63] text-[#171615] font-semibold'
                  : 'text-[#D8D0C4] hover:text-[#F5F0E6]'
              }`}
            >
              قائمة الصالة
            </button>
            <button
              type="button"
              onClick={() => setServiceMode('takeaway')}
              className={`flex-1 sm:flex-initial inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium leading-none whitespace-nowrap transition-all duration-200 ${
                serviceMode === 'takeaway'
                  ? 'bg-[#C69A63] text-[#171615] font-semibold'
                  : 'text-[#D8D0C4] hover:text-[#F5F0E6]'
              }`}
            >
              قائمة السفري
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="أقسام قائمة الطعام"
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === selectedCategoryId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategoryId(category.id)}
                className={`inline-flex h-11 shrink-0 items-center justify-center rounded-lg border px-4 text-sm font-medium leading-none whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'border-[#C69A63] bg-[#C69A63]/15 text-[#C69A63] font-semibold'
                    : 'border-[#F5F0E6]/10 bg-[#171615]/60 text-[#D8D0C4] hover:border-[#F5F0E6]/30 hover:text-[#F5F0E6]'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Layout */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${serviceMode}-${activeCategory.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[#F5F0E6]/10 bg-[#171615] p-5 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F0E6]/10 pb-5">
                  <div>
                    <h3 className="font-display text-xl font-bold leading-snug text-[#F5F0E6] sm:text-2xl">
                      {activeCategory.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#B9B2A8]">
                      {activeCategory.subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#C69A63]">
                    {serviceMode === 'dineIn' ? 'أسعار الصالة' : 'أسعار السفري'}
                  </span>
                </div>

                <ul className="divide-y divide-[#F5F0E6]/10">
                  {activeItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-semibold leading-relaxed text-[#F5F0E6]">
                          {item.name}
                        </p>
                        {item.description && (
                          <p className="mt-1 text-xs leading-relaxed text-[#B9B2A8] sm:text-sm">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 whitespace-nowrap text-left text-base font-bold leading-relaxed tabular-nums text-[#C69A63]">
                        <span>{item.price}</span>
                        {item.currency && (
                          <span className="mr-1.5 text-sm font-medium text-[#D8D0C4]">
                            {item.currency}
                          </span>
                        )}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Dedicated Abu Nsair Takeaway Offer Card */}
            {serviceMode === 'takeaway' && selectedCategoryId === 'grills' && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 rounded-2xl border border-[#C69A63]/30 bg-[#171615] p-5 sm:p-8"
              >
                <div className="border-b border-[#F5F0E6]/10 pb-4">
                  <h4 className="font-display text-lg font-bold leading-snug text-[#C69A63] sm:text-xl">
                    عرض المشاوي والصواني — أبو نصير
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#D8D0C4]">
                    للسفري فقط · يُرجى التأكد من استمرار العرض عند الطلب
                  </p>
                </div>
                <ul className="divide-y divide-[#F5F0E6]/8">
                  {ABU_NSAIR_TAKEAWAY_OFFER.map((offer) => (
                    <li
                      key={offer.id}
                      className="flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-semibold leading-relaxed text-[#F5F0E6]">
                          {offer.name}
                        </p>
                        {offer.details && (
                          <p className="mt-0.5 text-xs leading-relaxed text-[#B9B2A8] sm:text-sm">
                            {offer.details}
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 whitespace-nowrap text-left text-base font-bold leading-relaxed tabular-nums text-[#C69A63]">
                        <span>{offer.price}</span>
                        <span className="mr-1.5 text-sm font-medium text-[#D8D0C4]">
                          {offer.currency}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>

          {/* Sticky Category Dish Visual Column */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-2xl border border-[#F5F0E6]/10 bg-[#171615]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={activeCategory.previewImage}
                    alt={activeCategory.previewAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="font-display text-lg font-bold leading-snug text-[#F5F0E6]">
                    {activeCategory.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B9B2A8]">
                    {activeCategory.subtitle}
                  </p>
                  <p className="mt-4 border-t border-[#F5F0E6]/10 pt-3 text-xs leading-relaxed text-[#D8D0C4]/85">
                    للتأكد من التوفر اليومي أو الحجز والطلب المسبق، تواصل معنا على الرقم الموحد{' '}
                    <a
                      href="tel:065530019"
                      dir="ltr"
                      className="inline-block font-semibold text-[#C69A63] hover:underline"
                    >
                      065530019
                    </a>
                    .
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
