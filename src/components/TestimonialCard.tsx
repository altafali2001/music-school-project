"use client";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { cn } from "@/lib/utils";
import React from "react";
const testimonials = [
  {
    quote:
      "This music school completely changed the way I learn guitar. The live classes and supportive mentors made practicing fun and easy.",
    name: "Aarav Sharma",
    title: "Guitar Student",
  },
  {
    quote:
      "I always wanted to improve my singing skills, and the vocal training sessions here helped me gain confidence and perform better.",
    name: "Priya Verma",
    title: "Vocal Training Student",
  },
  {
    quote:
      "The instructors explain music theory in such a simple way. I can now play keyboard pieces that I once thought were impossible.",
    name: "Rohan Mehta",
    title: "Keyboard Learner",
  },
  {
    quote:
      "The real-time feedback during classes helped me improve faster. It feels like learning in a professional music academy from home.",
    name: "Sneha Patel",
    title: "Online Music Student",
  },
  {
    quote:
      "From beginner lessons to advanced practice sessions, every class is engaging and practical. I truly enjoy learning here every week.",
    name: "Kabir Khan",
    title: "Drums Student",
  },
];

const TestimonialCard = () => {
  return (
    <div className="h-[40rem] w-full dark:bg-black dark:bg-grid-white/[0.2] relative flex flex-col items-center justify-center overflow-hidden">
        <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />

        <h2 className="text-3xl font-bold text-center mb-8 z-10">Hear our Harmony: Voices of success</h2>
        <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-6">
          <div className="w-full max-w-6xl">
             <InfiniteMovingCards
               items={testimonials}
               direction="right"
                speed="slow"
               />
            </div>
        </div>
    </div>
  )
}

export default TestimonialCard