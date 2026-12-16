"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselSlide {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Verified Skills, Clearly Proven",
    description:
      "Reliable assessments help organizations understand candidate capabilities with confidence.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Driver license and assessment document",
  },
  {
    title: "Find the Right Talent",
    description:
      "Identify qualified candidates and make informed hiring decisions with SkillKwiz.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "A candidate being selected from a group of professionals",
  },
  {
    title: "Secure Assessment Centers",
    description:
      "Deliver structured, secure assessments in a professional testing environment.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Assessment center professionals using laptops",
  },
  {
    title: "A Complete Skill Library",
    description:
      "Use a focused assessment library to evaluate skills and support career growth.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Graduation cap and books representing a skill library",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const showPreviousSlide = () => {
    setCurrentSlide((current) =>
      current === 0 ? slides.length - 1 : current - 1
    );
  };

  const showNextSlide = () => {
    setCurrentSlide((current) =>
      current === slides.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const interval = window.setInterval(() => {
      setCurrentSlide((current) =>
        current === slides.length - 1 ? 0 : current + 1
      );
    }, 6000);
    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      aria-label="SkillKwiz assessment highlights"
      aria-roledescription="carousel"
      className="relative isolate z-0 overflow-hidden bg-[#001a3d]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsPaused(false);
        }
      }}
    >
      <div className="w-full">
        <div className="relative overflow-hidden bg-[#001a3d]">
          <div
            aria-live="polite"
            className="relative aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[16/9]"
          >
            {slides.map((slide, index) => (
              <div
                key={slide.image}
                aria-hidden={index !== currentSlide}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  index === currentSlide
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                }`}
              >
                <div className="absolute inset-0">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#001a3d]/95 via-[#001a3d]/75 to-[#001a3d]/20" />

                <div className="relative z-20 flex h-full items-center px-6 pb-16 pt-8 sm:px-10 sm:pb-20 lg:px-16">
                  <div className="max-w-xl text-white">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#f6c648]">
                      SkillKwiz Assessments
                    </p>
                    <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                      {slide.title}
                    </h1>
                    <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
                      {slide.description}
                    </p>
                    <Link
                      href="/services"
                      tabIndex={index === currentSlide ? 0 : -1}
                      className="mt-6 inline-flex items-center justify-center rounded-md bg-[#f73e5d] px-6 py-3 font-semibold text-white outline-none transition-colors hover:bg-[#d92f4d] focus-visible:ring-2 focus-visible:ring-[#f6c648] focus-visible:ring-offset-2 focus-visible:ring-offset-[#001a3d]"
                    >
                      Explore Assessments
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={showPreviousSlide}
            aria-label="Show previous banner"
            className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#00418d] shadow-lg outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#f6c648] sm:left-5"
          >
            <ChevronLeft aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showNextSlide}
            aria-label="Show next banner"
            className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#00418d] shadow-lg outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#f6c648] sm:right-5"
          >
            <ChevronRight aria-hidden="true" />
          </button>

          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Show banner ${index + 1}`}
                aria-current={index === currentSlide ? "true" : undefined}
                className={`h-2.5 rounded-full outline-none transition-all focus-visible:ring-2 focus-visible:ring-[#f6c648] ${
                  index === currentSlide
                    ? "w-8 bg-[#f73e5d]"
                    : "w-2.5 bg-white/80 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
