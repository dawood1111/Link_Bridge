import HeroSectionImg from "../../Images/scott-blake-x-ghf9LjrVg-unsplash.jpg";
import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="relative flex items-end min-h-[560px] sm:min-h-[640px] overflow-hidden bg-[#060f24]">
      <img
        src={HeroSectionImg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-[#060f24]/95 via-[#0c2b78]/75 to-[#0c2b78]/10" />

      <div className="relative z-10 w-full mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-16 sm:pb-20">
        <h1 className="max-w-2xl text-4xl! sm:text-6xl! font-semibold! leading-[1.08]! tracking-tight text-white! text-balance m-0!">
          Find the right company for your project
        </h1>
        <p className="max-w-xl mt-5! mb-0! text-lg text-white/90">
          Post your construction or IT project, receive quotations from
          companies, and choose the one that fits your budget.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link
            to="/SignUp"
            className="bg-orange-400! text-[#060f24]! px-7 py-3.5 rounded-sm font-semibold hover:bg-orange-300! transition-colors"
          >
            Create an account
          </Link>
          <a
            href="#how-it-works"
            className="border border-white/70 text-white! px-7 py-3.5 rounded-sm font-medium hover:bg-white/10! transition-colors"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
