"use client";
import React from "react";
import { motion } from "motion/react";
import contacts from "../Components/contacts";
const ContactUs: React.FC = () => {
  

  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center p-8">
      <motion.h1
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-center text-blue-600"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        ارتباط با ما
      </motion.h1>

      <motion.ul
        className="space-y-6 w-full md:w-2/3 text-xl md:text-2xl text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {contacts.map((contact) => (
          <motion.li
            key={contact.name}
            className="flex items-center space-x-4 justify-center cursor-pointer hover:text-blue-600 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-2xl">{contact.icon}</span>
            <a href={contact.link} target="_blank" rel="noopener noreferrer">
              {contact.name}
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
};

export default ContactUs;
