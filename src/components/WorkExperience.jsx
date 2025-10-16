"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function WorkExperience() {
    useEffect(() => {
        document.title = "3D Waving Cards";
    }, []);

    const cards = [

        {
            label: "Mobile View",
            title: "Egniol Home Page",
            description:
                "I developed the Egniol website’s home page (mobile view) with a pixel-perfect UI matching the Figma design. The UI/UX is smooth, responsive, and visually engaging across all mobile screen sizes. I used Next.js and Tailwind CSS to build a scalable, high-performance layout with reusable components ensuring maintainability and consistency throughout the interface.",
            img: "/assets/mobile-view.webp",
            link: "https://drive.google.com/file/d/1fnuHAuGsAqobP0n2LoMjL9y8CGYLhSS4/view"
        },
        {
            label: "Single Page Applications",
            title: "Funding Consultant",
            description:
                "I worked on this project available at Egniol Funding Consultant – Hyderabad. The UI was designed using Figma, focusing on a clean and professional layout. I developed the frontend using Next.js and Tailwind CSS, ensuring fast performance and responsiveness.Each section of the page was built as a reusable component, making the codebase scalable and easy to maintain. The project reflects my ability to translate modern UI/UX designs into efficient, production-ready web interfaces.",
            img: "/assets/funding-consultant.webp",
            link: "https://drive.google.com/file/d/1KTK1BQ1HAXL95cFMlr88XpZBbgjSkJEH/view?usp=sharing"

        },

        {
            label: "Single Page Applications",
            title: "MSME Samvaad",
            description:
                "This project was completed within a single day, showcasing my ability to deliver high-quality, responsive web solutions under tight deadlines. The page is fully responsive across all devices and includes API integration with real-time data handling. For enhanced security, the API payload was encrypted using CryptoJS. The project reflects my strong problem-solving skills, efficient coding practices, and attention to both functionality and security.",
            img: "/assets/msme-samvaad.webp",
            link: "https://drive.google.com/file/d/1X9sWEZO0xmSA_p7XSH_Jj0IOV1aNyBB9/view"

        },
        {
            label: "Single Page Applications",
            title: "Webinar For MSMEs",
            description:
                "I designed and developed the Webinar Page, where I utilized my Photoshop skills to create visually consistent speaker images. Each speaker’s photo was edited to have the same background, lighting, and angle, ensuring a clean and professional look throughout the page. The project highlights my attention to detail, creativity, and ability to maintain design consistency and brand aesthetics across all visuals.",
            img: "/assets/webinar.webp",
            link: "https://drive.google.com/file/d/1PBVuyBeNmbzaAwsNVZdHjLDBJMd1bQQp/view"

        },
    ];

    return (
        <main className="overflow-x-hidden font-sans" id="workexperience">
            {/* HERO SECTION */}
            <section className="relative max-w-6xl mx-auto px-6 mt-16  bg-cover bg-center bg-no-repeat before:absolute before:inset-0 "

            >
                <div className="container mx-auto px-6 relative">
                    <div className="">
                        <h2 className="text-[6vw] sm:text-6xl font-medium mb-4 text-center">
                            Where Design Meets Development
                        </h2>
                        <p className="mb-8 text-center">
                            From design to deployment, crafting impactful solutions that enhance usability and digital engagement.
                        </p>
                    </div>
                </div>
            </section>

            {/* SLIDER SECTION */}
            <section className=" mt-8px pb-24">
                <div className="max-w-[1440px] mx-auto px-6">
                    <div
                        id="slider-container"
                        className="flex md:flex-row flex-col flex-wrap justify-center     ml-[-8px] mt-[-8px] [transform-style:preserve-3d] [transform:perspective(1000px)] group"
                    >
                        {cards.map((card, index) => (
                            <Link
                                href={card.link}
                                target="_blank"
                                key={index}
                                className="relative w-full md:w-[20.28%] p-2 transition-all duration-300 ease-in-out brightness-100 
                hover:[transform:translateZ(164px)]
                group-hover:[&:not(:hover)]:brightness-[0.2]
                group-hover:[&:hover_+_*]:brightness-[0.6]
                group-hover:[&:hover_+_*]:[transform:translateZ(112px)_rotateY(20deg)]
                group-hover:[&:hover_+_*_+_*]:brightness-[0.4]
                group-hover:[&:hover_+_*_+_*]:[transform:translateZ(36px)_rotateY(8deg)]
                group-hover:[&:hover_+_*_+_*_+_*]:brightness-[0.2]
                group-hover:[&:hover_+_*_+_*_+_*]:[transform:translateZ(15px)_rotateY(5deg)]
              "
                            >
                                <div className="relative min-h-[520px] flex items-end p-4 bg-[#111]">
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-black/50 transition-all duration-500 z-10 group-hover:[&:not(:hover)]:backdrop-blur-[2px] hover:bg-gradient-to-t hover:from-black/50 hover:to-transparent" />

                                    {/* Label */}
                                    <span className="absolute top-[18px] left-[16px] bg-[#804ec3] text-[#c6aeed] text-[12px] font-semibold px-[14px] py-[6px] rounded-full z-20">
                                        {card.label}
                                    </span>

                                    {/* Image */}
                                    <div className="absolute inset-0 z-0">
                                        <img
                                            src={card.img}
                                            alt={card.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-20">
                                        <h3 className="text-white text-[24px] font-medium mb-1 leading-tight">
                                            {card.title}
                                        </h3>
                                        <p className="text-gray-200 text-[12px] opacity-0 max-h-0 overflow-hidden transition-all duration-[800ms] ease-out group-hover:opacity-100 group-hover:max-h-[220px]">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
