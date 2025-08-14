import React from "react";
import { useNavigate } from "react-router-dom";
import { TbError404 } from "react-icons/tb";
import { motion } from "motion/react";


const NotFound:React.FC = () => {
  const navigate = useNavigate();
  return (
    <>
      <motion.div
        initial={{ y: "-100%", scale: 0, rotate: -180 }}
        animate={{ y: 0, scale: 1, rotate: 0 }}
        className="min-h-screen flex flex-col justify-center items-center gap-4"
      >
        <TbError404 className="w-40 h-40 text-yellow-300" />
        <p className="font-bold text-lg md:text-xl lg:text-2xl">
          صفحه ای که دنبالشی پیدا نشد
        </p>
        <button
          className="p-2 cursor-pointer rounded bg-blue-600"
          onClick={() => navigate("/")}
        >
          رفتن به صفحه اصلی
        </button>
      </motion.div>
    </>
  );
};

export default NotFound;
