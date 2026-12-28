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
      <h2 className="text-4xl! sm:text-5xl! font-bold! tracking-[-0.03em] text-[#0c2b78]! m-0!">
        What you get
      </h2>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-[1.5fr_1fr] md:grid-rows-2 gap-x-10 gap-y-10">
        {cards.map(({ img, title, desc }, index) => (
          <article
            key={title}
            className={index === 0 ? "md:row-span-2 flex flex-col" : ""}
          >
            <img
              src={img}
              alt=""
              loading="lazy"
              className={`w-full object-cover rounded-sm ${index === 0 ? "h-56 md:h-auto md:flex-1 md:min-h-0 md:basis-0" : "h-56"}`}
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
