import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Navbar = () => {
  const navRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from('.nav-logo', {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
    })
    .from('.nav-link', {
      y: -20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    }, "-=0.6")
    .from('.nav-btn', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
    }, "-=0.4");
  }, { scope: navRef });

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-white/5 border-b border-white/10">
      
      <div className="nav-logo text-xl font-black tracking-tighter text-gray-900 cursor-pointer">
        ITZ<span className="text-gray-400">FIZZ</span>
      </div>

      <div className="hidden md:flex space-x-12">
        {['Models', 'Technology', 'Experience', 'Store'].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="nav-link text-[10px] uppercase tracking-[0.3em] font-bold text-gray-800 hover:text-black transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      <button className="nav-btn px-6 py-2 border border-black text-[10px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-all duration-500">
        Book a Test Drive
      </button>
    </nav>
  );
};

export default Navbar;