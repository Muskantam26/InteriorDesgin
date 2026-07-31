import React from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FaInstagram, FaLinkedinIn, FaPinterestP, FaFacebookF, FaPaperPlane, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { useAppDispatch } from '../hooks/useRedux';
import { addToast } from '../redux/uiSlice';

export const Footer = () => {
  const dispatch = useAppDispatch();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmitNewsletter = (data) => {
    dispatch(addToast({
      message: `Thank you for subscribing, ${data.email}! Our private luxury journal issue has been sent to your inbox.`,
      type: 'success',
    }));
    reset();
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Studio', path: '/about' },
    { name: 'Architectural Services', path: '/services' },
    { name: 'Design Team', path: '/team' },
  ];

  const secondaryLinks = [
    { name: 'Journal & News', path: '/blog' },
    { name: 'Investment Pricing', path: '/pricing' },
    { name: 'Client FAQs', path: '/faq' },
    { name: 'Private Consultation', path: '/contact' },
  ];

  return (
    <footer className="bg-[#171717] text-[#F8F8F8] border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D6B36A]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 border border-[#D6B36A] flex items-center justify-center rounded-sm">
                <span className="font-serif text-lg font-bold text-[#D6B36A]">I</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl tracking-wider text-white font-semibold">
                  INTRIO
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#A3A3A3]">
                  Interior Studio
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#A3A3A3] leading-relaxed max-w-md">
              Intrio is an internationally acclaimed architectural interior studio crafting high-end penthouses, modern villas, and hospitality venues defined by spatial grandeur, bespoke European craftsmanship, and atmospheric lighting.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#D6B36A] hover:border-[#D6B36A] transition-colors"
              >
                <FaInstagram className="text-sm" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#D6B36A] hover:border-[#D6B36A] transition-colors"
              >
                <FaLinkedinIn className="text-sm" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#D6B36A] hover:border-[#D6B36A] transition-colors"
              >
                <FaPinterestP className="text-sm" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#D6B36A] hover:border-[#D6B36A] transition-colors"
              >
                <FaFacebookF className="text-sm" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#D6B36A] font-semibold">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#D6B36A] font-semibold">
              Explore
            </h4>
            <ul className="space-y-3">
              {secondaryLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#D6B36A] font-semibold">
              Private Newsletter
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Subscribe to receive our seasonal architectural interior lookbook & exclusive private insights.
            </p>

            <form onSubmit={handleSubmit(onSubmitNewsletter)} className="space-y-3 pt-1">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  {...register('email', {
                    required: 'Email address is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D6B36A] transition-colors pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#D6B36A] hover:text-[#EAD7B1] p-2 transition-colors"
                  aria-label="Subscribe"
                >
                  <FaPaperPlane className="text-xs" />
                </button>
              </div>
              {errors.email && (
                <span className="text-[10px] text-red-400 block">{errors.email.message}</span>
              )}
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div className="flex flex-wrap items-center gap-6 text-zinc-400">
            <span className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#D6B36A]" /> 740 Fifth Avenue, Manhattan, NY
            </span>
            <span className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#D6B36A]" /> +1 (212) 555-0198
            </span>
            <span className="flex items-center gap-2">
              <FaEnvelope className="text-[#D6B36A]" /> concierge@intrio.design
            </span>
          </div>

          <div>
            © {new Date().getFullYear()} Intrio Studio. Crafted for Modern Luxury Living.
          </div>
        </div>
      </div>
    </footer>
  );
};
