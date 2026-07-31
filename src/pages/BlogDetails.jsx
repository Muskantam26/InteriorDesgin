import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { FaArrowLeft, FaClock, FaTag, FaPaperPlane } from 'react-icons/fa';
import { BLOG_DATA } from '../data/blogData';
import { ImageReveal } from '../components/ImageReveal';
import { CTA } from '../components/CTA';
import { useAppDispatch } from '../hooks/useRedux';
import { addToast } from '../redux/uiSlice';

export const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const post = BLOG_DATA.find((p) => p.id === id) || BLOG_DATA[0];
  const relatedPosts = BLOG_DATA.filter((p) => p.id !== post.id).slice(0, 2);

  const onSubmitComment = (data) => {
    dispatch(addToast({
      message: `Thank you ${data.name}! Your comment has been submitted for moderation.`,
      type: 'success',
    }));
    reset();
  };

  return (
    <>
      <Helmet>
        <title>{post.title} | Intrio Journal</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      {/* Header */}
      <section className="pt-36 pb-16 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#D6B36A] hover:text-white transition-colors mb-6"
          >
            <FaArrowLeft className="text-[10px]" />
            <span>Back to Journal</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 mb-4">
            <span className="px-3 py-1 bg-[#D6B36A]/20 text-[#D6B36A] uppercase tracking-widest font-semibold border border-[#D6B36A]/40 rounded-sm">
              {post.category}
            </span>
            <span className="flex items-center gap-1"><FaClock className="text-[#D6B36A]" /> {post.readTime}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif text-white font-normal leading-tight mb-6">
            {post.title}
          </h1>

          {/* Author Badge */}
          <div className="flex items-center space-x-4 pt-4 border-t border-white/10">
            <img
              src={post.authorImage}
              alt={post.author}
              className="w-10 h-10 rounded-full object-cover border border-[#D6B36A]"
            />
            <div>
              <span className="text-xs text-white font-medium block">{post.author}</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Architectural Writer & Specialist</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Banner Image */}
      <section className="py-12 bg-[#171717]">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <ImageReveal
            src={post.image}
            alt={post.title}
            aspectRatio="aspect-[16/9]"
          />
        </div>
      </section>

      {/* Article Body */}
      <section className="py-16 bg-[#0F0F0F]">
        <div className="max-w-3xl mx-auto px-6 md:px-12 space-y-12">
          <div className="prose prose-invert max-w-none text-zinc-300 font-light leading-relaxed space-y-6 text-sm md:text-base">
            <p className="text-base md:text-lg text-white font-serif italic border-l-2 border-[#D6B36A] pl-6 py-2 bg-white/5">
              "{post.excerpt}"
            </p>

            <div className="whitespace-pre-line leading-loose">
              {post.content}
            </div>
          </div>

          {/* Tags */}
          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-widest text-[#D6B36A] font-semibold mr-2 flex items-center gap-1">
              <FaTag /> Tags:
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-[#171717] text-zinc-400 text-xs rounded-sm border border-white/10"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Comment Form */}
          <div className="glass-card p-8 rounded-sm border border-white/5 space-y-6">
            <h3 className="text-2xl font-serif text-white font-normal">
              Leave a Private Thought
            </h3>
            
            <form onSubmit={handleSubmit(onSubmitComment)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name *"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D6B36A]"
                  />
                  {errors.name && <span className="text-[10px] text-red-400">{errors.name.message}</span>}
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Your Email *"
                    {...register('email', { required: 'Email is required' })}
                    className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D6B36A]"
                  />
                  {errors.email && <span className="text-[10px] text-red-400">{errors.email.message}</span>}
                </div>
              </div>

              <div>
                <textarea
                  rows={4}
                  placeholder="Share your commentary..."
                  {...register('comment', { required: 'Comment cannot be empty' })}
                  className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D6B36A]"
                />
                {errors.comment && <span className="text-[10px] text-red-400">{errors.comment.message}</span>}
              </div>

              <button
                type="submit"
                className="px-6 py-3 gold-gradient-bg text-black font-semibold uppercase tracking-widest text-xs rounded-sm hover:opacity-95 transition-opacity inline-flex items-center space-x-2"
              >
                <span>Submit Commentary</span>
                <FaPaperPlane className="text-[10px]" />
              </button>
            </form>
          </div>

          {/* Related Articles */}
          <div className="pt-12 border-t border-white/10 space-y-6">
            <h3 className="text-2xl font-serif text-white font-normal">
              Related Essays
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigate(`/blog/${rel.id}`)}
                  className="group cursor-pointer glass-card p-4 rounded-sm border border-white/5 hover:border-[#D6B36A]/40 transition-colors"
                >
                  <h4 className="text-base font-serif text-white group-hover:text-[#D6B36A] transition-colors mb-2">
                    {rel.title}
                  </h4>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">
                    {rel.readTime} • {rel.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <CTA />
    </>
  );
};
