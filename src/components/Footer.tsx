import React from 'react'

const Footer = () => {
  return (
    // <footer className='bg-black text-gray-400 py-12'>
    //     <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8'>
    //         <div></div>
    //         <div></div>
    //         <div></div>
    //         <div></div>
    //     </div>
    //     <p>@ 2024 Music School.All rights reserved</p>
    // </footer>

    <footer className="bg-black text-gray-400 py-12">
  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8">
    
    {/* Brand Info */}
    <div>
      <h2 className="text-white text-xl font-semibold mb-4">
        Music School
      </h2>
      <p className="text-sm leading-6">
        Learn music from expert instructors and improve your skills
        with live classes, workshops, and practical sessions.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h2 className="text-white text-lg font-semibold mb-4">
        Quick Links
      </h2>

      <ul className="space-y-2">
        <li>
          <a href="/" className="hover:text-white transition">
            Home
          </a>
        </li>
        <li>
          <a href="/courses" className="hover:text-white transition">
            Courses
          </a>
        </li>
        <li>
          <a href="/about" className="hover:text-white transition">
            About
          </a>
        </li>
        <li>
          <a href="/contact" className="hover:text-white transition">
            Contact
          </a>
        </li>
      </ul>
    </div>

    {/* Courses */}
    <div>
      <h2 className="text-white text-lg font-semibold mb-4">
        Popular Courses
      </h2>

      <ul className="space-y-2">
        <li>Guitar Basics</li>
        <li>Advanced Piano</li>
        <li>Vocal Training</li>
        <li>Music Production</li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h2 className="text-white text-lg font-semibold mb-4">
        Contact Us
      </h2>

      <ul className="space-y-2">
        <li>Email: support@musicschool.com</li>
        <li>Phone: +91 98765 43210</li>
        <li>Bhopal, Madhya Pradesh</li>
      </ul>
    </div>
  </div>

  <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
    <p>© 2024 Music School. All rights reserved.</p>
  </div>
</footer>
  )
}

export default Footer