import type React from "react";
import { FaGithub, FaLinkedin, FaTelegram, FaEnvelope } from "react-icons/fa";

type Contact = {
  name: string;
  icon: React.ReactElement;
  link: string;
};

const contacts: Contact[] = [
  {
    name: "گیت‌هاب",
    icon: <FaGithub />,
    link: "https://github.com/md86mi86",
  },
  {
    name: "لینکدین",
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/md86mi86",
  },
  {
    name: "تلگرام",
    icon: <FaTelegram />,
    link: "https://t.me/md86mi86",
  },
  {
    name: "ایمیل",
    icon: <FaEnvelope />,
    link: "mailto:mohammad2007maleki@gmail.com",
  },
];

export default contacts;
