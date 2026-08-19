import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const slides = [
  {
    image: "/assets/worker-protesting-working-rights (1).jpg",
    title: "Professional Security & Manpower Services",
    subtitle:
      "Reliable, trained and professional manpower solutions for every requirement.",
  },
  {
    image: "/assets/group-workers-organizing-protest (2).jpg",
    title: "Trusted Security Solutions",
    subtitle:
      "Professional security services designed to protect your people, property and business.",
  },
];

export default function Slider() {
  return (
    <section className="w-full">
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full">
              
              {/* Slider Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="block w-full h-auto"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/35" />

              {/* Text */}
              <div className="absolute inset-0 flex items-center">
                <div className="mx-auto w-full max-w-[1300px] px-6 md:px-10">
                  <div className="max-w-2xl text-white">

                    <h1 className="text-2xl font-bold leading-tight sm:text-3xl md:text-5xl lg:text-6xl">
                      {slide.title}
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base md:text-lg lg:text-xl">
                      {slide.subtitle}
                    </p>

                    <div className="mt-6">
                      <a
                        href="/contact"
                        className="inline-block rounded-lg bg-red-600 px-6 py-3 font-bold text-white transition hover:bg-red-700"
                      >
                        Contact Us
                      </a>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}