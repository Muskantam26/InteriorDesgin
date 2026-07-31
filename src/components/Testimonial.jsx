import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

export const Testimonial = () => {
  const testimonials = [
    {
      id: '1',
      name: 'Harrison Sterling',
      role: 'Managing Director, Sterling Group',
      location: 'Manhattan, New York',
      content:
        'Intrio transformed our 7,000 sq. ft skyline penthouse into an atmospheric sanctuary. Their mastery of circadian lighting and custom Italian travertine millwork exceeds any architectural standard I have seen in London or New York.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      rating: 5,
      project: 'Aurora Skyline Penthouse',
    },
    {
      id: '2',
      name: 'Victoria De Witt',
      role: 'Private Estate Owner',
      location: 'Malibu, California',
      content:
        'Working with Valerie and Marcus was an absolute privilege. They honored our oceanfront landscape while engineering custom salt-resistant gunmetal fixtures that look breathtaking day and night.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      rating: 5,
      project: 'Solstice Coastal Villa',
    },
    {
      id: '3',
      name: 'Charles Blackwood',
      role: 'CEO, Blackwood Hospitality',
      location: 'Mayfair, London',
      content:
        'Intrio delivered our private members club three weeks ahead of schedule with zero acoustic compromise. Our distinguished members constantly praise the velvet banquette lighting and raw brass details.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      rating: 5,
      project: 'Noir Velvet Lounge',
    },
  ];

  return (
    <div className="relative py-8">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="testimonial-swiper max-w-4xl mx-auto"
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="glass-card p-8 md:p-12 rounded-sm border border-white/5 text-center relative">
              <FaQuoteLeft className="text-4xl md:text-5xl text-[#D6B36A]/20 mx-auto mb-6" />

              <div className="flex items-center justify-center space-x-1 mb-6 text-[#D6B36A]">
                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} className="text-xs" />
                ))}
              </div>

              <p className="text-base md:text-xl font-serif text-zinc-200 italic leading-relaxed mb-8 font-light max-w-3xl mx-auto">
                "{item.content}"
              </p>

              <div className="flex flex-col items-center justify-center">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#D6B36A] mb-3 shadow-lg"
                />
                <h4 className="text-lg font-serif text-white font-medium">{item.name}</h4>
                <span className="text-xs text-[#D6B36A] uppercase tracking-widest block font-light">
                  {item.role} • {item.location}
                </span>
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">
                  Commission: {item.project}
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
