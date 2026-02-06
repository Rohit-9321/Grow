"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="w-full flex flex-col md:flex-row bg-[#EAE4DC]">
      {/* Images Section - Mobile Top / Tablet+ Right */}
      <div className="w-full md:w-1/2 relative h-[95vw] md:h-auto md:min-h-[600px] flex items-center justify-center md:pr-[24px] lg:pr-[80px] order-first md:order-last">
        {/* Image Stack Wrapper */}
        <div className="relative">
          {/* Large Arch Image */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative w-[65vw] h-[85vw] md:w-[28vw] md:h-[38vw] lg:w-[450px] lg:h-[600px] rounded-t-full overflow-hidden"
          >
            <Image
              src="/image/Dr. Maya Reynolds.png"
              alt="Lilac flowers"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Small Circular Image - Anchored to Arch */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="absolute bottom-0 right-0 translate-x-[18%] translate-y-[18%] md:translate-x-[20%] md:translate-y-[20%] w-[50vw] h-[50vw] md:w-[18vw] md:h-[18vw] lg:w-[320px] lg:h-[320px] rounded-full overflow-hidden border-[#EAE4DC]"
          >
            <Image
              src="/image/About2.jpeg"
              alt="White flowers"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* Text Section - Mobile Bottom / Tablet+ Left */}
      <div className="w-full md:w-1/2 p-[8vw] md:p-[5vw] lg:p-[6vw] md:pl-[clamp(20px,6vw,100px)] flex flex-col justify-center order-last md:order-first">
        <div className="max-w-full md:max-w-[85%]">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-[7vw] md:text-[4vw] lg:text-[5vw] font-semibold leading-[1.2] mb-[4vw] md:mb-[2.5vw] text-[#1F3A1F]"
          >
            Hi, I'm Dr. Maya Reynolds.
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-[3.8vw] md:text-[1.6vw] lg:text-[1.1vw] leading-[1.6] mb-[6vw] md:mb-[3vw] text-[#1F3A1F]"
          >
            As a Licensed Clinical Psychologist, I specialize in helping high-achieving professionals manage anxiety, trauma, and burnout. I create a safe, confidential space where you can heal and build emotional resilience using evidence-based therapy methods including CBT, EMDR, and mindfulness techniques.
          </motion.p>
        </div>

        {/* Let's Chat Button */}
        <div className="max-w-full md:max-w-[85%] flex justify-center md:justify-start items-center">
          <motion.button
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ scale: 1.03 }}
            className="px-[6vw] md:px-[2.8vw] lg:px-[2.5vw] py-[2.5vw] md:py-[1.4vw] lg:py-[1.2vw] border-2 border-[#1F3A1F] text-[3.2vw] md:text-[1.4vw] lg:text-[0.95vw] uppercase tracking-[0.15em] hover:bg-[#1F3A1F] hover:text-white transition duration-300 text-[#1F3A1F]"
          >
            Schedule a session →
          </motion.button>
        </div>
      </div>

      
    </section>
  );
}
