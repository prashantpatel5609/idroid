import React from 'react';
import { RxTrackNext } from "react-icons/rx";
import { FaRupeeSign } from "react-icons/fa";
import Media from './Media';

const Rup = () => {
  const cards = [
    { title: "Find", rate: "Media Rate" },
    { title: "Plan", rate: "Media Spend" },
    { title: "Buy", rate: "Media Sport" },
  ];

  return (
    <div className='bg-[#21222e] relative p-8'>
    <div className="flex flex-wrap gap-8 justify-center pt-16">
      {cards.map((card, index) => (
        <div 
          key={index} 
          className='relative bg-[#1f2533] h-28 w-64 text-white p-4 rounded-xl 
                     border border-gray-700 border-b-[6px] border-b-[#289697]
                     shadow-[0_12px_30px_rgba(40,150,151,0.45)] 
                     transition-all duration-300 transform hover:scale-105
                     hover:bg-gradient-to-r hover:from-[#2ea3a3] hover:to-[#289697]'
        >
          <h1 className='font-bold text-2xl'>{card.title}</h1>
          <h3 className='flex items-center gap-2 mt-2'>
            {card.rate} 
            <RxTrackNext className='bg-white text-black rounded-full p-1'/>
          </h3>

          <div className='absolute font-bold text-3xl top-0 right-0 bg-[#296771] w-16 h-12 
                          rounded-tr-xl flex items-center justify-center shadow-md'>
            <FaRupeeSign/>
          </div>
        </div>
      ))}


      <div>
      
      </div>
      
    </div>
    <h1 className='absolute mt-16 left-1/2 
                 -translate-x-1/2 -translate-y-1/2 
                 text-white font-bold text-4xl'>Browse By Media</h1>
    <Media/>
    <div className='w-full h-52 px-24'>
    <div className=' w-full h-full bg-[#279192] px-12  flex gap-20 rounded-2xl '>
      <div className='w-3/4 pt-12'>
        <h1 className='text-white text-xl font-bold'>Become a Agency Partner</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Et eius reprehenderit voluptatum sunt laborum vel ullam ipsum pariatur iusto, soluta adipisci modi quo fugiat magni, necessitatibus ratione atque exercitationem aspernatur?</p>
        <button className='rounded-xl bg-[#00ff27] p-2 px-8 text-white font-bold mt-4'>Join Now</button>
      </div>
      <div className='h-full '> <img  className='h-52 w-52' src="https://w7.pngwing.com/pngs/200/811/png-transparent-technology-high-tech-building-resource-tecnologia-computer-network-electronics-innovation-thumbnail.png" alt="" /></div>

    </div>
    </div>
    </div>
  );
}

export default Rup;
