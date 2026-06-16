import React from 'react';
import about from '../assets/about.png'; 

const AboutSection = () => {
  return (
    <section className="text-white mt-20 relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-12 items-center py-50 xl:px-16 relative z-10">
        
        <div data-aos="fade-right">
          <h2 className="text-4xl md:text-5xl font-extrabold  text-white mb-6">
            More <span className="text-primary">About</span> Me
          </h2>
          
          <p className="text-gray-400 text-base lg:text-lg mb-10 leading-relaxed">
            I am a dedicated Software Engineer with a passion for creating digital experiences 
            that are both functional and visually compelling. With expertise in modern web 
            technologies, I focus on solving complex problems with clean, maintainable code.
            <br /><br />
            My journey in tech is driven by constant learning and a desire to build tools 
            that make a real difference. Whether it's front-end aesthetics or back-end 
            architecture, I strive for excellence in every project I undertake.
          </p>

          {/* <div className="grid grid-cols-3 gap-6 max-w-xl">
            <div className="text-center rounded-2xl bg-[#111a3e] border border-[#1f1641] p-5 transition-all 
            duration-300 hover:border-primary/50">
              <h3 className="text-primary font-bold text-2xl md:text-3xl">+200</h3>
              <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Clients</p>
            </div>
            <div className="text-center rounded-2xl bg-[#111a3e] border border-[#1f1641] p-5 transition-all
             duration-300 hover:border-primary/50">
              <h3 className="text-primary font-bold text-2xl md:text-3xl">+300</h3>
              <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Projects</p>
            </div>
            <div className="text-center rounded-2xl bg-[#111a3e] border border-[#1f1641] p-5 transition-all
             duration-300 hover:border-primary/50">
              <h3 className="text-primary font-bold text-2xl md:text-3xl">+7</h3>
              <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Years</p>
            </div>
          </div> */}
        </div>

        <div className="mt-16 md:mt-0 flex justify-center lg:justify-end relative" data-aos="fade-left">
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            <div className="absolute inset-0 z-0 rounded-full shadow-lg border border-primary translate-x-1 
            translate-y-1"></div>
            
            <div className="relative z-10 w-full h-full bg-[#111a3e] rounded-full overflow-hidden 
            border border-[#1f1641]">
              <img 
                src={about} 
                alt="About Me" 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;