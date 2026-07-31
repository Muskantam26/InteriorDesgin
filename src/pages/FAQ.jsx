import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTA } from '../components/CTA';
import { FAQ_DATA } from '../data/faqData';

export const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'General', 'Process', 'Budget & Billing', 'Execution'];

  const filteredItems =
    activeCategory === 'All'
      ? FAQ_DATA
      : FAQ_DATA.filter((item) => item.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>FAQ | Intrio Client Guidance & Answers</title>
        <meta
          name="description"
          content="Find answers to common questions regarding Intrio's architectural interior design workflow, international logistics, budgeting, and turnkey construction."
        />
      </Helmet>

      {/* Header */}
      <section className="pt-36 pb-20 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <AnimatedHeading
            subtitle="Client Guidance"
            title="Frequently Asked"
            highlightText="Questions"
            description="Find detailed insights regarding our spatial consultation methodology, contractor supervision, material guarantees, and international estate executions."
          />
        </div>
      </section>

      {/* FAQ Categories & Accordion */}
      <section className="py-24 bg-[#171717] relative">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all ${
                    isActive
                      ? 'gold-gradient-bg text-black shadow-lg'
                      : 'bg-[#0F0F0F] text-zinc-400 border border-white/10 hover:border-[#D6B36A] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <FAQAccordion items={filteredItems} />

        </div>
      </section>

      <CTA />
    </>
  );
};
