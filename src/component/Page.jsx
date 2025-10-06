import React from "react";
import Nav from "./Nav";
import Rup from "./Rup";
const Page = () => {
  return (
    <div className="w-full h-screen bg-red-200 pb-32">
      <Nav />
      <div className="w-full h-full relative">
        <h1 className="absolute text-white text-7xl p-36 font-bold">
          SCALE YOUR BUISNESS <br /> WITH SMART DIGITAL SOLUTION
        </h1>

        <div className="absolute top-96 left-40 text-white text-2xl font-semibold flex gap-10">
          <button className="top-80 left-40 bg-[#289697] text-white px-6 py-3 rounded-md font-semibold">
            Explore Our Service
          </button>
          <button className="top-80 left-60 bg-white text-black px-6 py-3 rounded-md font-semibold">
            Schedule Meeting
          </button>
        </div>

        <img
          className="w-full h-full object-fit opacity-130"
          src="https://images.unsplash.com/photo-1756965812897-3f4c2a6c242c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMTN8fHxlbnwwfHx8fHw%3D"
          alt=""
        />
      </div>
           
    </div>
  );
};

export default Page;
