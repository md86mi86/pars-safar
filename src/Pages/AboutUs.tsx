import React from "react";
import { motion } from "motion/react";

const AboutUs: React.FC = () => {
  return (
    <div className="w-full min-h-screen flex justify-center items-center flex-col p-8">
      <motion.h1
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-center text-blue-600"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        درباره ما
      </motion.h1>

      <motion.p
        className="w-full md:w-2/3 text-lg md:text-xl lg:text-2xl text-center text-gray-300 leading-relaxed"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        پارس سفر یک پلتفرم جامع گردشگری است که هدفش آسان کردن سفرهای داخلی و
        خارجی برای کاربران است. با ما می‌توانید تورها، هتل‌ها و تجربه‌های متنوع
        گردشگری را با چند کلیک رزرو کنید.
      </motion.p>

      <motion.ul
        className="mt-8 w-full md:w-2/3 space-y-4 text-gray-400 text-lg md:text-xl list-disc list-inside"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <li>
          اعتماد و امنیت: اطلاعات شما همیشه امن است و رزروها به‌صورت شفاف انجام
          می‌شود.
        </li>
        <li>تنوع و کیفیت: انتخاب از میان هزاران تور، هتل و تجربه گردشگری.</li>
        <li>
          پشتیبانی ۲۴/۷: تیم ما همیشه آماده پاسخگویی به سوالات و مشکلات شماست.
        </li>
      </motion.ul>
    </div>
  );
};

export default AboutUs;
