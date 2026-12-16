"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const benefits = [
  {
    title: "Skill Library",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    image: "/images/homepage/books.gif",
    alt: "Skill library",
  },
  {
    title: "Secure Testing",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers, including biometric verification and periodic validation throughout the test.",
    image: "/images/homepage/guard.gif",
    alt: "Secure testing",
  },
  {
    title: "Flexible Pricing",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from an Enterprise plan with unlimited testing and custom features.",
    image: "/images/homepage/dollar.gif",
    alt: "Flexible pricing",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#001a3d] py-16 text-white sm:py-20">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#001a3d]/70" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            Why Choose{" "}
            <span>
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>
            ?
          </h2>
          <p className="mt-4 text-sm leading-relaxed sm:text-base">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br className="hidden sm:block" />
            Experience the difference SkillKwiz can make in your organization.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <motion.article
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="flex min-h-[330px] flex-col items-center rounded-xl bg-white p-6 text-center text-[#272727] shadow-xl"
            >
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#c3dfff]">
                <Image
                  src={benefit.image}
                  alt={benefit.alt}
                  width={96}
                  height={96}
                  className="h-20 w-20 object-cover"
                />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#00418d]">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                {benefit.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="mt-14 text-center"
        >
          <h3 className="text-2xl font-bold">Join the Talent Revolution</h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="mt-7 inline-flex items-center justify-center rounded-md bg-[#f7d03e] px-8 py-3 font-medium text-[#272727] outline-none transition-colors hover:bg-[#f6c648] focus-visible:ring-2 focus-visible:ring-white"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
