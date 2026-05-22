"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";
import { MuseoModerno } from "next/font/google";


 
const content = [
  {
    title: "Learn from Expert Mentors",
    description:
      "Get guidance from experienced music instructors and industry professionals. Improve your vocal skills, master instruments, and understand music theory with easy-to-follow lessons designed for beginners and advanced learners alike.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--purple-500),var(--pink-500))] text-white">
        Expert Mentors
      </div>
    ),
  },
  {
    title: "Live Music Classes",
    description:
      "Attend interactive live sessions where you can practice, ask questions, and receive real-time feedback from teachers. Stay connected with fellow learners and experience classroom-style learning from anywhere.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="/music-class.webp"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="live music class"
        />
      </div>
    ),
  },
  {
    title: "Practice with Real Instruments",
    description:
      "Build confidence by practicing with guitars, keyboards, drums, and more. Our lessons focus on practical learning so you can improve rhythm, coordination, and musical creativity step by step.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--blue-500),var(--cyan-500))] text-white">
        Real Instruments
      </div>
    ),
  },
  {
    title: "Perform & Showcase Talent",
    description:
      "Participate in student performances, online showcases, and music events to boost your confidence and stage presence. Share your talent with the community and grow as a confident musician.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--red-500))] text-white">
        Showcase Talent
      </div>
    ),
  },
];
const WhyChooseUs = () => {
  return (
    <div>
        <StickyScroll content={content} />
    </div>
  )
}

export default WhyChooseUs