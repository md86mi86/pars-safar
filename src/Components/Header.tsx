import React from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { useState } from "react";
import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import NavButtons from "./NavButtons";

const Header: React.FC = () => {
  const location = useLocation();
  

  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  return (
    <>
      <motion.header
        initial={{ y: "100%", scale: 0, rotate: -180 }}
        animate={{ y: 0, scale: 1, rotate: 0 }}
        className="sticky top-0 w-full p-4 bg-[#1d1d1d] flex justify-between items-center z-10 lg:top-5 lg:w-[95%] lg:rounded-xl"
      >
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden cursor-pointer p-2 rounded-lg shadow shadow-gray-600 transition-all hover:bg-gray-800 text-white"
        >
          <IoMdMenu className="size-6" />
        </button>
        <Link className="text-xl font-bold md:text-2xl bg-gradient-to-bl from-green-400 to-blue-400 text-transparent bg-clip-text hover:from-blue-400 hover:to-green-400 hover:font-extrabold transition-all" to="/">
            پارس سفر
        </Link>
        <div className="hidden md:flex justify-center items-center gap-2 lg:gap-6">
          {NavButtons.map((btn, index) => (
            <Link to={btn.link}>
              <button
                key={index}
                className={`px-2 py-1 rounded-lg bg-[#2d2d2d] hover:bg-[#3d3d3d] flex justify-center items-center gap-1 cursor-pointer transition-all ${
                  location.pathname === btn.link
                    ? "bg-blue-600 hover:bg-blue-700 scale-110 font-bold mx-2 px-3 py-2"
                    : ""
                }`}
              >
                {btn.text} {btn.icon}
              </button>
            </Link>
          ))}
        </div>
      </motion.header>
      <motion.div
        initial={{ x: "-100%", scale: 0 }}
        animate={isMenuOpen ? { x: "0%", scale: 1 } : { x: "-100%", scale: 0 }}
        className="fixed top-0 left-0 w-2/3 h-screen bg-[#2d2d2d]/60 flex flex-col items-center md:hidden z-20 border-2 border-gray-700 backdrop-blur-3xl"
      >
        <IoMdClose
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="fixed top-2 left-2 size-6 fill-red-600 cursor-pointer"
        />
        <div className="flex flex-col justify-center items-center gap-2 text-lg w-full mt-14 overflow-hidden">
          {NavButtons.map((btn, index) => (
            <Link
              className="w-full flex justify-center items-center"
              to={btn.link}
              onClick={() => setIsMenuOpen(false)}
            >
              <button
                className={`cursor-pointer w-full text-start py-2 px-6 flex justify-between items-center gap-1 hover:underline ${
                  location.pathname === btn.link
                    ? "bg-blue-700 scale-105 font-bold"
                    : ""
                }`}
                key={index}
              >
                {btn.text} {btn.icon}
              </button>
            </Link>
          ))}
        </div>
      </motion.div>
    </>
  );
};

export default Header;
