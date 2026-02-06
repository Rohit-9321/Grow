"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const faqs = [
	{
		question: "What is your approach to therapy?",
		answer: "I use evidence-based approaches including Cognitive Behavioral Therapy (CBT), EMDR, and mindfulness-based techniques tailored to your unique needs. I create a safe, non-judgmental space where you can explore your thoughts and feelings at your own pace."
	},
	{
		question: "Do you offer telehealth sessions?",
		answer: "Yes! I offer both in-person sessions at my Santa Monica office and secure telehealth sessions for clients anywhere in California. Telehealth is a convenient option that provides the same quality care from the comfort of your home."
	},
	{
		question: "What conditions do you treat?",
		answer: "I specialize in anxiety disorders, panic attacks, trauma and PTSD, burnout, and high-performance stress. I also work with clients navigating life transitions, relationship challenges, and seeking personal growth and emotional resilience."
	},
	{
		question: "How long does therapy typically take?",
		answer: "The duration varies based on your individual needs and goals. Some clients benefit from short-term therapy (8-12 sessions), while others prefer ongoing support. We'll discuss your goals and timeline during our initial consultation."
	},
	{
		question: "What is your cancellation policy?",
		answer: "I require 48-hour notice for cancellations. Cancellations made with less notice may be subject to a session fee. I understand that emergencies happen, so we can discuss any special circumstances."
	}
];

export default function FAQ() {
	const [openIndex, setOpenIndex] = useState<number | null>(null);

	const toggleItem = (index: number) => {
		setOpenIndex(openIndex === index ? null : index);
	};

	return (
		<section className="bg-[#EAE4DC] text-[#1F3A1F] py-[10vw] md:py-[8vw] lg:py-[100px]">
			<div className="w-full flex flex-col md:flex-row">
				{/* Left Image - Mobile Top / Desktop 50% */}
				<div className="w-full md:w-1/2 flex items-center justify-center p-[6vw] md:p-[4vw]">
					<motion.div
						initial={{ opacity: 0, y: 50, scale: 0.98 }}
						whileInView={{ opacity: 1, y: 0, scale: 1 }}
						transition={{ duration: 0.9, ease: "easeOut" }}
						viewport={{ once: true, margin: "-100px" }}
						className="relative w-[28vw] h-[36vw] md:w-[24vw] md:h-[32vw] lg:w-[420px] lg:h-[560px] rounded-t-full overflow-hidden"
					>
						<Image
							src="/image/faq.jpg"
							alt="FAQ flowers"
							fill
							className="object-cover"
						/>
					</motion.div>
				</div>

				{/* Right Accordion - Mobile Full / Desktop 50% */}
				<div className="w-full md:w-1/2 flex flex-col justify-center px-[6vw] md:pr-[6vw]">
					<motion.h2
						initial={{ opacity: 0, y: 40 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, ease: "easeOut" }}
						viewport={{ once: true, margin: "-100px" }}
						className="text-[7vw] md:text-[3vw] font-semibold mb-[4vw] md:mb-[2.5vw]"
					>
						FAQs
					</motion.h2>

					<div className="border-t border-[#1F3A1F] mt-[2vw] md:mt-[3vw]">
						{faqs.map((item, index) => (
							<motion.div
								key={item.question}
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
									aria-controls={`faq-content-${index}`}
									className="w-full list-none cursor-pointer flex items-center gap-[3vw] md:gap-[1.5vw] py-[3vw] md:py-[1.2vw] text-[4vw] md:text-[2vw] font-medium"
								>
									<span className="text-[4vw] md:text-[2vw] leading-none">
										{openIndex === index ? "-" : "+"}
									</span>
									<span>{item.question}</span>
								</button>
								{item.answer ? (
									<div
										id={`faq-content-${index}`}
										className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
									>
										<div className="pb-[4vw] md:pb-[1.5vw] pl-[6vw] md:pl-[3.5vw] text-[3.6vw] md:text-[1.05vw] leading-[1.6]">
											{item.answer}
										</div>
									</div>
								) : null}
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
