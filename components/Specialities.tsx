"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Specialities() {
  const specialties = [
    {
      id: 1,
      title: "Anxiety & Panic Disorder",
      description: "Break free from anxiety and panic attacks. Using evidence-based techniques like CBT and mindfulness, I help you regain control and find lasting calm.",
      image: "/image/Anxiety & Panic Disorder.jpeg"
    },
    {
      id: 2,
      title: "Trauma & EMDR Therapy",
      description: "Heal from past trauma with EMDR and trauma-focused therapy. I provide a safe, compassionate space to process difficult experiences and move forward.",
      image: "/image/Trauma & EMDR Therapy.jpeg"
    },
    {
      id: 3,
      title: "Burnout & High-Performance Stress",
      description: "Achieve sustainable success without sacrificing your wellbeing. I help high-achievers manage stress, prevent burnout, and build emotional resilience.",
      image: "/image/Burnout & High-Performance Stress.jpeg"
    }
  ];

  return (
    <section className="bg-[#EAE4DC] text-[#1F3A1F] py-[10vw] lg:py-[6vw]">
      <div className="w-full px-[6vw]">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-[7vw] lg:text-[3.5vw] font-semibold text-center mb-[8vw] lg:mb-[4vw]"
        >
          My Specialties
        </motion.h2>

        {/* 3-Column Grid - Keep 3 cols until very small screens */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[4vw] sm:gap-[1.5vw]">
          {specialties.map((specialty, index) => (
            <motion.div
              key={specialty.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="border-2 border-[#1F3A1F] bg-[#f5f5f0] p-[5vw] sm:p-[1.5vw] flex flex-col h-full"
            >
              {/* Title */}
              <h3 className="text-[5vw] sm:text-[1.2vw] font-semibold mb-[3vw] sm:mb-[1vw] text-[#1F3A1F]">
                {specialty.title}
              </h3>

              {/* Description */}
              <p className="text-[3.5vw] sm:text-[0.8vw] leading-[1.6] mb-[5vw] sm:mb-[1.5vw] flex-1 text-[#1F3A1F]">
                {specialty.description}
              </p>

              {/* Circular Image */}
              <div className="w-full h-[auto] relative mx-auto flex justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative w-[50vw] sm:w-[18vw] h-[50vw] sm:h-[18vw] rounded-full overflow-hidden flex-shrink-0"
                >
                  <Image
                    src={specialty.image}
                    alt={specialty.title}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
