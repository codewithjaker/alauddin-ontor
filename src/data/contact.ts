import { IconType } from "react-icons";
import { MdEmail, MdPhone } from "react-icons/md";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaGithub,
} from "react-icons/fa";


export interface ContactMethod {
  id: string;
  label: string;
  value: string;
  icon: IconType;
  color: string;
  hoverColor: string;
  href?: string;
}

export interface SocialLink {
  id: string;
  label: string;
  icon: IconType;
  href: string;
  color: string;
  hoverColor: string;
}

export const contactMethods: ContactMethod[] = [
  {
    id: "1",
    label: "Email",
    value: "ontorkhan07@gmail.com",
    icon: MdEmail,
    color: "purple",
    hoverColor: "purple",
    href: "mailto:ontorkhan07@gmail.com",
  },
  {
    id: "2",
    label: "WhatsApp",
    value: "+8801622518413",
    icon: FaWhatsapp,
    color: "green",
    hoverColor: "green",
    href: "https://wa.me/8801622518413",
  },
  {
    id: "3",
    label: "Facebook",
    value: "Alauddin Ontor",
    icon: FaFacebookF,
    color: "blue",
    hoverColor: "blue",
    href: "https://www.facebook.com/Ontorkhan07",
  },
];

export const socialLinks: SocialLink[] = [
  // {
  //   id: "1",
  //   label: "YouTube",
  //   icon: FaYoutube,
  //   href: "https://youtube.com/@shishir",
  //   color: "red",
  //   hoverColor: "red",
  // },
  {
    id: "2",
    label: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/ontor7",
    color: "pink",
    hoverColor: "pink",
  },
  // {
  //   id: "3",
  //   label: "LinkedIn",
  //   icon: FaLinkedinIn,
  //   href: "https://linkedin.com/in/shishir",
  //   color: "blue",
  //   hoverColor: "blue",
  // },
  {
    id: "4",
    label: "Facebook",
    icon: FaFacebookF,
    href: "https://www.facebook.com/Ontorkhan07",
    color: "blue",
    hoverColor: "blue",
  },
   {
    id: "5",
    label: "Github",
    icon: FaGithub,
    href: "https://github.com/ontor07",
    color: "blue",
    hoverColor: "blue",
  },
];
