import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import SectionTitle from '../ui/SectionTitle';
import ScrollReveal from '../ui/ScrollReveal';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="section-separator absolute top-0 left-0 right-0" />
      <div className="container-custom relative z-10">
        <SectionTitle
          label="Testimonials"
          title="Loved by Founders and Executive Leaders"
          description="Hear directly from executive leaders about their experience collaborating with ZYSTRIX."
        />

        <ScrollReveal>
          <div className="relative pt-2 pb-8">
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              className="pb-14"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="p-7 rounded-2xl bg-bg-card/70 border border-white/[0.06] backdrop-blur-xl h-full flex flex-col justify-between relative group hover:border-purple-500/30 transition-all duration-300">
                    <div>
                      {/* Quote icon & Rating */}
                      <div className="flex items-center justify-between mb-5">
                        <Quote className="w-6 h-6 text-purple-400/40" />
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                          ))}
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-text-secondary text-xs md:text-sm leading-relaxed mb-6">
                        "{item.content}"
                      </p>
                    </div>

                    {/* Author */}
                    <div className="flex items-center gap-3.5 pt-5 border-t border-white/[0.06]">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-display font-bold text-xs shrink-0 shadow-md">
                        {item.initials}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-text-primary text-sm">
                          {item.name}
                        </h4>
                        <p className="text-[11px] text-text-muted">
                          {item.role}, <span className="text-purple-300/90">{item.company}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
