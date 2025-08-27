import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MyImage from "../assets/images/joe.jpeg";
import Cool from "../assets/images/cool.jpeg";
import Abass from "../assets/images/Abass.jpeg"
import Team from "../assets/images/team.webp"

gsap.registerPlugin(ScrollTrigger);

const sectionsData = [
  {
    id: 1,
    title: "About Me",
    paragraphs: [
      "More than 30 years ago, aged 22, I made one discovery and took one decision that would change my life forever.",
      "I was born to a family of poor illiterate parents; the fourth of 6 kids, all sharing a single bedroom house, made of corrugated zinc. Struggling to meet our bare necessities, our parents only had the means to ensure we make it through High School and the rest was up to us and whatever else life had for us.",
    ],
    tags: ["Serial Investor", "Entrepreneur", "Visionary Leader"],
    image: MyImage,
    imageAlt: "Joe Abass Bangura",
  },
  {
    id: 2,
    title: "Poor Choices and its Consequences",
    paragraphs: [
      "Coupled with some bad choices I made, I ended up failing my final High School Exams with the worst grades possible. I dropped out of school and got my first job at age 17, as a piece rate labourer in a Palm Oil Mill.",
      "I got my first formal employment as an audit clerk just before my 20th Birthday for a salary of less than US$10 a month at today’s exchange rate. I would be so poorly clad to go to work that every now and again, I would have to switch sidewalks to dodge my former classmates, some of whom, by that time had plush jobs in the biggest banks and other prestigious offices in town.",
    ],
    image: Cool,
    imageAlt: "Joe Abass Bangura",
  },
  {
    id: 3,
    title: "Transformation",
    paragraphs: [
        "Life continued to be a daily disappointing grind until the most valuable information that would transform my life was passed on to me, by a mentor. I learnt that human beings are much more the product of their choices than anything else. I discovered that just by making better choices going forward, I could literally transform his life.",
        "I started making one better choice after another; I went back to school, retook and passed my High School Exams and proceeded to qualify as a Chartered, Certified Accountant and later a Hubert Humphrey Fellow, from Syracuse University, in New York.",
    ],
    image: Abass,
    imageAlt: "Joe Abass Bangura",
  },
  {
    id: 4,
    title: "Business Leader and Serial Entrepreneur",
    paragraphs: [
        "I have built a career at the intersection of finance, business, and technology, beginning with roles at global accounting firms KPMG and PwC, and later becoming the first Sierra Leonean Chief Financial Officer of Africell, the country’s largest cellphone operator. Today, I serve as Executive Chairman of ACTB Savings & Loans, the third-largest microfinance bank in Sierra Leone, and as Founder & CEO of LBD Group, an integrated marketing agency that has supported the growth of thousands of entrepreneurs and businesses for over a decade. I am also Co-founder and Executive Chairman of iDT Labs, now part of LBD Group, and currently the Chief Corporate Affairs Officer of Africell. Beyond these executive roles, I serve on the boards of the Sierra Leone Chamber of Commerce, Industry and Agriculture and the Institute of Chartered Accountants of Sierra Leone. I am also the host of “Life by Design,” the nation’s most widely watched TV show, and an ordained Christian minister."
    ],
    image: Team,
    imageAlt: "Joe Abass Bangura",
  }
];

const ContentSection = ({ data, index }) => {
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const imageEl = imageRef.current;
    const textEl = textRef.current;

    gsap.fromTo(
      imageEl,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imageEl,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      textEl,
      { x: index % 2 === 0 ? -100 : 100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textEl,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [index]);

  const textContent = (
    <div ref={textRef} className="flex-1 space-y-6">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent leading-tight">
          {data.title}
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
      </div>
      <div className="space-y-4">
        {data.paragraphs.map((p, i) => (
          <p key={i} className={`text-base md:text-lg leading-relaxed ${i === 0 ? 'text-gray-300' : 'text-gray-400'}`}>
            {p}
          </p>
        ))}
      </div>
      {data.tags && (
        <div className="flex flex-wrap gap-4 pt-4">
          {data.tags.map((tag, i) => (
            <div key={i} className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-sm font-medium">
              {tag}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const imageContent = (
    <div ref={imageRef} className="flex-1 max-w-lg">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
        <div className="relative bg-gray-800 rounded-3xl overflow-hidden shadow-2xl transform transition duration-500 hover:scale-105">
          <img
            src={data.image}
            alt={data.imageAlt}
            className="w-full h-auto object-cover filter brightness-110 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-transparent"></div>
        </div>
        <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-500 rounded-full animate-bounce delay-100"></div>
        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-1/2 -left-6 w-4 h-4 bg-indigo-500 rounded-full animate-bounce delay-500"></div>
      </div>
    </div>
  );

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-indigo-500 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      <div className={`relative z-10 flex flex-col md:flex-row items-center justify-center min-h-screen p-10 gap-12 max-w-7xl mx-auto ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
        {textContent}
        {imageContent}
      </div>
    </section>
  );
};

export default function HeroSection() {
  return (
    <>
      {sectionsData.map((data, index) => (
        <ContentSection key={data.id} data={data} index={index} />
      ))}
    </>
  );
}
