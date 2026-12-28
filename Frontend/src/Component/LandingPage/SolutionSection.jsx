import Time from "../../Images/Time.jpg";
import Rating from "../../Images/Rating.jpg";
import handShake from "../../Images/handShake.jpg";

const cards = [
  {
    img: handShake,
    title: "One place for every partner",
    desc: "Browse construction and IT companies, and read their profiles before you contact them.",
  },
  {
    img: Time,
    title: "Quotations you can compare",
    desc: "Every quotation lists its items, prices, payment terms and delivery time in the same format.",
  },
  {
    img: Rating,
    title: "Know when something changes",
    desc: "Get a notification when a company sends a quotation for your project.",
  },
];

function SolutionSection() {
  return (
    <section
      id="solutions"
      className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24"
    >
      <h2 className="text-3xl! sm:text-4xl! font-semibold! tracking-tight text-[#0c2b78]! m-0!">
        What you get
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        {cards.map(({ img, title, desc }) => (
          <article key={title}>
            <img
              src={img}
              alt=""
              loading="lazy"
              className="w-full h-56 object-cover rounded-sm"
            />
            <h3 className="mt-5! mb-2! text-xl! font-semibold! text-[#060f24]!">
              {title}
            </h3>
            <p className="text-base text-gray-700">{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SolutionSection;
