"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function SplitOne() {
  const router = useRouter();

  const handleContactNavigation = () => {
    router.push("/contact");
  };

  return (
    <section className="w-full flex flex-col md:flex-row bg-[#E6F2FB]">
      {/* Left Image - Mobile Top / Tablet+ 50% */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="w-full md:w-1/2 relative h-[60vw] md:h-auto md:min-h-[700px]"
      >
        <Image
          src="/image/Splitone.jpeg"
          alt="Therapy"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Right Text Section - Mobile Full / Tablet+ 50% */}
      <div className="w-full md:w-1/2 bg-[#E6F2FB] text-[#2F3E34] flex flex-col">
        <div className="p-[6vw] md:p-[4vw] lg:p-[6vw] flex flex-col justify-center flex-1">
          <div className="max-w-full md:max-w-[95%]">
            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-[7vw] md:text-[3.2vw] lg:text-[3.5vw] font-semibold leading-[1.2] mb-[4vw] md:mb-[2vw]"
            >
              You don't have to do this all <em className="italic font-normal">alone.</em>
            </motion.h2>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-[3.8vw] md:text-[1.5vw] lg:text-[1.1vw] mb-[3vw] md:mb-[1.5vw] font-medium"
            >
              If you are facing any of these, there's hope:
            </motion.p>

            {/* Bullet List */}
            <motion.ul
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-[2.5vw] md:space-y-[1.2vw] mb-[4vw] md:mb-[2vw] text-[3.5vw] md:text-[1.3vw] lg:text-[1vw]"
            >
              <li>• Anxiety, panic attacks, or chronic worry</li>
              <li>• Unresolved trauma or PTSD symptoms</li>
              <li>• Burnout or overwhelming work stress</li>
              <li>• Difficulty managing emotions or relationships</li>
              <li>• A sense of being stuck or unfulfilled</li>
            </motion.ul>

            {/* Closing Text */}
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-[3.8vw] md:text-[1.4vw] lg:text-[1.1vw]"
            >
              With empathy and guidance, we'll work together to navigate the challenges life throws your way.
            </motion.p>
          </div>
        </div>

        <div className="w-full border-t border-slate-400"></div>

        {/* Work With Me Button - Full Width */}
        <motion.button
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
          viewport={{ once: true, margin: "-100px" }}
          className="w-full h-[56px] md:h-[70px] lg:h-[80px] bg-[#E6F2FB] text-[#2F3E34] text-[3.4vw] md:text-[1.4vw] lg:text-[1.2vw] font-semibold uppercase tracking-[0.15em] hover:bg-[#2F4F3E] hover:text-white transition duration-300 flex items-center justify-center gap-2"
          onClick={handleContactNavigation}
        >
          Work with me →
        </motion.button>
      </div>
    </section>
  );
}
