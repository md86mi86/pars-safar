import React from "react";
import LocationsCard from "../Components/LocationsCard";
import { motion } from "motion/react";
import ReviewsCard from "../Components/ReviewsCard";

const Home: React.FC = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-8 p-4 w-full h-screen bg-[#191919]">
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0 }}
          className="text-3xl font-bold md:text-5xl"
        >
          کشف زیبایی های ایران
        </motion.h1>
        <motion.p
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-lg md:text-xl"
        >
          راهنمای سفر به بهترین مقاصد گردشگری
        </motion.p>
        <motion.button
          initial={{ scale: 1, y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="cursor-pointer bg-blue-700 p-2 rounded-lg"
        >
          شروع سفر
        </motion.button>
      </div>
      <motion.div initial={{y : 100,opacity : 0}} transition={{duration : 0.5}} viewport={{amount : 0.1,once : true}} whileInView={{y : 0,opacity : 1}} className="w-full bg-[#141414]">
        <div className="flex justify-between items-center w-full p-2">
          <p className="text-2xl font-bold">مکان های گردشگری</p>
          <p className="text-blue-600 hover:underline cursor-pointer">
            مشاهده همه
          </p>
        </div>
        <LocationsCard />
      </motion.div>
      <motion.div className="w-full bg-[#141414] p-2 mt-8">
        <p className="text-2xl font-bold p-2">نظرات کاربران</p>
        <ReviewsCard />
      </motion.div>
    </div>
  );
};

export default Home;
