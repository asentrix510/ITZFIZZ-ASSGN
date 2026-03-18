import React from 'react';
import Navbar from './components/NavbarZ';
import Hero from './components/Hero';

function App() {
  return (
    <main className="relative bg-white antialiased selection:bg-black selection:text-white">
    
      <Navbar />

      <Hero />

      <section className="relative h-screen w-full bg-[#0a0a0a] flex flex-col items-center justify-center text-white px-8">
        <div className="max-w-4xl text-center space-y-8">
          <h2 className="text-4xl md:text-7xl font-extralight tracking-tighter italic">
            Engineered for <span className="font-black text-zinc-500 uppercase">Pure Velocity.</span>
          </h2>
          <div className="h-[1px] w-24 bg-zinc-800 mx-auto"></div>
          <p className="text-zinc-500 uppercase tracking-[0.5em] text-[10px] leading-relaxed">
            The intersection of luxury and aerodynamics. <br /> Built for those who don't follow.
          </p>
        </div>
      </section>

      <footer className="h-[40vh] bg-white flex items-center justify-center border-t border-zinc-100">
        <p className="text-[9px] uppercase tracking-[0.4em] text-zinc-400 font-bold">
          © 2026 ITZFIZZ Automotive • Designed by Snehanshu
        </p>
      </footer>
    </main>
  );
}

export default App;