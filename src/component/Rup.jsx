import React from 'react';
import { RxTrackNext } from "react-icons/rx";
import { FaRupeeSign } from "react-icons/fa";

const Rup = () => {
  const cards = [
    { title: "Find", rate: "Media Rate" },
    { title: "Plan", rate: "Media Spend" },
    { title: "Buy", rate: "Media Sport" },
  ];

  return (
    <div className="flex flex-wrap gap-8 justify-center mt-10">
      {cards.map((card, index) => (
        <div
          key={index}
          className="relative bg-[#1f2533] h-28 w-64 text-white p-4 rounded-xl
                     border border-gray-700 border-b-[6px] border-b-[#289697]
                     shadow-[0_12px_30px_rgba(40,150,151,0.45)]
                     transition-all duration-300 transform hover:scale-105
                     hover:bg-gradient-to-r hover:from-[#2ea3a3] hover:to-[#289697]">
          <h1 className="font-bold text-2xl">{card.title}</h1>
          <h3 className="flex items-center gap-2 mt-2">
            {card.rate}
            <RxTrackNext className="bg-white text-black rounded-full p-1" />
          </h3>

          <div
            className="absolute font-bold text-3xl top-0 right-0 bg-[#296771] w-16 h-12
                          rounded-tr-xl flex items-center justify-center shadow-md">
            <FaRupeeSign />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Rup;
