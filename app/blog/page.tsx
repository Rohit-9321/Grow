'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BlogPage() {
  return (
    <>
      <Navbar />
      
      <main className=" bg-[#EAE4DC]  text-[#1F3A1F]">
        {/* Hero Section - Flexible Layout */}
        <section className="w-full flex flex-col lg:flex-row items-center lg:items-center min-h-[105vh] md:min-h-[110vh] lg:min-h-[115vh] pt-20 md:pt-24 lg:pt-28">
          {/* Image - Flexible sizing */}
          <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-start pt-[8vw] lg:pt-0 lg:pl-[6vw]">
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative w-[min(70vw,420px)] h-[min(90vw,520px)] lg:w-[550px] lg:h-[750px] rounded-t-full overflow-hidden"
            >
              <Image
                src="/image/Dr. Maya Reynolds.png"
                alt="Blog"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Text Section - Flexible sizing */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center px-[6vw] py-[8vw] lg:py-0 lg:pr-[8vw]">
            <div className="text-center lg:text-left max-w-[560px]">
              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-[8vw] sm:text-[6vw] lg:text-[3.6vw] font-semibold leading-[1.15] mb-[2.5vw]"
              >
                Mental Health Insights
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-[3.5vw] sm:text-[2.4vw] lg:text-[1.1vw] leading-[1.7] mb-[2.5vw]"
              >
                Practical strategies and compassionate insights for managing anxiety, trauma, and burnout in modern life.
              </motion.p>

              {/* Closing Text */}
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-[3.6vw] sm:text-[2.6vw] lg:text-[1.1vw] font-medium"
              >
                Glad you're here.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className="w-full px-[6vw] py-[8vw]">
          <div className="max-w-[1200px] mx-auto">
            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[4vw] lg:gap-[3vw]">
              
              {/* Blog Post Card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -6 }}
                className="flex flex-col"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative w-full h-[45vw] lg:h-[28vw] rounded-lg overflow-hidden mb-[4vw] lg:mb-[2vw]"
                >
                  <Image
                    src="/image/Understanding Anxiety Triggers.jpeg"
                    alt="Understanding Anxiety Triggers"
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <p className="text-[3.5vw] lg:text-[0.95vw] text-[#1F3A1F] mb-[1.5vw]">January 15, 2024</p>
                  <h3 className="text-[6vw] lg:text-[2.2vw] font-semibold text-[#1F3A1F] mb-[2.5vw] lg:mb-[1.5vw] leading-[1.2]">Understanding Anxiety Triggers</h3>
                  <a href="#" className="text-[3.8vw] lg:text-[1vw] text-[#1F3A1F] underline hover:opacity-70 transition-opacity w-fit">
                    Read More
                  </a>
                </div>
              </motion.div>

              {/* Blog Post Card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -6 }}
                className="flex flex-col"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative w-full h-[45vw] lg:h-[28vw] rounded-lg overflow-hidden mb-[4vw] lg:mb-[2vw]"
                >
                  <Image
                    src="/image/EMDR Therapy.jpeg"
                    alt="EMDR Therapy: What It Is & How It Works"
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <p className="text-[3.5vw] lg:text-[0.95vw] text-[#1F3A1F] mb-[1.5vw]">January 8, 2024</p>
                  <h3 className="text-[6vw] lg:text-[2.2vw] font-semibold text-[#1F3A1F] mb-[2.5vw] lg:mb-[1.5vw] leading-[1.2]">EMDR Therapy: What It Is & How It Works</h3>
                  <a href="#" className="text-[3.8vw] lg:text-[1vw] text-[#1F3A1F] underline hover:opacity-70 transition-opacity w-fit">
                    Read More
                  </a>
                </div>
              </motion.div>

              {/* Blog Post Card 3 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -6 }}
                className="flex flex-col"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative w-full h-[45vw] lg:h-[28vw] rounded-lg overflow-hidden mb-[4vw] lg:mb-[2vw]"
                >
                  <Image
                    src="/image/Burnout Prevention.jpeg"
                    alt="Burnout Prevention: Taking Care of Yourself First"
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <p className="text-[3.5vw] lg:text-[0.95vw] text-[#1F3A1F] mb-[1.5vw]">December 28, 2023</p>
                  <h3 className="text-[6vw] lg:text-[2.2vw] font-semibold text-[#1F3A1F] mb-[2.5vw] lg:mb-[1.5vw] leading-[1.2]">Burnout Prevention: Taking Care of Yourself First</h3>
                  <a href="#" className="text-[3.8vw] lg:text-[1vw] text-[#1F3A1F] underline hover:opacity-70 transition-opacity w-fit">
                    Read More
                  </a>
                </div>
              </motion.div>

              {/* Blog Post Card 4 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -6 }}
                className="flex flex-col"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative w-full h-[45vw] lg:h-[28vw] rounded-lg overflow-hidden mb-[4vw] lg:mb-[2vw]"
                >
                  <Image
                    src="/image/The Power of Mindfulness.jpeg"
                    alt="The Power of Mindfulness in Therapy"
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <p className="text-[3.5vw] lg:text-[0.95vw] text-[#1F3A1F] mb-[1.5vw]">December 20, 2023</p>
                  <h3 className="text-[6vw] lg:text-[2.2vw] font-semibold text-[#1F3A1F] mb-[2.5vw] lg:mb-[1.5vw] leading-[1.2]">The Power of Mindfulness in Therapy</h3>
                  <a href="#" className="text-[3.8vw] lg:text-[1vw] text-[#1F3A1F] underline hover:opacity-70 transition-opacity w-fit">
                    Read More
                  </a>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Subscribe Section */}
        <section className="w-full bg-[#8B9D5A] py-[10vw] lg:py-[6vw] px-[6vw]">
          <div className="max-w-[1100px] mx-auto">
            <div className="border-2 border-white py-[10vw] lg:py-[6vw] px-[8vw] lg:px-[10vw] flex flex-col items-center">
              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-[8vw] lg:text-[3.5vw] font-semibold text-white mb-[4vw] lg:mb-[2vw] text-center"
              >
                Subscribe
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-[3.8vw] lg:text-[1.15vw] text-white mb-[6vw] lg:mb-[3vw] text-center max-w-[600px]"
              >
                Sign up with your email address to receive news and updates.
              </motion.p>

              {/* Form */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: true, margin: "-100px" }}
                className="w-full max-w-[700px] flex flex-col lg:flex-row items-center gap-[3vw] lg:gap-[2vw] mb-[6vw] lg:mb-[3vw]"
              >
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full lg:flex-1 px-[4vw] lg:px-[1.5vw] py-[3.5vw] lg:py-[1.2vw] text-[3.5vw] lg:text-[1vw] bg-white text-[#1F3A1F] placeholder:text-gray-400 outline-none"
                />
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  className="w-full lg:w-auto px-[8vw] lg:px-[3vw] py-[3.5vw] lg:py-[1.2vw] border-2 border-white text-white text-[3.8vw] lg:text-[1vw] font-medium hover:bg-white hover:text-[#8B9D5A] transition-colors"
                >
                  SIGN UP
                </motion.button>
              </motion.div>

              {/* Privacy Text */}
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: true, margin: "-100px" }}
                className="text-[3.5vw] lg:text-[1vw] text-white text-center"
              >
                We respect your privacy.
              </motion.p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
