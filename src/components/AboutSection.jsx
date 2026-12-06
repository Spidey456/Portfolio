import about from '../assets/about.webp';

// The text pane overlaps the edge of the portrait ring (about a fifth of it), so the glass
// frosts that part
const AboutSection = () => {
  return (
    <section id="about" className="scroll-mt-6 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="section-title">About me</h2>

        <div className="mt-10 grid items-center md:mt-14 md:grid-cols-[auto_minmax(0,1fr)]">
          <div className="glass relative mx-auto w-64 rounded-full p-3 sm:w-72 md:mx-0 md:w-[19rem] lg:w-[24rem]">
            <img
              src={about}
              alt="Illustrated portrait of Luis Saravia"
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-full object-cover"
            />
          </div>

          <div className="glass-smoke relative -mt-10 rounded-[2rem] p-7 [--smoke-fill:rgb(3_24_20/0.42)] sm:p-9 md:mt-0 md:-ml-14 lg:-ml-20 lg:p-12 reduce-transparency:mt-6 reduce-transparency:md:mt-0 reduce-transparency:md:ml-8">
            <p className="max-w-[58ch] text-lg leading-relaxed text-mist sm:text-xl lg:text-[1.375rem]">
              I am a dedicated Software Engineer with a passion for creating digital experiences
              that are both functional and visually compelling. With expertise in modern web
              technologies, I focus on solving complex problems with clean, maintainable code.
            </p>
            <p className="mt-5 max-w-[62ch] text-[1.0625rem] leading-relaxed text-fog">
              My journey in tech is driven by constant learning and a desire to build tools
              that make a real difference. Whether it's front-end aesthetics or back-end
              architecture, I strive for excellence in every project I undertake.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
