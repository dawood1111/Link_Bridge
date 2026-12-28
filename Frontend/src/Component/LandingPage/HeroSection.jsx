import { useState } from "react";
import { Link } from "react-router-dom";
import { formatAmount, getTotals } from "../../utils/quotation";

// Example prices for the demo on the bridge.
const pricePerDesk = 85;
const setupPrice = 1200;

// The two main cables, and a hanger every 40 units along the deck.
const towers = [380, 1060];
const cable = "M-40 250 Q190 330 380 60 Q720 480 1060 60 Q1250 330 1480 250";
const curve = (a, b, c, t) =>
  (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t ** 2 * c;
const hangers = Array.from({ length: 16 }, (_, i) => {
  const t = (i + 1) / 17;
  return [380 + 680 * t, curve(60, 480, 60, t)];
});

function Bridge() {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 w-full h-[420px]"
      fill="none"
      stroke="#FB923C"
    >
      {hangers.map(([x, y]) => (
        <path key={x} d={`M${x} ${y}V340`} strokeWidth="1.5" opacity=".55" />
      ))}
      <path d={cable} strokeWidth="5" pathLength="1" className="bridge-cable" />
      {towers.map((x) => (
        <path
          key={x}
          d={`M${x - 13} 420V52M${x + 13} 420V52M${x - 13} 130h26M${x - 13} 220h26M${x - 13} 300h26`}
          strokeWidth="7"
        />
      ))}
      <path d="M-40 344H1480" strokeWidth="13" />
      <path d="M-40 362H1480" strokeWidth="3" opacity=".6" />
    </svg>
  );
}

function HeroSection() {
  const [desks, setDesks] = useState(40);
  const items = [
    { description: "Cabling and sockets", quantity: desks, unitPrice: pricePerDesk },
    { description: "Rack and setup", quantity: 1, unitPrice: setupPrice },
  ];
  const totals = getTotals({
    financialItems: items,
    discountPercentage: 0,
    taxPercentage: 15,
  });

  return (
    <section className="relative overflow-hidden bg-[#0a1f57] text-white">
      <Bridge />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-28 pb-24">
        <h1 className="max-w-4xl text-[2.6rem]! sm:text-7xl! font-bold! leading-[1.02]! tracking-[-0.035em] text-white! text-balance m-0!">
          <span className="block">Your project here.</span>{" "}
          <span className="block">The right company there.</span>
        </h1>
        <p className="max-w-xl mt-6! mb-0! text-lg text-white/90">
          LinkBridge connects people who need construction or IT work with the
          companies that do it.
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
            className="border border-white/70 bg-[#0a1f57] text-white! px-7 py-3.5 rounded-sm font-medium hover:bg-[#060f24]! transition-colors"
          >
            See how it works
          </a>
        </div>

        <div className="mt-16 md:mt-32 grid grid-cols-1 md:grid-cols-[20rem_24rem] justify-between items-end gap-6 text-[#060f24]">
          <div className="bg-white p-6 rounded-sm shadow-2xl">
            <p className="text-sm text-slate-600 m-0!">Example project</p>
            <h2 className="text-xl! font-semibold! mt-1! mb-4!">
              Network for a new office
            </h2>
            <label htmlFor="desks" className="flex justify-between font-medium">
              Desks <output htmlFor="desks">{desks}</output>
            </label>
            <input
              id="desks"
              type="range"
              min="5"
              max="150"
              step="5"
              value={desks}
              onChange={(event) => setDesks(Number(event.target.value))}
              className="w-full h-9 accent-[#0c2b78] cursor-pointer"
            />
            <p className="text-slate-700 m-0!">
              Move the slider and watch the quotation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-sm shadow-2xl tabular-nums">
            <p className="text-sm text-slate-600 m-0!">Example quotation</p>
            <dl className="m-0! mt-3! grid grid-cols-[1fr_auto] gap-x-4 gap-y-2">
              {items.map((item) => (
                <div key={item.description} className="contents">
                  <dt>
                    {item.description}
                    {item.quantity > 1 && (
                      <span className="text-slate-600">
                        , {item.quantity} × {item.unitPrice}
                      </span>
                    )}
                  </dt>
                  <dd className="m-0! text-right">
                    {formatAmount(item.quantity * item.unitPrice)}
                  </dd>
                </div>
              ))}
              <dt>VAT (15%)</dt>
              <dd className="m-0! text-right">{formatAmount(totals.tax)}</dd>
            </dl>
            <p className="flex justify-between items-baseline mt-4! mb-0! pt-3 border-t-2 border-[#0c2b78] font-semibold">
              Total
              <span className="text-3xl tracking-tight text-[#0c2b78]">
                {formatAmount(totals.grandTotal)} USD
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
