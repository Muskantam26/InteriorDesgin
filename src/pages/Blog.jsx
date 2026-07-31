import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { CTA } from '../components/CTA';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { setSelectedCategory } from '../redux/blogSlice';

export const Blog = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { posts, selectedCategory } = useAppSelector((state) => state.blog);

  const categories = ['All', 'Lighting Design', 'Materiality', 'Furniture Craftsmanship', 'Architecture'];

  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Journal & Insights | Intrio Luxury Architectural Blog</title>
        <meta
          name="description"
          content="Read Intrio's private architectural journal covering penthouse circadian lighting, travertine marble sourcing, and biophilic villa design."
        />
      </Helmet>

      {/* Header */}
      <section className="pt-36 pb-20 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <AnimatedHeading
            subtitle="Private Journal"
            title="Architectural Essays &"
            highlightText="Design Insights"
            description="Essays on lighting architecture, raw materiality, custom furniture curation, and biophilic luxury living."
          />
        </div>
      </section>

      {/* Categories & Articles Grid */}
      <section className="py-24 bg-[#171717] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => dispatch(setSelectedCategory(cat))}
                  className={`px-6 py-2.5 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all ${
                    isActive
                      ? 'gold-gradient-bg text-black shadow-lg shadow-[#D6B36A]/20'
                      : 'bg-[#0F0F0F] text-zinc-400 border border-white/10 hover:border-[#D6B36A] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => navigate(`/blog/${post.id}`)}
                className="group cursor-pointer glass-card p-6 rounded-sm border border-white/5 hover:border-[#D6B36A]/40 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm mb-6">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#0F0F0F]/80 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold rounded-sm">
                      {post.category}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 block mb-2">
                    {post.date} • {post.readTime}
                  </span>
                  <h3 className="text-xl font-serif text-white group-hover:text-[#D6B36A] transition-colors leading-snug mb-3">
                    {post.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light line-clamp-2 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#D6B36A] group-hover:text-[#EAD7B1] transition-colors pt-4 border-t border-white/10">
                  <span>Read Article</span>
                  <FaArrowRight className="text-[10px] transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <CTA />
    </>
  );
};
