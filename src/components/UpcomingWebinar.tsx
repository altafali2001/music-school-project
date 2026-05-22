'use client'
import { HoverEffect } from "./ui/card-hover-effect";

import Link from "next/link"
const UpcomingWebinar = () => {

    const webinars = [
  {
    title: "Mastering Guitar Basics",
    description:
      "Learn chords, strumming patterns, and finger exercises with step-by-step guidance from professional guitar instructors.",
    link: "/webinars/mastering-guitar-basics",
  },
  {
    title: "Vocal Training for Beginners",
    description:
      "Improve your voice control, breathing techniques, and singing confidence through interactive live sessions.",
    link: "/webinars/vocal-training-beginners",
  },
  {
    title: "Music Production Essentials",
    description:
      "Discover the fundamentals of music production, mixing, and beat creation using modern digital tools.",
    link: "/webinars/music-production-essentials",
  },
  {
    title: "Piano & Keyboard Workshop",
    description:
      "Understand scales, hand coordination, and melody creation with practical keyboard demonstrations.",
    link: "/webinars/piano-keyboard-workshop",
  },
  {
    title: "Stage Performance & Confidence",
    description:
      "Build stage presence, overcome performance anxiety, and learn techniques used by professional performers.",
    link: "/webinars/stage-performance-confidence",
  },
];
  return (
    <div className='p-12 bg-gray-900'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
            <div className='text-center'>
                <h2 className="text-base text-teal-600 font-semibold tracking-wide">FEATURED</h2>
                <p className="mt-2 text-3xl leading-8 font-extracking-tight text-white sm:text-4xl">Enhance Your Musical Journey</p>
            </div>
            <div className='mt-10'>
                <HoverEffect  items={webinars.map(webinars=>(
                    {
                        title:webinars.title,
                        description:webinars.description,
                        link:'/'
                    }
                ))}/>
            </div>
            <div className='mt-10 text-center'>
                 <Link href={"/"}
            className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200">
             View All Webinars
            </Link>
            </div>
        </div>

    </div>
  )
}

export default UpcomingWebinar