import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaAward, FaCheckCircle } from 'react-icons/fa';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { ImageReveal } from '../components/ImageReveal';
import { ServiceCard } from '../components/ServiceCard';
import { BeforeAfter } from '../components/BeforeAfter';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { Testimonial } from '../components/Testimonial';
import { TeamCard } from '../components/TeamCard';
import { CTA } from '../components/CTA';

import { SERVICES_DATA } from '../data/servicesData';
import { TEAM_DATA } from '../data/teamData';
import { BLOG_DATA } from '../data/blogData';

export const Home = () => {
  const navigate = useNavigate();
  const featuredBlogs = BLOG_DATA.slice(0, 3);

  return (
    <>
      <Helmet>
        <title>Intrio | Modern Luxury Interior Design & Architectural Studio</title>
        <meta
          name="description"
          content="Intrio is a world-class architectural interior studio sculpting luxury penthouses, modern villas, and hospitality venues with bespoke European joinery and circadian lighting."
        />
      </Helmet>

      {/* Hero Section */}
      <Hero />

      {/* Marquee Section */}
      <Marquee />

      {/* About / Our Story Showcase Section */}
      <section className="py-24 bg-[#241812] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.35em] text-[#805231] font-semibold block">
                Our Architectural Philosophy
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-[#F0EBE5] leading-tight font-normal">
                Where Raw Materiality Meets <br />
                <span className="text-[#805231] italic font-light">Atmospheric Serenity</span>
              </h2>
              <p className="text-sm md:text-base text-zinc-300 font-light leading-relaxed">
                Founded on the belief that spatial proportion dictates emotional well-being, Intrio creates interior environments that transcend passing trends. We marry hand-troweled Bauwerk lime renders with raw monolithic travertine, smoked teak woodwork, and bespoke circadian lighting.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start space-x-3">
                  <FaCheckCircle className="text-[#805231] text-base mt-1 shrink-0" />
                  <div>
                    <h4 className="text-sm font-serif text-white font-medium">Bespoke Millwork</h4>
                    <p className="text-xs text-zinc-400 font-light">Handcrafted in Milan & Nordic workshops.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <FaCheckCircle className="text-[#805231] text-base mt-1 shrink-0" />
                  <div>
                    <h4 className="text-sm font-serif text-white font-medium">Circadian Lighting</h4>
                    <p className="text-xs text-zinc-400 font-light">Dynamic mood calibration systems.</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => navigate('/about')}
                  className="px-8 py-3.5 border border-[#805231] text-[#805231] hover:bg-[#805231] hover:text-white font-semibold uppercase tracking-widest text-xs rounded-sm transition-all inline-flex items-center space-x-3 group"
                >
                  <span>Read Full Studio Story</span>
                  <FaArrowRight className="text-xs transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Image Reveal */}
            <div className="relative">
              <ImageReveal
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
                alt="Intrio Interior Architecture"
                aspectRatio="aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-sm border border-[#805231]/40 max-w-xs hidden sm:block">
                <div className="flex items-center space-x-3 mb-2">
                  <FaAward className="text-[#805231] text-2xl" />
                  <span className="text-xs uppercase tracking-widest text-white font-semibold">
                    Best Luxury Interior 2025
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 font-light">
                  Awarded by International Architecture & Design Review.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-24 bg-[#34241C] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <AnimatedHeading
            subtitle="Expertise & Precision"
            title="Architectural Services &"
            highlightText="Craftsmanship"
            description="We offer comprehensive end-to-end interior architecture, bespoke furniture curation, circadian lighting design, and white-glove turnkey execution."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Before/After Showcase Section */}
      <section className="py-24 bg-[#241812] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <AnimatedHeading
            subtitle="Transformation Showcase"
            title="Before & After"
            highlightText="Spatial Evolution"
            description="Drag the slider to reveal how Intrio transforms raw concrete structures into warm, light-filled luxury sanctuaries."
            className="mb-12"
          />

          <div className="max-w-5xl mx-auto">
            <BeforeAfter
              beforeImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
              afterImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              beforeLabel="Original Construction Structure"
              afterLabel="Intrio Aurora Skyline Penthouse"
            />
          </div>
        </div>
      </section>

      {/* Process Timeline Section */}
      <section className="py-24 bg-[#34241C] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <AnimatedHeading
            subtitle="Methodology"
            title="Our 4-Step Design"
            highlightText="Journey"
            description="From initial spatial audit to the white-glove handover ceremony, we handle every detail with surgical architectural precision."
            className="mb-16"
          />

          <ProcessTimeline />
        </div>
      </section>

      {/* Testimonials Swiper Section */}
      <section className="py-24 bg-[#241812] border-y border-white/5 relative">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <AnimatedHeading
            subtitle="Client Endorsements"
            title="Words from Our"
            highlightText="Distinguished Clients"
            className="mb-12"
          />

          <Testimonial />
        </div>
      </section>

      {/* Team Teaser Section */}
      <section className="py-24 bg-[#34241C] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <AnimatedHeading
              subtitle="Master Architects"
              title="Meet the Minds Behind"
              highlightText="Intrio Studio"
              align="left"
            />
            <button
              onClick={() => navigate('/team')}
              className="px-6 py-3 border border-white/20 text-white hover:border-[#805231] hover:text-[#805231] text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors self-start md:self-auto flex items-center space-x-2 group"
            >
              <span>View Entire Team</span>
              <FaArrowRight className="text-xs transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_DATA.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Journal Section */}
      <section className="py-24 bg-[#241812] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <AnimatedHeading
              subtitle="Private Journal"
              title="Latest Architectural"
              highlightText="Insights"
              align="left"
            />
            <button
              onClick={() => navigate('/blog')}
              className="px-6 py-3 border border-white/20 text-white hover:border-[#805231] hover:text-[#805231] text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors self-start md:self-auto flex items-center space-x-2 group"
            >
              <span>Read Journal</span>
              <FaArrowRight className="text-xs transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBlogs.map((post) => (
              <div
                key={post.id}
                onClick={() => navigate(`/blog/${post.id}`)}
                className="group cursor-pointer glass-card p-6 rounded-sm border border-white/5 hover:border-[#805231]/40 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm mb-6">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#241812]/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-widest text-[#805231] font-semibold rounded-sm">
                      {post.category}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-400 block mb-2">
                    {post.date} • {post.readTime}
                  </span>
                  <h3 className="text-xl font-serif text-white group-hover:text-[#805231] transition-colors leading-snug mb-3">
                    {post.title}
                  </h3>
                  <p className="text-xs text-zinc-300 font-light line-clamp-2 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#805231] group-hover:text-[#a6734c] transition-colors pt-4 border-t border-white/10">
                  <span>Read Article</span>
                  <FaArrowRight className="text-[10px] transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
    </>
  );
};
