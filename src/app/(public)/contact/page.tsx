import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Abdulrahman Ambooka Msah about enterprise infrastructure, cybersecurity, professional opportunities and Sufrone partnerships.",
};

export default function ContactPage() {
  return <Contact isActive={true} />;
}
