import { IconType } from "react-icons";
import { MdEmail, MdPhone } from "react-icons/md";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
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
    value: "shishirofficial8@gmail.com",
    icon: MdEmail,
    color: "purple",
    hoverColor: "purple",
    href: "mailto:shishirofficial8@gmail.com",
  },
  {
    id: "2",
    label: "WhatsApp",
    value: "+8801887373866",
    icon: FaWhatsapp,
    color: "green",
    hoverColor: "green",
    href: "https://wa.me/8801887373866",
  },
  {
    id: "3",
    label: "Facebook",
    value: "shishir.samiya",
    icon: FaFacebookF,
    color: "blue",
    hoverColor: "blue",
    href: "https://www.facebook.com/shishir.samiya",
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: "1",
    label: "YouTube",
    icon: FaYoutube,
    href: "https://youtube.com/@shishir",
    color: "red",
    hoverColor: "red",
  },
  {
    id: "2",
    label: "Instagram",
    icon: FaInstagram,
    href: "https://instagram.com/shishir",
    color: "pink",
    hoverColor: "pink",
  },
  {
    id: "3",
    label: "LinkedIn",
    icon: FaLinkedinIn,
    href: "https://linkedin.com/in/shishir",
    color: "blue",
    hoverColor: "blue",
  },
  {
    id: "4",
    label: "Facebook",
    icon: FaFacebookF,
    href: "https://www.facebook.com/shishir.samiya",
    color: "blue",
    hoverColor: "blue",
  },
];
