const points = [
  {
    title: "One place for every partner",
    desc: "Browse construction and IT companies, and read their profiles before you contact them.",
  },
  {
    title: "Quotations you can compare",
    desc: "Every quotation lists its items, prices, payment terms and delivery time in the same format.",
  },
  {
    title: "Know when something changes",
    desc: "Get a notification when a company sends a quotation for your project.",
  },
];

function SolutionSection() {
  return (
    <section
      id="solutions"
      className="mx-auto max-w-7xl px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-2 gap-12"
    >
      <h2 className="text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-balance">
        Less calling around, more building
      </h2>
      <div className="grid gap-9">
        {points.map(({ title, desc }) => (
          <div key={title}>
            <h3 className="text-xl">{title}</h3>
            <p className="mt-2 text-lg text-soft">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SolutionSection;
