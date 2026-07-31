import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaCheckCircle, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SERVICES_DATA } from '../data/servicesData';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { ImageReveal } from '../components/ImageReveal';
import { CTA } from '../components/CTA';

export const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const service = SERVICES_DATA.find((s) => s.id === id) || SERVICES_DATA[0];

  return (
    <>
      <Helmet>
        <title>{service.title} | Intrio Services</title>
        <meta name="description" content={service.fullDesc} />
      </Helmet>

      {/* Header */}
      <section className="pt-36 pb-20 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Link
            to="/services"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#D6B36A] hover:text-white transition-colors mb-6"
          >
            <FaArrowLeft className="text-[10px]" />
            <span>Back to All Services</span>
          </Link>

          <AnimatedHeading
            subtitle="Service Specification"
            title={service.title}
            description={service.shortDesc}
            align="left"
          />
        </div>
      </section>

      {/* Detail Breakdown */}
      <section className="py-24 bg-[#171717] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <ImageReveal
                src={service.image}
                alt={service.title}
                aspectRatio="aspect-[16/9]"
              />

              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-serif text-white font-normal">
                  Overview & Philosophy
                </h3>
                <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed">
                  {service.fullDesc}
                </p>
              </div>

              {/* Key Process */}
              <div className="glass-card p-8 rounded-sm border border-white/5 space-y-6">
                <h4 className="text-xl font-serif text-[#D6B36A] font-normal">
                  Our Methodological Execution Process
                </h4>
                <div className="space-y-4">
                  {service.process.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <span className="w-7 h-7 rounded-full border border-[#D6B36A] text-[#D6B36A] text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <p className="text-sm text-zinc-300 font-light leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tangible Deliverables */}
              <div className="space-y-6">
                <h3 className="text-2xl font-serif text-white font-normal">
                  Tangible Client Deliverables
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3 glass-card p-4 rounded-sm border border-white/5">
                      <FaCheckCircle className="text-[#D6B36A] text-base shrink-0" />
                      <span className="text-xs md:text-sm text-zinc-300 font-light">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* All Services Navigation List */}
              <div className="glass-card p-6 rounded-sm border border-white/5 space-y-4">
                <h4 className="text-xs uppercase tracking-[0.25em] text-[#D6B36A] font-semibold border-b border-white/10 pb-3">
                  All Architectural Services
                </h4>
                <ul className="space-y-2">
                  {SERVICES_DATA.map((s) => (
                    <li key={s.id}>
                      <Link
                        to={`/services/${s.id}`}
                        className={`block text-xs py-2.5 px-3 rounded-sm transition-colors flex items-center justify-between ${
                          s.id === service.id
                            ? 'gold-gradient-bg text-black font-semibold'
                            : 'text-zinc-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span>{s.title}</span>
                        <FaArrowRight className="text-[10px]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Concierge Box */}
              <div className="glass-card p-8 rounded-sm border border-[#D6B36A]/40 gold-border-glow text-center space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#D6B36A] font-semibold block">
                  Private Consultation
                </span>
                <h4 className="text-xl font-serif text-white font-normal">
                  Have Questions Regarding {service.title}?
                </h4>
                <p className="text-xs text-zinc-400 font-light">
                  Speak directly with our senior architectural lead to get a customized proposal.
                </p>
                <button
                  onClick={() => navigate('/contact')}
                  className="w-full py-3 gold-gradient-bg text-black font-semibold uppercase tracking-widest text-xs rounded-sm hover:opacity-95 transition-opacity"
                >
                  Book Private Call
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <CTA />
    </>
  );
};
