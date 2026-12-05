import React from 'react';
import { Download } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import hero from '../assets/hero.webp';

const HeroSection = () => {
  return (
    <section className="relative w-full" data-aos="zoom-in-up">
      <div className="absolute top-0 inset-x-0 h-64 flex items-start">
        <div className="h-24 w-2/3 bg-linear-to-br from-[#051F20] blur-2xl invisible opacity-40"></div>
        <div className="h-20 w-3/5 bg-linear-to-r from-[#00b52d] opacity-40 blur-2xl"></div>
      </div>

      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-14 relative pt-24 lg:max-w-none max-w-2xl md:max-w-3xl mx-auto">

          {/* Content */}
          <div className="order-2 lg:order-1 lg:py-6">
            <div className="text-center lg:text-left">
              <p className="text-[#8EB69B] text-lg md:text-3xl font-medium">
                Hi, I'm
              </p>

              <h1 className="text-white font-bold text-4xl md:text-5xl lg:text-6xl mt-2">
                <span className="text-transparent bg-clip-text bg-linear-to-r from-[#12c155] to-[#09663f]">
                  Luis Saravia
                </span>
              </h1>
            </div>

            <p className="text-[#DAF1DE] pt-8 text-center lg:text-left mx-auto max-w-xl text-4xl font-semibold tracking-wide">
              Software Developer
            </p>

            {/* Download CV Button */}
            <div className="flex items-center gap-3 pt-9 flex-col sm:flex-row sm:w-max sm:mx-auto lg:mx-0">
              <button
                className="border border-[#039f00] px-6 md:px-7 py-3 rounded-full relative group
sm:w-max flex justify-center"
              >
                <div className="hover:scale-105 transition-all ease-in-out flex justify-center items-center relative">
                  <Download size={26} className="text-[#039f00]" />

                  <a
                    href={`${import.meta.env.BASE_URL}Luis_Saravia.pdf`}
                    download="Luis_Saravia.pdf"
                    className="pl-2 text-[#039f00]"
                  >
                    Download Resume
                  </a>
                </div> 
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center lg:justify-start gap-6 pt-6">
              <a
                href="https://www.linkedin.com/in/luis-saravia-645700233/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <FaLinkedin size={35}  className="text-[#039f00]"/>
              </a>

              <a
                href="https://github.com/Spidey456/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <FaGithub size={35} className="text-[#039f00]" />
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 lg:h-full md:flex mb-10 lg:mb-0">
            <div className="flex w-full h-96 min-h-96 lg:min-h-[none] lg:w-full lg:h-full items-center relative">
              <div
                className="absolute z-0 top-1/2 -translate-y-1/2 w-5/6 right-0
  h-[calc(80%+20px)] bg-linear-to-tr opacity-25
  from-[#2ec400] to-[#1ecb00] blur-2xl"
              ></div>

              <div
                className="absolute h-full z-10 p-2 top-1/2 -translate-y-1/2
                        left-1/2 -translate-x-1/2
                          lg:left-auto lg:translate-x-0 lg:right-3
                          rounded-[30%_70%_70%_30%/30%_30%_70%_70%]
                          shadow-lg border border-primary"
              >
                <img
                  src={hero}
                  alt="Hero pic"
                  width="500"
                  height="auto"
                  loading="lazy"
                  className="w-full h-full rounded-[30%_70%_70%_30%/30%_30%_70%_70%] object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;