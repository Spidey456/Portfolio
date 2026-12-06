const Footer = () => {
  return (
    <footer className="px-4 pt-6 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-mint/10 pt-8 sm:flex-row">
        <a
          href="#top"
          aria-label="Luis Saravia, back to top"
          className="rounded-full text-2xl font-extrabold tracking-[-0.02em] text-mist font-stretch-125%"
        >
          SARAVIA<span className="text-leaf">.</span>
        </a>
        <p className="text-sm text-fog">© {new Date().getFullYear()} Luis Saravia</p>
      </div>
    </footer>
  );
};

export default Footer;
