"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const imageCards = [
  {
    src: "/images/homepage/skills_1.png",
    alt: "Professional working in a technology environment",
  },
  {
    src: "/images/homepage/skills_2.png",
    alt: "Professional using a computer at a secure assessment center",
  },
  {
    src: "/images/homepage/skills_3.png",
    alt: "Professional completing a skills assessment",
  },
  {
    src: "/images/homepage/skills_4.png",
    alt: "Professional reviewing a digital assessment interface",
  },
];

export default function AuthenticateSkillsSection() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr_1fr] md:gap-6 lg:gap-10">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-5">
            {imageCards.slice(0, 2).map((card, index) => (
              <motion.div
                key={card.src}
                initial={{ opacity: 0, x: -40, rotate: -5 }}
                whileInView={{ opacity: 1, x: 0, rotate: index === 0 ? -3 : 3 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -8, rotate: 0 }}
                className="overflow-hidden rounded-xl bg-[#dbe8f5] shadow-lg"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={420}
                  height={520}
                  sizes="(max-width: 767px) 50vw, 24vw"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
            className="text-center"
          >
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#f73e5d]">
              Verified Skills
            </p>
            <h2 className="text-3xl font-bold leading-tight text-[#00418d] sm:text-4xl">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-5">
            {imageCards.slice(2).map((card, index) => (
              <motion.div
                key={card.src}
                initial={{ opacity: 0, x: 40, rotate: 5 }}
                whileInView={{ opacity: 1, x: 0, rotate: index === 0 ? 3 : -3 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -8, rotate: 0 }}
                className="overflow-hidden rounded-xl bg-[#dbe8f5] shadow-lg"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={420}
                  height={520}
                  sizes="(max-width: 767px) 50vw, 24vw"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
