import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Stats from './Stats';
import carImage from '../assets/thumb-1920-998248-removebg-preview (1).png';

gsap.registerPlugin(ScrollTrigger);

const HERO_TEXT = "WELCOME ITZFIZZ";

const Hero = () => {
  const container = useRef();
  const carRef = useRef();
  const statsRef = useRef();

  useGSAP(() => {
    const letterDuration = 0.8;
    const staggerAmount = 0.08;
    const totalDuration = letterDuration + (HERO_TEXT.length - 1) * staggerAmount;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "+=150%",
        scrub: 1.5,
        pin: true,
        anticipatePin: 1,
      }
    });

    tl.from(".hero-letter", {
      opacity: 0,
      y: 50,
      duration: letterDuration,
      stagger: staggerAmount,
      ease: "power2.out",
    }, 0);

    tl.to(carRef.current, {
      x: () => window.innerWidth * 1.3 - carRef.current.offsetWidth,
      rotate: 2,
      scale: 1.1,
      ease: "none",
      duration: totalDuration,
    }, 0);

    tl.from(".stat-box", {
      opacity: 0,
      y: 30,
      duration: totalDuration * 0.4,
      stagger: totalDuration * 0.15,
      ease: "power2.out",
    }, totalDuration * 0.5);

  }, { scope: container });

  return (
    <section
      ref={container}
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-white"
    >
      <div className="z-0 text-center select-none px-4">
        <h1 className="text-5xl md:text-8xl font-black tracking-widest-extra text-gray-900 uppercase leading-tight">
          {HERO_TEXT.split("").map((char, i) => (
            <span key={i} className="hero-letter inline-block">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
      </div>

      <div
        ref={carRef}
        className="absolute left-[-30%] top-[40%] w-[70%] md:w-[50%] z-20 will-change-transform"
      >
        <img
          src={carImage}
          alt="Sports Car"
          className="w-full h-auto drop-shadow-2xl"
        />
      </div>

      <div ref={statsRef} className="absolute bottom-10 w-full z-10">
        <Stats />
      </div>
    </section>
  );
};

export default Hero;