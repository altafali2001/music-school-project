"use client";
import React from "react";
import { AnimatedTooltip } from "./ui/animated-tooltip";
import { WavyBackground } from './ui/wavy-background'

const Instructors = () => {

    const instructors = [
  {
    id: 1,
    name: "Arjun Mehra",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    designation: "Guitar Instructor",
  },
  {
    id: 2,
    name: "Priya Kapoor",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    designation: "Vocal Coach",
  },
  {
    id: 3,
    name: "Rahul Verma",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    designation: "Piano Instructor",
  },
  {
    id: 4,
    name: "Sneha Iyer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    designation: "Music Theory Expert",
  },
  {
    id: 5,
    name: "Kabir Singh",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    designation: "Drums Instructor",
  },
  {
    id: 6,
    name: "Ayesha Khan",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    designation: "Music Production Mentor",
  },
];
  return (
    <div className='relative h-[40rem] overflow-hidden flex items-center justify-center'>
        <WavyBackground className='w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full' >
            <h2 className="text-2xl ms:text-4xl lg:text-7xl text-white font-bold text-center mb-8">Meet Our Instructor</h2>
            <p className="taxt-base ms:text-lg text-white text-center mb-4">Discover the talented professional who will guid your musical journey
            </p>

            <div className='flex flex-row items-center mb-10 w-full justify-center '>
                <AnimatedTooltip items={instructors}/>
            </div>
        </WavyBackground>
    </div>
  )
}

export default Instructors