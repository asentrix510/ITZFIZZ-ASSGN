import React from 'react';

const Stats = () => {
  const statData = [
    { value: "98%", label: "Efficiency", sub: "Optimized Power" },
    { value: "2.4s", label: "Acceleration", sub: "0 - 100 KM/H" },
    { value: "100%", label: "Control", sub: "Precision Handling" },
  ];

  return (
    <div className="flex flex-wrap justify-between w-full max-w-6xl mx-auto px-6">
      {statData.map((item, index) => (
        <div
          key={index}
          className="stat-box flex flex-col items-start min-w-[150px] mb-8 md:mb-0"
        >
          <span className="text-5xl md:text-6xl font-black italic tracking-tighter text-gray-900">
            {item.value}
          </span>
          <div className="mt-2">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-900">
              {item.label}
            </p>
            <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">
              {item.sub}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;