import { FaPhoneAlt, FaPeopleArrows } from "react-icons/fa";
import { GoHomeFill } from "react-icons/go";
import { IoPersonAddSharp, IoLogIn } from "react-icons/io5";
type NavButton = {
  text: string;
  link: string;
  icon: React.ReactNode;
};

const NavButtons: NavButton[] = [
  {
    text: "خانه",
    link: "/",
    icon: <GoHomeFill />,
  },
  {
    text: "ثبت نام",
    link: "/signup",
    icon: <IoPersonAddSharp />,
  },
  {
    text: "ورود",
    link: "/login",
    icon: <IoLogIn />,
  },
  {
    text: "درباره ما",
    link: "/about_us",
    icon: <FaPeopleArrows />,
  },
  {
    text: "ارتباط با ما",
    link: "/contact_us",
    icon: <FaPhoneAlt />,
  },
];

export default NavButtons;
