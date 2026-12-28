import { Link } from "react-router-dom";
import { primaryButton } from "../ui";

const choices = [
  {
    title: "I need work done",
    points: ["Post your project with photos", "Compare the quotations", "Accept the one you like"],
    action: "Post a project",
    to: "/SignUp",
    style: "bg-[#FFC94A]",
    button: "bg-ink hover:bg-[#0B2356]",
  },
  {
    title: "I'm a company",
    points: ["Find projects in your field", "Fill in one quotation form", "Send it as a PDF"],
    action: "Join as a company",
    to: "/SignUp?role=Company",
    style: "bg-[#DCE8FF]",
    button: "",
  },
];

function StartSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-10 py-20 sm:py-28">
      <h2 className="text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.04em]">
        Which side are you on?
      </h2>
      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {choices.map(({ title, points, action, to, style, button }) => (
          <div key={title} className={`rounded-2xl p-7 sm:p-10 flex flex-col items-start ${style}`}>
            <h3 className="text-3xl font-medium tracking-[-0.025em]">{title}</h3>
            <ul className="mt-5 mb-9 grid gap-2 text-lg list-disc pl-5">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link to={to} className={`${primaryButton} mt-auto ${button}`}>
              {action}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StartSection;
