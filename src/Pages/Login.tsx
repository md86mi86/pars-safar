import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { IoLogoApple } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isEmail, setIsEmail] = useState<boolean>(true);
  return (
    <>
      <div className="min-h-screen w-full flex justify-center items-center">
        <motion.div
        initial={{ y: "-100%", scale: 0, rotate: -180 }}
        animate={{ y: 0, scale: 1, rotate: 0 }}
        className="p-4 bg-[#1d1d1d] rounded-xl flex flex-col justify-center items-center w-[90%] md:w-[350px]"
      >
        <h2 className="text-xl">ورود به حساب</h2>
        <h3 className="text-[10px] my-2">ورود به حساب کاربری از طریق :</h3>
        {/* buttons for change login method with email or phone number */}
        <div className="p-2 rounded-lg border flex justify-center items-center gap-1 w-full">
          <button
            onClick={() => setIsEmail(false)}
            className={`p-2 rounded transition-all duration-300 w-full cursor-pointer ${
              !isEmail ? "bg-[#3f3f3f] text-white" : ""
            }`}
          >
            شماره تلفن
          </button>
          <button
            onClick={() => setIsEmail(true)}
            className={`p-2 rounded transition-all duration-300 w-full cursor-pointer ${
              isEmail ? "bg-[#3f3f3f] text-white" : ""
            }`}
          >
            آدرس ایمیل
          </button>
        </div>
        {/* input */}
        <div className="mt-6 w-full h-full p-2 rounded-lg relative border-2 border-blue-500 flex justify-center items-center">
          <span className="absolute -top-4 p-1 bg-[#1d1d1d] text-sm right-3">
            {isEmail ? "ایمیل" : "شماره تلفن"}
          </span>
          <input
            maxLength={isEmail ? 255 : 10}
            type={isEmail ? "email" : "text"}
            name=""
            id=""
            className="border-none outline-none p-2 text-left w-full"
            placeholder={isEmail ? "example@mail.com" : "۹۱۲۳۴۵۶۷۸۹"}
          />
          {!isEmail && <span className="text-3xl mx-1 text-gray-600">|</span>}
          {!isEmail && <div className="text-lg">۹۸+</div>}
        </div>
        <span className="w-full text-[10px] text-blue-500 mt-2">
          {isEmail ? "ایمیل را وارد کنید" : "شماره تلفن را وارد کنید"}
        </span>
        <button className="bg-blue-600 w-full p-3 mt-4 rounded-lg text-white cursor-pointer flex justify-center items-center">
          ارسال کد
        </button>
        <span className="w-full text-[10px] text-gray-600 mt-3 flex items-center gap-1">
          حساب کاربری ندارید؟
          <Link to="/signup">
            <p className="text-blue-500 cursor-pointer hover:underline">
              حساب جدید بسازید
            </p>
          </Link>
        </span>
        <span className="w-full text-[10px] text-gray-600 mt-3 flex items-center gap-1">
          رمز عبور خود را فراموش کرده اید؟
          <p
            onClick={() => navigate("/reset")}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            بازیابی رمز عبور
          </p>
        </span>
        <span className="w-full bg-gray-600 h-0.5 my-4"></span>
        <button className="w-full p-3 mt-4 rounded-lg text-sm cursor-pointer border flex justify-center items-center gap-2 border-gray-600">
          <FcGoogle className="w-6 h-6" />
          ورود با حساب گوگل
        </button>
        <button className="w-full p-3 mt-4 rounded-lg text-sm cursor-pointer border flex justify-center items-center gap-2 border-gray-600">
          <IoLogoApple className="w-6 h-6" />
          ورود با حساب اپل
        </button>
      </motion.div>
      </div>
    </>
  );
};

export default Login;
