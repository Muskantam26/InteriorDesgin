import React from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { TeamCard } from '../components/TeamCard';
import { CTA } from '../components/CTA';
import { TEAM_DATA } from '../data/teamData';

export const Team = () => {
  return (
    <>
      <Helmet>
        <title>Our Team | Intrio Master Architects & Designers</title>
        <meta
          name="description"
          content="Meet the visionary founders, master architects, lighting engineers, and project directors behind Intrio Studio."
        />
      </Helmet>

      {/* Header */}
      <section className="pt-36 pb-20 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <AnimatedHeading
            subtitle="Architectural Visionaries"
            title="Meet Our Founding"
            highlightText="Principals & Artisans"
            description="Our international studio combines decades of architectural mastery in London, Milan, Zurich, and New York."
          />
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="py-24 bg-[#171717] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_DATA.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
};
