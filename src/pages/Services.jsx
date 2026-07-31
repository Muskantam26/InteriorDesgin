import React from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { ServiceCard } from '../components/ServiceCard';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { CTA } from '../components/CTA';
import { SERVICES_DATA } from '../data/servicesData';

export const Services = () => {
  return (
    <>
      <Helmet>
        <title>Services | Intrio Luxury Architectural & Interior Design</title>
        <meta
          name="description"
          content="Explore Intrio's architectural interior services, spatial planning, custom Italian furniture curation, circadian lighting design, and turnkey project execution."
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-36 pb-20 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <AnimatedHeading
            subtitle="Master Capabilities"
            title="Architectural Interior"
            highlightText="Services & Solutions"
            description="We deliver end-to-end luxury spatial transformations, offering architectural layout blue-printing, bespoke furniture fabrication, lighting architecture, and turnkey execution."
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#171717] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-[#0F0F0F] relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <AnimatedHeading
            subtitle="Client Workflow"
            title="How We Execute Your"
            highlightText="Interior Vision"
            description="Our structured 4-phase methodology guarantees design accuracy, transparent budgeting, and white-glove delivery."
            className="mb-16"
          />

          <ProcessTimeline />
        </div>
      </section>

      <CTA />
    </>
  );
};
