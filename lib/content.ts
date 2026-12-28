import drinkchimeAlarm from "@/public/work/drinkchime-alarm.png";
import drinkchimeArabic from "@/public/work/drinkchime-arabic.png";
import drinkchimeHome from "@/public/work/drinkchime-home.png";
import makhzanHome from "@/public/work/makhzan-home.png";
import smartcart from "@/public/work/smartcart.png";
import wordleDistribution from "@/public/work/wordle-distribution.png";

export const NAME = "Musaa Mohammad Younus";
export const EMAIL = "musayounus95@gmail.com";
export const GITHUB = "https://github.com/musayounus";
export const LINKEDIN = "https://www.linkedin.com/in/musaa-mohammad-younus/";
export const CV = "/Musaa-Mohammad-Younus-CV.pdf";

export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const projects = {
  smartcart: {
    name: "SmartCart",
    title: "Grocery checkout that can't sell the same item twice",
    summary:
      "An online grocery shop built for the moment when a whole crowd wants the last eight items. The database decides who gets one, and everyone else gets a clear no.",
    stack: "React, TypeScript, FastAPI, PostgreSQL, Redis, Terraform, AWS",
    status: null,
    world: "#0b3d2e",
    phones: false,
    images: [
      {
        src: smartcart,
        alt: "SmartCart's shop page, with the race demo above a shelf of groceries and a basket",
      },
    ],
  },
  drinkchime: {
    name: "DrinkChime",
    title: "A water reminder that stays quiet while you're on track",
    summary:
      "A phone app that works out how much you should have had by now and only speaks up when you fall behind. On Android, a reminder you ignore becomes a real alarm.",
    stack: "React Native, Expo, TypeScript, Kotlin, SQLite",
    status: null,
    world: "#04304f",
    phones: true,
    images: [
      { src: drinkchimeHome, alt: "DrinkChime's Today screen, showing 1,500 of 2,200 ml" },
      { src: drinkchimeAlarm, alt: "DrinkChime's full-screen alarm" },
      { src: drinkchimeArabic, alt: "The Today screen in Arabic, laid out right to left" },
    ],
  },
  makhzan: {
    name: "Makhzan",
    title: "Stock control for a rug shop, with or without signal",
    summary:
      "A phone app scans each rug and keeps working offline. A web dashboard shows what is owned, sold and waiting for review, in English and Arabic.",
    stack: "React Native, Expo, React, TypeScript, PostgreSQL, Supabase, SQLite",
    status: "In development, shown with made-up data",
    world: "#721c30",
    phones: false,
    images: [
      {
        src: makhzanHome,
        alt: "Makhzan's home screen: 113 rugs ready to sell, a chart of the week, and what was sold, moved, received and returned today",
      },
    ],
  },
  "wordle-bot": {
    name: "Wordle League",
    title: "A Discord league that runs itself",
    summary:
      "A bot that reads a group's daily Wordle results, keeps the standings, and hands out awards every quarter. It runs on AWS around the clock.",
    stack: "Python, discord.py, PostgreSQL, AWS",
    status: null,
    world: "#17181c",
    phones: false,
    images: [
      {
        src: wordleDistribution,
        alt: "The bot's chart of 990 games by number of guesses. Four guesses is the most common, with 350 games",
      },
    ],
  },
} as const;

export type ProjectSlug = keyof typeof projects;

export const moreProjects = [
  {
    name: "Real-time traffic tracker",
    text: "Finds, follows and counts vehicles in video at about 20 frames a second on an RTX 3060.",
    stack: "Python, PyTorch, YOLOv8, Deep SORT",
    href: `${GITHUB}/real-time-traffic-tracker`,
  },
  {
    name: "AWS image labelling",
    text: "Upload a photo, and a serverless pipeline labels what's in it and makes the labels searchable through an API.",
    stack: "Node.js, Lambda, Rekognition, DynamoDB",
    href: `${GITHUB}/AWS-Image-Processing`,
  },
  {
    name: "AutoCapitalize",
    text: "A small Windows tool that fixes capital letters as you type.",
    stack: "AutoHotkey",
    href: `${GITHUB}/AutoCapitalize-AHK`,
  },
  {
    name: "Customer type analysis",
    text: "Final-year project with a team of six. It groups shoppers by how they buy and shows the groups in a web app.",
    stack: "Python, Streamlit, K-Means, Azure SQL",
    href: null,
  },
];

export const experience = [
  {
    role: "Full-Stack Intern",
    company: "NHeroes, Jeddah",
    dates: "Dec 2026 to now",
    text: "Training with the team behind a business management system built on Frappe and ERPNext, with a focus on finance.",
  },
  {
    role: "Cloud Engineer Mentee",
    company: "Sufle, Istanbul",
    dates: "Feb to Jul 2025",
    text: "Built serverless APIs and workflows on AWS with monitoring and access control, and worked with Terraform, Docker and CI/CD at an AWS consulting partner.",
  },
  {
    role: "QA Analyst Intern",
    company: "Oigetit, Istanbul",
    dates: "Mar to Jun 2024",
    text: "Tested a news app that scores how trustworthy each article is. Ran functional, regression and smoke tests, and tracked bugs in Jira.",
  },
  {
    role: "DevOps Intern",
    company: "EARTech IT, Istanbul",
    dates: "Dec 2023 to Jan 2024",
    text: "Learned DevOps practice on Microsoft Azure.",
  },
  {
    role: "Software Developer",
    company: "UniToni, Istanbul",
    dates: "Aug to Dec 2023",
    text: "Connected more than five REST APIs to the product and worked on its CI/CD.",
  },
];

export const education = [
  {
    role: "BSc Software Engineering",
    company: "Bahçeşehir University, Istanbul",
    dates: "2021 to 2025",
    text: "Graduated in the top 5% with a GPA of 3.42 out of 4, and made the high honor roll five times.",
  },
  {
    role: "AWS Certified Cloud Practitioner",
    company: "Amazon Web Services",
    dates: "Jan 2025",
    text: null,
  },
];
