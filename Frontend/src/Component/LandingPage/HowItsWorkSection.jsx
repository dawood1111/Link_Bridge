import learn from "../../Images/learn.jpg";

const steps = [
  {
    title: "Create an account",
    desc: "Sign up as a client who needs work done, or as a company that does it.",
  },
  {
    title: "Post your project",
    desc: "Describe the work, set your budget and dates, and add photos.",
  },
  {
    title: "Compare quotations and choose",
    desc: "Companies send you their quotations. Read them side by side and pick one.",
  },
];

function HowItsWorkSection() {
  return (
    <section id="how-it-works" className="bg-[#0c2b78] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl! sm:text-5xl! font-bold! tracking-[-0.03em] text-white! m-0!">
            How it works
          </h2>
          <ol className="mt-8! mb-0! p-0! list-none!">
            {steps.map(({ title, desc }, index) => (
              <li
                key={title}
                className="flex gap-5 py-5 border-t border-white/25"
              >
                <span className="w-7 text-2xl leading-7 font-semibold text-orange-400">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl! leading-7! font-semibold! text-white! m-0!">
                    {title}
                  </h3>
                  <p className="mt-1! text-base text-white/85">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <img
          src={learn}
          alt=""
          loading="lazy"
          className="w-full h-72 lg:h-[420px] object-cover rounded-sm"
        />
      </div>
    </section>
  );
}

export default HowItsWorkSection;
