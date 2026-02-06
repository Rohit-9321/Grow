"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const officeImage = "/image/office1.jpeg";

export default function OurOffice() {
  return (
    <section className="bg-[#EAE4DC] text-[#1F3A1F] py-[10vw] lg:py-[6vw]">
      <div className="w-full px-[6vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[6vw] lg:gap-[3vw] items-center">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative w-full aspect-square rounded-[2vw] lg:rounded-[1vw] overflow-hidden border-2 border-[#1F3A1F] bg-[#f5f5f0]"
          >
            <Image src={officeImage} alt="Office space" fill className="object-cover" />
          </motion.div>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-[7vw] lg:text-[3.5vw] font-semibold leading-[1.2] mb-[4vw] lg:mb-[2vw]"
            >
              A Calm Space for Healing
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-[3.8vw] lg:text-[1.1vw] leading-[1.7] mb-[3.5vw] lg:mb-[1.5vw]"
            >
              Our office is designed to feel warm, quiet, and welcoming — a place where you can slow down and feel at ease. From the moment you arrive, the space is intentionally arranged to promote comfort, privacy, and a sense of safety.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-[3.8vw] lg:text-[1.1vw] leading-[1.7] mb-[3.5vw] lg:mb-[1.5vw]"
            >
              Soft lighting, natural textures, and thoughtfully arranged seating create an environment that supports open conversation and reflection. Whether you're visiting for in-person sessions or beginning your therapy journey through hybrid support, this space is here for you.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-[3.8vw] lg:text-[1.1vw] leading-[1.7]"
            >
              Located in Santa Monica, California, my office is a private, peaceful sanctuary designed to support your healing journey. Whether you prefer in-person sessions or secure telehealth from anywhere in California, you'll receive the same compassionate, professional care.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
