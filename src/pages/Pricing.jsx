import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTA } from '../components/CTA';
import { PRICING_DATA } from '../data/pricingData';
import { FAQ_DATA } from '../data/faqData';

export const Pricing = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Pricing & Packages | Intrio Luxury Spatial Investment</title>
        <meta
          name="description"
          content="Explore Intrio's transparent architectural design packages, penthouse renovation tiers, and custom commercial proposals."
        />
      </Helmet>

      {/* Header */}
      <section className="pt-36 pb-20 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <AnimatedHeading
            subtitle="Transparent Investment Tiers"
            title="Architectural Design"
            highlightText="Packages & Pricing"
            description="Clear, un-compromised fee structures crafted for residential estates, penthouses, and bespoke commercial flagships."
          />
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-[#171717] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PRICING_DATA.map((tier) => (
              <div
                key={tier.id}
                className={`glass-card p-8 md:p-10 rounded-sm relative flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 border ${
                  tier.popular
                    ? 'border-[#D6B36A] gold-border-glow bg-[#171717]'
                    : 'border-white/5 hover:border-[#D6B36A]/40'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D6B36A] text-black px-4 py-1 text-[10px] uppercase tracking-widest font-bold rounded-full">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <h3 className="text-2xl font-serif text-white font-normal mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed mb-6">
                    {tier.subtitle}
                  </p>

                  <div className="mb-8 pb-6 border-b border-white/10">
                    <span className="text-4xl md:text-5xl font-serif text-[#D6B36A] font-light">
                      {tier.price}
                    </span>
                    <span className="text-xs text-zinc-500 font-light ml-2">
                      {tier.id === 'architectural-consultation' ? '/ engagement' : '/ project baseline'}
                    </span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {tier.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-3 text-xs text-zinc-300 font-light">
                        <FaCheckCircle className="text-[#D6B36A] text-sm mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => navigate('/contact')}
                  className={`w-full py-4 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all text-center flex items-center justify-center space-x-2 ${
                    tier.popular
                      ? 'gold-gradient-bg text-black hover:opacity-95'
                      : 'bg-transparent border border-white/20 text-white hover:border-[#D6B36A] hover:text-[#D6B36A]'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <FaArrowRight className="text-[10px]" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section inside Pricing */}
      <section className="py-24 bg-[#0F0F0F] relative border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <AnimatedHeading
            subtitle="Investment Clarity"
            title="Frequently Asked"
            highlightText="Questions"
            className="mb-16"
          />

          <FAQAccordion items={FAQ_DATA.slice(0, 4)} />
        </div>
      </section>

      <CTA />
    </>
  );
};
