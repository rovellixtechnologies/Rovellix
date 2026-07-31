import { Code2, Cpu, Sparkles, Layers, Rocket, Cloud } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

export type Section = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  desc: string;
  detail: string;
};

export const sections: Section[] = [
  {
    icon: Code2,
    title: "Custom software",
    desc: "Scalable, secure solutions built for ambitious enterprise workflows.",
    detail:
      "Custom software engineered to automate processes, integrate systems, and power modern organizations. We specialize in building scalable, secure, and high-performance applications tailored to your unique business needs.",
  },
  {
    icon: Cpu,
    title: "AI Integreted apps",
    desc: "Smart automation, computer vision and AI-powered experiences.",
    detail:
      "Intelligent applications that leverage machine learning, natural language processing, and computer vision to deliver personalized experiences, automate tasks, and provide actionable insights for businesses and users.",
  },
  {
    icon: Sparkles,
    title: "Simple and classic UI",
    desc: "Timeless design systems optimized for trust and conversion.",
    detail:
      "Interfaces that are intuitive, visually appealing, and enhance user experience, ensuring that users can navigate and interact with your product effortlessly.",
  },
  {
    icon: Layers,
    title: "Professional company websites and products",
    desc: "Corporate digital experiences with premium polish and clarity.",
    detail:
      "Build product sites and brand platforms that communicate credibility and drive action with clear messaging, intuitive navigation, and a polished visual design that reflects your brand identity.",
  },
  {
    icon: Rocket,
    title: "College Projects",
    desc: "Turning academic ideas into innovative, real-world software projects.",
    detail:
      "We provide professional college project develpment services that help students transform their academic ideas into innovative, real-world software solutions. Our team of experienced developers and designers work closely with students to understand their project requirements and deliver high-quality, functional applications that meet their academic goals.",
  },
  {
    icon: Cloud,
    title: "Health and E-Commerce websites/apps",
    desc: "Digital products designed for healthcare and retail audiences.",
    detail:
      "Create healthcare and e-commerce applications that are user-friendly, secure, and optimized for performance. We specialize in developing solutions that enhance patient care, streamline operations, and drive sales for businesses in the healthcare and retail sectors.",
  },
];

export function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
