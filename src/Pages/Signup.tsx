import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { IoLogoApple, IoMdEye, IoIosEyeOff } from "react-icons/io";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const Signup: React.FC = () => {
  const [isPasswordShow, setIsPasswordShow] = useState<boolean>(false);
  return (
    <>
      <div className="min-h-screen w-full flex flex-col justify-center items-center">
        <motion.div
          initial={{ y: "-100%", scale: 0, rotate: -180 }}
          animate={{ y: 0, scale: 1, rotate: 0 }}
          className="p-4 bg-[#1d1d1d] rounded-xl flex flex-col justify-center items-center w-[90%] md:w-[350px]"
        >
          <h2 className="text-xl">ثبت نام</h2>
          {/* input */}
          <div className="mt-6 w-full h-full p-2 rounded-lg relative border-2 border-blue-500 flex justify-center items-center">
            <span className="absolute -top-4 p-1 bg-[#1d1d1d] text-sm right-3">
              ایمیل
            </span>
            <input
              maxLength={255}
              type={"email"}
              name=""
              id=""
              className="border-none outline-none p-2 text-left w-full"
              placeholder={"example@mail.com"}
            />
          </div>
          <span className="w-full text-[10px] text-blue-500 mt-2">
            ایمیل را وارد کنید
          </span>
          <div className="mt-6 w-full h-full p-2 rounded-lg relative border-2 border-blue-500 flex justify-center items-center">
            <span className="absolute -top-4 p-1 bg-[#1d1d1d] text-sm right-3">
              شماره تلفن
            </span>
            <input
              maxLength={10}
              type={"email"}
              name=""
              id=""
              className="border-none outline-none p-2 text-left w-full"
              placeholder={"۹۱۲۳۴۵۶۷۸۹"}
            />
            <span className="text-3xl mx-1 text-gray-600">|</span>
            <div className="text-lg">۹۸+</div>
          </div>
          <span className="w-full text-[10px] text-blue-500 mt-2">
            شماره تلفن را وارد کنید
          </span>
          <div className="mt-6 w-full h-full p-2 rounded-lg relative border-2 border-blue-500 flex justify-center items-center">
            <span className="absolute -top-4 p-1 bg-[#1d1d1d] text-sm right-3">
              رمز عبور
            </span>
            <input
              maxLength={255}
              type={isPasswordShow ? "text" : "password"}
              name=""
              id=""
              className="border-none outline-none p-2 text-left w-full"
              placeholder={"abcd1234"}
            />
            <span className="text-3xl mx-1 text-gray-600">|</span>
            <div
              onClick={() => setIsPasswordShow(!isPasswordShow)}
              className="text-lg"
            >
              {isPasswordShow ? (
                <IoMdEye className="cursor-pointer" />
              ) : (
                <IoIosEyeOff className="cursor-pointer" />
              )}
            </div>
          </div>
          <span className="w-full text-[10px] text-blue-500 mt-2">
            رمز عبور را وارد کنید
          </span>
          <button className="bg-blue-600 w-full p-3 mt-4 rounded-lg text-white cursor-pointer">
            ثبت نام
          </button>
          <span className="w-full text-[10px] text-gray-600 mt-3 flex items-center gap-1">
            حساب کاربری دارید؟
            <Link to="/login">
              <p className="text-blue-500 cursor-pointer hover:underline">
                ورود به حساب
              </p>
            </Link>
          </span>
          <span className="w-full bg-gray-700 h-0.5 my-4"></span>
          <button className="w-full p-3 mt-4 rounded-lg text-sm cursor-pointer border flex justify-center items-center gap-2 border-gray-500">
            <FcGoogle className="w-6 h-6" />
            ثبت نام با حساب گوگل
          </button>
          <button className="w-full p-3 mt-4 rounded-lg text-sm cursor-pointer border flex justify-center items-center gap-2 border-gray-500">
            <IoLogoApple className="w-6 h-6" />
            ثبت نام با حساب اپل
          </button>
        </motion.div>
      </div>
    </>
  );
};

export default Signup;
