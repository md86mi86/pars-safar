import React from "react";
import {
  FaInstagram,
  FaTelegram,
  FaGithub,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

const links = [
  {
    name: "instagram",
    icon: <FaInstagram />,
    link: "https://instagram.com/md86mi86",
  },
  {
    name: "telegram",
    icon: <FaTelegram />,
    link: "https://t.me/md86mi86",
  },
  {
    name: "github",
    icon: <FaGithub />,
    link: "https://github.com/md86mi86",
  },
  {
    name: "twitter",
    icon: <FaTwitter />,
    link: "https://x.com/md86mi86",
  },
  {
    name: "linkedin",
    icon: <FaLinkedin />,
    link: "https://linkedin.com/in/md86mi86",
  },
];

const Socials = () => {
  return (
    <>
      <div className="flex flex-wrap justify-center items-center gap-3">
        {links.map((links, id) => (
          <a href={links.link} key={id}>
            <span className="text-blue-600 text-xl hover:text-[#6d6d6d]">
              {links.icon}
            </span>
          </a>
        ))}
      </div>
    </>
  );
};

export default Socials;
