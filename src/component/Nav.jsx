import React from "react";
import { FiMenu, FiSearch } from "react-icons/fi";
import { MdOutlineLocalPhone } from "react-icons/md";
import { RiAccountPinCircleLine, RiShoppingBag4Line } from "react-icons/ri";
import { FaFilm, FaBook, FaUser, FaNewspaper, FaDigitalTachograph, FaHandHolding, FaTree, FaBroadcastTower, FaTv } from 'react-icons/fa';

const Nav = () => {
  return (
    <div className="h-32 w-full bg-  bg-[#289697]  " style={{ boxShadow: "0 4px 55px rgba(5, 39, 40, 0.5)" }}>
      <div className="h-1/2 flex justify-between items-center py-4 px-8 ">
        <FiMenu className="text-3xl text-white cursor-pointer" />
        <h1 className=" text-white font-bold">Idroid Logo</h1>

        <div className="w-80 max-w-xs h-10 relative">
          <div className="absolute inset-0 flex items-center bg-white/10 backdrop-blur-sm rounded-full px-3">
            <input
              type="text"
              placeholder="Search Channel, Media"
              className="bg-transparent placeholder-white/70 text-white w-full pl-3 pr-10 h-10 outline-none"
            />
            <button
              aria-label="Search"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 transition-colors w-8 h-8 rounded-full flex items-center justify-center"
            >
              <FiSearch className="text-white text-lg" />
            </button>
          </div>
        </div>

        <div className="">
          <ul className="flex text-white space-x-4 cursor-pointer gap-12">
            <li className="flex items-center justify-center gap-2">
              <MdOutlineLocalPhone /> Contact us
            </li>
            <li className="flex items-center justify-center gap-2">
              <RiAccountPinCircleLine /> Login
            </li>
            <li className="flex items-center justify-center gap-2">
              {" "}
              <RiShoppingBag4Line />
              You Service
            </li>
          </ul>
        </div>
        <div></div>
      </div>
      <div className="h-1/2 bg-[#21222e] ">
        
<nav className="bg-gray-800 p-4 px-12">
  <ul className="flex space-x-16 text-white items-center">
    <li className="flex items-center gap-2 cursor-pointer">
      <FaFilm /> Cinema
    </li>
    <li className="flex items-center gap-2 cursor-pointer">
      <FaBook /> Magazine
    </li>
    <li className="flex items-center gap-2 cursor-pointer">
      <FaUser /> Influencer
    </li>
    <li className="flex items-center gap-2 cursor-pointer">
      <FaNewspaper /> Newspaper
    </li>
    <li className="flex items-center gap-2 cursor-pointer">
      <FaDigitalTachograph /> Digital
    </li>
    <li className="flex items-center gap-2 cursor-pointer">
      <FaHandHolding /> BTL
    </li>
    <li className="flex items-center gap-2 cursor-pointer">
      <FaTree /> Outdoor
    </li>
    <li className="flex items-center gap-2 cursor-pointer">
      <FaBroadcastTower /> Radio
    </li>
    <li className="flex items-center gap-2 cursor-pointer">
      <FaTv /> Television
    </li>
  </ul>
</nav>

      </div>
    </div>
  );
};

export default Nav;
