import { Link } from "react-router-dom";
import { primaryButton } from "../ui";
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
    <section id="how-it-works" className="bg-mist">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-2 gap-12 items-center">
        <img
          src={learn}
          alt="Two people planning a project on a whiteboard"
          loading="lazy"
          className="w-full h-72 lg:h-[520px] object-cover rounded-2xl"
        />
        <div>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-[-0.035em]">
            How it works
          </h2>
          <ol className="grid gap-7 mt-9 mb-10">
            {steps.map(({ title, desc }, index) => (
              <li key={title} className="flex gap-5">
                <span className="shrink-0 w-10 h-10 rounded-full bg-white text-brand font-semibold flex items-center justify-center">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl leading-10">{title}</h3>
                  <p className="text-soft">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link to="/SignUp" className={primaryButton}>
            Create an account
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HowItsWorkSection;
