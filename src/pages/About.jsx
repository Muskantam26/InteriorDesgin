import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { FaAward } from 'react-icons/fa';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { ImageReveal } from '../components/ImageReveal';
import { TeamCard } from '../components/TeamCard';
import { CTA } from '../components/CTA';
import { TEAM_DATA } from '../data/teamData';

export const About = () => {
  const navigate = useNavigate();

  const awards = [
    { year: '2025', title: 'Best Penthouse Architecture', event: 'International Design Awards, London' },
    { year: '2024', title: 'Excellence in Bespoke Millwork', event: 'European Interior Biennale, Milan' },
    { year: '2023', title: 'Top 50 Global Luxury Studios', event: 'Architectural Digest World List' },
    { year: '2022', title: 'Innovative Lighting Design Award', event: 'Lighting Design Council, Zurich' },
  ];

  return (
    <>
      <Helmet>
        <title>About Us | Intrio Interior Architecture Studio</title>
        <meta
          name="description"
          content="Learn about Intrio Studio's founding philosophy, master architects, European craftsmanship heritage, and international awards."
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-36 pb-20 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <AnimatedHeading
            subtitle="The Intrio Heritage"
            title="Sculpting Space with"
            highlightText="Uncompromising Luxury"
            description="Founded by Valerie Vane, Intrio stands at the intersection of architectural structural discipline, fine European furniture craftsmanship, and atmospheric light manipulation."
          />
        </div>
      </section>

      {/* Brand Story & Values Section */}
      <section className="py-24 bg-[#171717] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative">
              <ImageReveal
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
                alt="Studio Architectural Workspace"
                aspectRatio="aspect-[4/3]"
              />
            </div>

            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.35em] text-[#D6B36A] font-semibold block">
                Studio Philosophy
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-white font-normal leading-tight">
                Crafting Timeless Sanctuaries <br />
                <span className="text-[#D6B36A] italic font-light">Free of Trends</span>
              </h2>
              <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed">
                We believe true luxury is quiet, tactile, and deeply atmospheric. Instead of relying on superficial ornamentation, Intrio focuses on natural light behavior, material honesty, acoustic comfort, and seamless human ergonomics.
              </p>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                Every project begins with a white canvas—assessing the raw structural bones and designing custom furniture, lighting, and joinery specifically engineered for that exact spatial volume.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <div>
                  <h4 className="text-2xl font-serif text-[#D6B36A] font-light">100%</h4>
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Custom Joinery</span>
                </div>
                <div>
                  <h4 className="text-2xl font-serif text-[#D6B36A] font-light">18+</h4>
                  <span className="text-xs uppercase tracking-widest text-zinc-400">Global Cities</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-24 bg-[#0F0F0F] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <AnimatedHeading
            subtitle="Accolades"
            title="International Design &"
            highlightText="Architecture Awards"
            description="Our commitment to spatial excellence has been recognized by prestigious design reviews across London, Milan, Zurich, and New York."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards.map((award, idx) => (
              <div
                key={idx}
                className="glass-card p-8 rounded-sm border border-white/5 hover:border-[#D6B36A]/40 transition-all flex items-start space-x-6"
              >
                <div className="w-14 h-14 rounded-sm border border-[#D6B36A] flex items-center justify-center text-[#D6B36A] text-xl shrink-0">
                  <FaAward />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#D6B36A] tracking-widest block mb-1">
                    {award.year}
                  </span>
                  <h3 className="text-xl font-serif text-white font-normal mb-1">
                    {award.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light">
                    {award.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Team Section */}
      <section className="py-24 bg-[#171717] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <AnimatedHeading
            subtitle="The Artisans"
            title="Our Leadership &"
            highlightText="Master Designers"
            description="Meet the architects, lighting sculptors, and project directors crafting your future residence."
            className="mb-16"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_DATA.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </>
  );
};
