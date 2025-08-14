import React from "react";
import NavButtons from "./NavButtons";
import { NavLink } from "react-router-dom";
import Socials from "./Socials";
import { TbCopyright } from "react-icons/tb";

const Footer: React.FC = () => {
  const date: Date = new Date();
  const year: number = date.getFullYear();

  return (
    <>
      <div className="mt-12 w-full p-6 bg-[#1d1d1d] flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24">
        <div className="flex flex-col justify-center items-center gap-2">
          <p className="mb-4">لینک های مفید</p>
          {NavButtons.map((btn, index) => (
            <NavLink
              key={index}
              to={btn.link}
              className="text-blue-500 hover:underline"
            >
              {btn.text}
            </NavLink>
          ))}
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <p className="mb-4">راه های ارتباطی</p>
          <Socials />
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <p className="text-sm text-gray-500 flex gap-1 justify-center items-center">
            <TbCopyright /> {year}
          </p>
          <span className="text-blue-500">
            ساخته شده توسط <b className="text-blue-600">محمد ملکی</b>
          </span>
        </div>
      </div>
    </>
  );
};

export default Footer;
