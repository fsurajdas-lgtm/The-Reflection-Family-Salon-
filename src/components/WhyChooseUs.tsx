import { motion } from 'motion/react';
import { WHY_CHOOSE_US_ITEMS } from '../data/salonData';

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#111114] py-20 text-[#F8F4EC] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
            Why Choose Us
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#F8F4EC] sm:text-4xl lg:text-5xl text-balance">
            Five pillars behind every lasting salon visit.
          </h2>
        </div>

        {/* Asymmetric Bento Grid (2 featured + 3 grounded pillars) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {WHY_CHOOSE_US_ITEMS.map((item, idx) => {
            const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`${spanClass} flex flex-col justify-between rounded-sm border border-white/10 bg-[#17171B] p-7 transition-colors duration-200 hover:border-[#D4AF37]/45`}
              >
                <div>
                  <span className="font-serif text-3xl font-semibold text-[#D4AF37] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#F8F4EC]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#F8F4EC]/75">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
