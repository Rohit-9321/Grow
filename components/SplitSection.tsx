"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function SplitSection() {
  const router = useRouter();

  const handleContactNavigation = () => {
    router.push("/contact");
  };

  return (
    <section className="bg-[#E7E2D8] text-[#2F4F3E]">
      <div className="w-full flex flex-col lg:flex-row">

        {/* Right Image Section - Mobile Top / Desktop 50% */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="w-full lg:w-1/2 h-[50vw] lg:h-[600px] relative order-first lg:order-last"
        >
          <Image
            src="/image/SplitSection.jpeg"
            alt="Split Section Image"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Left Text Section - Mobile Full / Desktop 50% */}
        <div className="w-full lg:w-1/2 flex flex-col bg-[#E7E2D8]">
          <div className="p-[6vw] pb-0 flex flex-col items-center lg:items-start justify-center flex-1">
            <div className="max-w-[100%] lg:max-w-[90%]">
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-[7vw] lg:text-[3.5vw] font-semibold leading-[1.2] mb-[4vw] lg:mb-[2vw] text-center lg:text-left text-[#2F4F3E]"
              >
                Mental health is health.
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-[3.8vw] lg:text-[1.1vw] leading-[1.6] mb-[2vw] lg:mb-[2vw] text-center lg:text-left text-[#2F4F3E]"
              >
                Therapy is not a sign of weakness—it's an act of self-love and strength. Whether you're navigating anxiety, processing trauma, or feeling overwhelmed by life's demands, I'm here to support you with evidence-based, compassionate care tailored to your unique needs.
              </motion.p>
            </div>
          </div>

          <div className="w-full border-t border-[#B8B0A5]"></div>

          {/* Get in Touch Button - Full Width */}
          <motion.button
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full h-[50px] lg:h-[75px] bg-[#E7E2D8] text-[#2F4F3E] text-[3.5vw] lg:text-[1.2vw] font-semibold uppercase tracking-[0.15em] hover:bg-[#1F3D2B] hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
            onClick={handleContactNavigation}
          >
            Get in Touch →
          </motion.button>
        </div>

      </div>
    </section>
  );
}
