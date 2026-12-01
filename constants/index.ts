import { FaYoutube, FaFacebook } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/cynthiamoraa",
  },
  {
    name: "Twitter",
    icon: RxTwitterLogo,
    link: "https://x.com/moraa734",
  },
  {
    name: "Linkedin",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/cynthia-moraa-505a47230",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Framer Motion",
    image: "framer.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Elixir",
    image: "elixir.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Phoenix",
    image: "phoenix.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "Stripe",
    image: "stripe.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Prisma",
    image: "prisma.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Graphql",
    image: "graphql.png",
    width: 80,
    height: 80,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "React Native",
    image: "reactnative.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Nestjs",
    image: "nestjs.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 70,
    height: 70,
  },

  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Go",
    image: "go.png",
    width: 60,
    height: 60,
  },
] as const;

export const AI_SKILL = [
  {
    skill_name: "LLMs",
    image: "llm.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "AI Agents",
    image: "ai-agents.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "RAG",
    image: "rag.svg",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Prompt Engineering",
    image: "prompt.svg",
    width: 80,
    height: 80,
  },
] as const;

export const PROJECTS = [
  {
    title: "Nexuscale.ai — Elixir & Phoenix Backend",
    description:
      "Production backend work on an active client contract, built in Elixir and Phoenix. Designed Ecto schemas and Phoenix contexts to encapsulate business logic, wrote and optimized Ecto/SQL queries for real-time data updates, and built interactive Phoenix LiveView interfaces — applying functional programming and OTP principles to ship real, production features.",
    image: "/projects/nexuscale.png",
    link: "https://nexuscale.ai",
  },
  {
    title: "Modern Next.js 14 E-Commerce Experience",
    description:
      "A sleek, high-performance e-commerce web app built with Next.js 14, focused on speed, clean UI, and real-world usability. This project showcases modern frontend architecture, dynamic routing, responsive design, and seamless user interactions — demonstrating how scalable, production-ready applications can be crafted with today’s web technologies.",
    image: "/projects/qc.png",
    link: "https://quick-cart-ashy-kappa.vercel.app/",
  },
  {
    title: "Modern React Food Delivery Clone",
    description:
      "A fully interactive food delivery web app built with React.js and Tailwind CSS, inspired by real-world platforms like Uber Eats. This project showcases complex user flows, dynamic data handling, responsive design, and smooth navigation — all while maintaining performance, accessibility, and a modern user experience. It reflects my ability to translate real products into scalable, production-ready interfaces.",
    image: "/projects/ue.png",
    link: "https://ubereats-clone-q97n.vercel.app/",
  },
  {
    title: "Fariji — Leave Your Family in Perfect Order",
    description:
      "Fariji is a modern web platform built with React.js, Node.js, and Tailwind CSS, designed to help individuals plan, organize, and communicate essential end-of-life arrangements with clarity and dignity. The platform empowers families with peace of mind by ensuring critical details are securely managed and easily accessible when they matter most — combining thoughtful user experience with reliable, scalable technology.",
    image: "/projects/fariji.png",
    link: "https://fariji.netlify.app/",
  },
  {
    title: "BIMBIN",
    description:
      "This modern web platform, built with React.js and Tailwind CSS, connects clients to reliable cleaning services and strategic property investment opportunities. Designed for clarity, speed, and accessibility, it delivers a seamless user experience that supports informed decisions, efficient service booking, and long-term value creation in clean living and smart real estate solutions.",
    image: "/projects/bimbin.png",
    link: "https://www.bimbin.africa/",
  },
  {
    title: "Legal Revenue, Simplified",
    description:
      "Leveraging my expertise in Next.js, Tailwind CSS, and full-stack development, I built a platform that automatically captures billable work and streamlines legal billing as a reliable system of record. By combining dynamic data handling, responsive UI design, and scalable architecture, I ensured that firms can eliminate revenue leakage, track every earned minute accurately, and operate more efficiently.",
    image: "/projects/ss.png",
    link: "https://stripey-six.vercel.app/",
  },
  {
    title: "Movie Recommendation Platform",
    description:
      "A fully featured Netflix‑style movie recommendation web app built with Next.js 14, showcasing complex, real‑world functionality and modern full‑stack architecture. I implemented secure user authentication with NextAuth, structured data storage with MongoDB, and robust form handling using React‑Hook‑Form. The interface is crafted with React, TypeScript, and Tailwind CSS to deliver a responsive, intuitive, and visually engaging experience. This project reflects my ability to build scalable applications with authentication, dynamic data fetching, and polished UI/UX using today’s top technologies.",
    image: "/projects/seehub.png",
    link: "https://seeflix-eta.vercel.app/",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Community",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/cynthiamoraa",
      },
      {
        name: "Discord",
        icon: RxDiscordLogo,
        link: "https://discord.com",
      },
    ],
  },
  {
    title: "Social Media",
    data: [
      {
        name: "Twitter",
        icon: RxTwitterLogo,
        link: "https://x.com/moraa734",
      },
      {
        name: "Linkedin",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/cynthia-moraa-505a47230",
      },
    ],
  },
  {
    title: "About",
    data: [
      {
        name: "Learning about me",
        icon: null,
        link: "https://cynthiamoraa.vercel.app/",
      },
      {
        name: "Contact Me",
        icon: null,
        link: "cmoraa734@gmail.com",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Experience",
    link: "#experience",
  },
  {
    title: "Projects",
    link: "#projects",
  },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/cynthiamoraa",
};
