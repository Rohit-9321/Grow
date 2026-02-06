"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-[#EAE4DC] text-[#1F3A1F] w-full flex flex-col lg:flex-row items-center lg:items-center min-h-[105vh] md:min-h-[110vh] lg:min-h-[115vh] pt-20 md:pt-24 lg:pt-28">
      {/* Image - Flexible sizing */}
      <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-start pt-[8vw] lg:pt-0 lg:pl-[6vw]">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative w-full h-full w-[min(70vw,420px)] h-[min(90vw,520px)] lg:w-[550px] lg:h-[750px] rounded-t-full overflow-hidden"
        >
          <Image
            src="/image/Hero.jpeg"
            alt="Therapy"
            fill
            className="object-cover object-center"
          />
        </motion.div>
      </div>

      {/* Text Section - Flexible sizing */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-[6vw] py-[8vw] lg:py-0 lg:pr-[8vw]">
        <div className="text-center lg:text-left max-w-[560px]">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full text-[6.5vw] lg:text-[70px] leading-[1.2] lg:leading-[1.15] font-semibold"
          >
            Anxiety & trauma therapy in Santa Monica
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full text-[3.8vw] lg:text-[1.2vw] leading-[1.5]"
          >
            Dr. Maya Reynolds, Licensed Psychologist | In-person & Telehealth
          </motion.p>

          {/* Button */}
          <motion.button
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ scale: 1.03 }}
            className="px-[5vw] lg:px-[2.5vw] py-[2.8vw] lg:py-[1.2vw] border-2 border-[#1F3A1F] text-[3.2vw] lg:text-[0.95vw] uppercase tracking-[0.15em] hover:bg-[#1F3A1F] hover:text-white transition duration-300 flex items-center justify-center gap-[0.8vw] mt-[2vw] whitespace-nowrap"
          >
            Book a session →
          </motion.button>
        </div>
      </div>
    </section>
  );
}
