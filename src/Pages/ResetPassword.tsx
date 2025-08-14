import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const ResetPassword: React.FC = () => {
  const [isEmail, setIsEmail] = useState<boolean>(true);
  return (
    <>
      <div className="min-h-screen w-full flex flex-col justify-center items-center">
        <motion.div
          initial={{ y: "-100%", scale: 0, rotate: -180 }}
          animate={{ y: 0, scale: 1, rotate: 0 }}
          className="p-4 bg-[#1d1d1d] rounded-xl flex flex-col justify-center items-center w-[90%] md:w-[350px]"
        >
          <h2 className="text-xl">بازیابی رمز عبور</h2>
          <h3 className="text-[10px] my-2">بازیابی رمز عبور از طریق :</h3>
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
          <span className="w-full text-[10px] mt-3 text-right">
            <Link to="/login">
              <p className="text-blue-500 cursor-pointer hover:underline">
                بازگشت به صفحه ورود
              </p>
            </Link>
          </span>
          <button className="bg-blue-600 w-full p-3 mt-4 rounded-lg text-white cursor-pointer flex justify-center items-center">
            ادامه
          </button>
        </motion.div>
      </div>
    </>
  );
};

export default ResetPassword;
