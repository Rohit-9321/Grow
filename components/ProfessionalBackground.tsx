"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const backgroundItems = [
  {
    title: "Education",
    content: "Doctor of Psychology (PsyD) in Clinical Psychology, Widener University. Bachelor of Science in Psychology, University of California, Berkeley."
  },
  {
    title: "Licensure & Credentials",
    content: "Licensed Clinical Psychologist (PsyD), State of California. California License No. 123456. Certified in EMDR (Eye Movement Desensitization and Reprocessing) and Trauma-Focused Cognitive Behavioral Therapy."
  },
  {
    title: "Specializations",
    content: "Anxiety disorders and panic attacks • Trauma and PTSD (EMDR specialist) • Burnout and high-performance stress • Mindfulness-based interventions • Cognitive Behavioral Therapy (CBT) • Professional development and life transitions"
  }
];

export default function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#EAE4DC] text-[#1F3A1F] py-[10vw] md:py-[8vw] lg:py-[6vw]">
      <div className="max-w-[1200px] mx-auto px-[6vw]">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-[7vw] md:text-[4vw] lg:text-[3.6vw] font-semibold text-center mb-[6vw] md:mb-[4vw] lg:mb-[3vw]"
        >
          My Professional Background
        </motion.h2>

        {/* Accordion */}
        <div className="max-w-full md:max-w-[900px] lg:max-w-[800px] mx-auto border-t border-[#1F3A1F]">
          {backgroundItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="border-b border-[#1F3A1F] group"
            >
              <button
                type="button"
                onClick={() => toggleItem(index)}
                aria-expanded={openIndex === index}
                aria-controls={`background-content-${index}`}
                className="w-full list-none cursor-pointer flex items-center justify-between py-[3.5vw] md:py-[2vw] lg:py-[1.5vw] text-[4.2vw] md:text-[2vw] lg:text-[1.8vw] font-medium hover:opacity-70 transition"
              >
                <span>{item.title}</span>
                <span className="text-[4.5vw] md:text-[2.2vw] lg:text-[2vw] leading-none">
                  {openIndex === index ? "-" : "+"}
                </span>
              </button>
              {item.content ? (
                <div
                  id={`background-content-${index}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <div className="pb-[3.5vw] md:pb-[2vw] lg:pb-[1.5vw] text-[3.6vw] md:text-[1.4vw] lg:text-[1.05vw] leading-[1.6]">
                    {item.content}
                  </div>
                </div>
              ) : null}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
