import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { AnimatedHeading } from '../components/AnimatedHeading';
import { useAppDispatch } from '../hooks/useRedux';
import { addToast } from '../redux/uiSlice';

export const Contact = () => {
  const dispatch = useAppDispatch();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmitContact = (data) => {
    dispatch(addToast({
      message: `Thank you ${data.fullName}. Your private consultation request has been received. Our principal director will contact you within 24 hours.`,
      type: 'success',
    }));
    reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact & Private Consultation | Intrio Studio</title>
        <meta
          name="description"
          content="Schedule a private spatial assessment with Intrio's founding principal architects in Manhattan, London, or Zurich."
        />
      </Helmet>

      {/* Header */}
      <section className="pt-36 pb-20 bg-[#0F0F0F] relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <AnimatedHeading
            subtitle="Get In Touch"
            title="Private Spatial"
            highlightText="Consultation"
            description="Discuss your penthouse, modern coastal villa, or flagship commercial venue directly with our founding principal architects."
          />
        </div>
      </section>

      {/* Main Form & Contact Info Section */}
      <section className="py-24 bg-[#171717] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Details Column */}
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-sm border border-white/5 space-y-6">
                <h3 className="text-2xl font-serif text-white font-normal border-b border-white/10 pb-4">
                  Studio Headquarters
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start space-x-4 text-xs text-zinc-300">
                    <FaMapMarkerAlt className="text-[#D6B36A] text-lg shrink-0 mt-0.5" />
                    <div>
                      <span className="text-white font-medium block text-sm">Manhattan Flagship Studio</span>
                      <span className="text-zinc-400 font-light">740 Fifth Avenue, Suite 2400, New York, NY 10019</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-zinc-300">
                    <FaPhoneAlt className="text-[#D6B36A] text-base shrink-0" />
                    <div>
                      <span className="text-white font-medium block">Direct Line</span>
                      <span className="text-zinc-400 font-light">+1 (212) 555-0198</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-zinc-300">
                    <FaEnvelope className="text-[#D6B36A] text-base shrink-0" />
                    <div>
                      <span className="text-white font-medium block">Private Concierge</span>
                      <span className="text-zinc-400 font-light">concierge@intrio.design</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-zinc-300">
                    <FaClock className="text-[#D6B36A] text-base shrink-0" />
                    <div>
                      <span className="text-white font-medium block">Operating Hours</span>
                      <span className="text-zinc-400 font-light">Mon - Fri: 09:00 - 18:00 EST</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* International Satellite Offices */}
              <div className="glass-card p-8 rounded-sm border border-white/5 space-y-4">
                <h4 className="text-xs uppercase tracking-[0.25em] text-[#D6B36A] font-semibold">
                  Satellite Studios
                </h4>
                <div className="space-y-3 text-xs text-zinc-400 font-light">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white font-serif">London, UK</span>
                    <span>Mayfair Square 14</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white font-serif">Zurich, CH</span>
                    <span>Bahnhofstrasse 88</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white font-serif">Milan, IT</span>
                    <span>Via Montenapoleone 12</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Form Column */}
            <div className="lg:col-span-2 glass-card p-8 md:p-12 rounded-sm border border-white/5 space-y-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-serif text-white font-normal mb-2">
                  Request a Private Project Proposal
                </h3>
                <p className="text-xs md:text-sm text-zinc-400 font-light">
                  Please complete the form below. All project specifications are held under strict non-disclosure agreement (NDA).
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmitContact)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold block mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Harrison Sterling"
                      {...register('fullName', { required: 'Full name is required' })}
                      className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#D6B36A]"
                    />
                    {errors.fullName && <span className="text-[10px] text-red-400 mt-1 block">{errors.fullName.message}</span>}
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold block mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. h.sterling@vanguard.com"
                      {...register('email', {
                        required: 'Email address is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address',
                        },
                      })}
                      className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#D6B36A]"
                    />
                    {errors.email && <span className="text-[10px] text-red-400 mt-1 block">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold block mb-2">
                      Telephone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 019-2831"
                      {...register('phone')}
                      className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#D6B36A]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold block mb-2">
                      Property Type *
                    </label>
                    <select
                      {...register('projectType', { required: 'Please select a property type' })}
                      className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#D6B36A]"
                    >
                      <option value="">Select Property Type</option>
                      <option value="Penthouse">Skyline Penthouse</option>
                      <option value="Villa">Modern Coastal Villa</option>
                      <option value="Commercial">Commercial / Hospitality Venue</option>
                      <option value="Residential">Heritage Estate / Renovation</option>
                    </select>
                    {errors.projectType && <span className="text-[10px] text-red-400 mt-1 block">{errors.projectType.message}</span>}
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold block mb-2">
                      Budget Investment Range
                    </label>
                    <select
                      {...register('budgetRange')}
                      className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#D6B36A]"
                    >
                      <option value="$100k - $250k">$100,000 - $250,000</option>
                      <option value="$250k - $500k">$250,000 - $500,000</option>
                      <option value="$500k - $1M">$500,000 - $1,000,000</option>
                      <option value="$1M+">$1,000,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-[#D6B36A] font-semibold block mb-2">
                    Project Vision & Details *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Describe your spatial footprint, preferred timeline, and architectural aspirations..."
                    {...register('message', { required: 'Project description is required' })}
                    className="w-full bg-[#0F0F0F] border border-white/10 rounded-sm px-4 py-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#D6B36A]"
                  />
                  {errors.message && <span className="text-[10px] text-red-400 mt-1 block">{errors.message.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 gold-gradient-bg text-black font-semibold uppercase tracking-widest text-xs rounded-sm hover:opacity-95 transition-opacity flex items-center justify-center space-x-3"
                >
                  <span>Submit Private Inquiry</span>
                  <FaPaperPlane className="text-xs" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Google Map Dark Styled Placeholder Section */}
      <section className="h-96 w-full bg-[#0F0F0F] border-t border-white/5 relative overflow-hidden">
        <iframe
          title="Intrio Manhattan Studio Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.0607325608304!2d-73.9754166845936!3d40.76061197932688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f97fb7fb9f%3A0x7d0b3f5509930f36!2s740%205th%20Ave%2C%20New%20York%2C%20NY%2010019!5e0!3m2!1sen!2sus!4v1689000000000!5m2!1sen!2sus"
          className="w-full h-full border-0 filter grayscale invert contrast-125 opacity-70"
          loading="lazy"
        />
        <div className="absolute top-6 left-6 glass-card p-4 rounded-sm border border-[#D6B36A]/40 text-xs text-white hidden sm:block">
          <span className="text-[#D6B36A] font-semibold block">Intrio Manhattan Studio</span>
          <span className="text-zinc-400">740 Fifth Avenue, New York</span>
        </div>
      </section>
    </>
  );
};
