"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#EAE4DC] text-[#1F3A1F]">
      {/* Main Footer Content */}
      <div className="px-[6vw] py-[8vw] lg:py-[4vw]">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-[6vw] lg:gap-[4vw] mb-[6vw] lg:mb-[4vw] text-center lg:text-left">
          {/* Column 1: Logo & Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="text-[6vw] lg:text-[2.2vw] font-semibold mb-[3vw] lg:mb-[2vw]">
              Dr. Maya Reynolds, PsyD
            </h3>
            <p className="text-[3.5vw] lg:text-[1vw] leading-[1.8] mb-[2vw] lg:mb-[1.5vw]">
              123th Street 45 W<br />
              Santa Monica, CA 90401
            </p>
            <p className="text-[3.5vw] lg:text-[1vw] mb-[1vw]">
              <a href="mailto:maya@therapysantamonica.com" className="underline hover:opacity-70">
                maya@therapysantamonica.com
              </a>
            </p>
            <p className="text-[3.5vw] lg:text-[1vw]">
              (310) 555-0147
            </p>
          </motion.div>

          {/* Column 2: Hours */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h4 className="text-[5.5vw] lg:text-[1.8vw] font-medium mb-[2vw] lg:mb-[1.5vw]">
              Hours
            </h4>
            <p className="text-[3.5vw] lg:text-[1vw] leading-[1.8]">
              Monday – Friday<br />
              10am – 6pm
            </p>
          </motion.div>

          {/* Column 3: Empty */}
          <div className="hidden lg:block"></div>

          {/* Column 4: Find (Navigation) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h4 className="text-[5.5vw] lg:text-[1.8vw] font-medium mb-[2vw] lg:mb-[1.5vw]">
              Find
            </h4>
            <ul className="space-y-[1.5vw] lg:space-y-[0.8vw] text-[3.5vw] lg:text-[1vw]">
              <li>
                <a href="/" className="underline hover:opacity-70">
                  Home
                </a>
              </li>
              <li>
                <a href="/contact" className="underline hover:opacity-70">
                  Contact
                </a>
              </li>
              <li>
                <a href="/blog" className="underline hover:opacity-70">
                  Blog
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#1F3A1F]"></div>

      {/* Bottom Footer */}
      <div className="bg-[#D3D3D3] px-[6vw] py-[6vw] lg:py-[3vw] text-center space-y-[2.5vw] lg:space-y-[1.5vw]">
        {/* Footer Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col lg:flex-row justify-center gap-[2vw] flex-wrap text-[3.2vw] lg:text-[0.95vw]"
        >
          <a href="#" className="underline hover:opacity-70">
            Privacy & Cookies Policy
          </a>
          <a href="#" className="underline hover:opacity-70">
            Good Faith Estimate
          </a>
          <a href="#" className="underline hover:opacity-70">
            Website Terms & Conditions
          </a>
          <a href="#" className="underline hover:opacity-70">
            Disclaimer
          </a>
        </motion.div>

        {/* Credits */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-[3.2vw] lg:text-[0.95vw]"
        >
          Website Template Credits:{" "}
          <a href="#" className="underline hover:opacity-70">
            Go Bloom Creative
          </a>
        </motion.p>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-[3.2vw] lg:text-[0.95vw]"
        >
          All Rights Reserved © 2024 Your Business Name Here, LLC.
        </motion.p>
      </div>
    </footer>
  );
}
