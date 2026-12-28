import construction from "../../Images/work-construction.webp";
import network from "../../Images/work-network.webp";
import cameras from "../../Images/work-cameras.webp";

const kinds = [
  {
    img: construction,
    alt: "A truck driving out of a tunnel under construction",
    title: "Construction",
    desc: "New buildings, repairs and site work.",
    place: "lg:col-span-7 lg:row-span-2",
    size: "h-72 lg:h-[620px]",
  },
  {
    img: network,
    alt: "Network cables plugged into a switch",
    title: "Networks",
    desc: "Cabling, switches and Wi-Fi.",
    place: "lg:col-span-5",
    size: "h-60 lg:h-[252px]",
  },
  {
    img: cameras,
    alt: "A security camera on a wall",
    title: "Security cameras",
    desc: "Indoor and outdoor systems.",
    place: "lg:col-span-5",
    size: "h-60 lg:h-[252px]",
  },
];

function WorkSection() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 sm:px-10 py-20 sm:py-28">
      <div className="grid lg:grid-cols-2 gap-x-12 gap-y-4 items-end">
        <h2 className="text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.04em] text-balance">
          From the tunnel to the server room
        </h2>
        <p className="max-w-lg text-lg text-soft">
          Post the work you need. Add photos, a budget and dates, so companies
          can give you a serious price.
        </p>
      </div>
      <div className="grid lg:grid-cols-12 gap-x-6 gap-y-8 mt-12">
        {kinds.map(({ img, alt, title, desc, place, size }) => (
          <figure key={title} className={`m-0 ${place}`}>
            <img
              src={img}
              alt={alt}
              loading="lazy"
              className={`w-full object-cover rounded-2xl ${size}`}
            />
            <figcaption className="mt-3 flex flex-wrap gap-x-3">
              <span className="font-semibold">{title}</span>
              <span className="text-soft">{desc}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default WorkSection;
