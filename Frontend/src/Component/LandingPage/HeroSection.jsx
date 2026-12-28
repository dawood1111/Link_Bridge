import { useState } from "react";
import photo from "../../Images/scott-blake-x-ghf9LjrVg-unsplash.jpg";
import { formatAmount, getTotals } from "../../utils/quotation";

// Example prices for the demo on the photo.
const pricePerDesk = 85;
const setupPrice = 1200;

function HeroSection() {
  const [desks, setDesks] = useState(40);
  const totals = getTotals({
    financialItems: [
      { quantity: desks, unitPrice: pricePerDesk },
      { quantity: 1, unitPrice: setupPrice },
    ],
    discountPercentage: 0,
    taxPercentage: 15,
  });
  const lines = [
    ["Cabling and sockets", desks * pricePerDesk],
    ["Rack and setup", setupPrice],
    ["VAT (15%)", totals.tax],
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-10 pt-6 sm:pt-8">
      <div className="grid lg:grid-cols-2 gap-x-12 gap-y-5 items-end">
        <h1 className="text-[2.6rem] sm:text-6xl font-medium leading-[1.03] tracking-[-0.04em] text-balance">
          Get quotations for your next build
        </h1>
        <p className="max-w-lg text-lg text-soft">
          Describe your construction or IT project once. Companies reply with a
          full quotation, so you can compare price, terms and delivery time.
        </p>
      </div>

      <div className="relative mt-9">
        <img
          src={photo}
          alt="Construction workers standing on a building site"
          className="w-full h-64 sm:h-[520px] object-cover object-[center_60%] rounded-2xl"
        />
        <div className="relative mx-3 -mt-16 sm:m-0 sm:absolute sm:top-10 sm:right-10 sm:w-[25rem] p-6 sm:p-7 bg-white rounded-xl max-sm:border max-sm:border-line tabular-nums">
          <p className="text-soft text-sm">Example quotation</p>
          <h2 className="text-xl mt-1">Network for a new office</h2>
          <label htmlFor="desks" className="flex justify-between mt-4 font-medium">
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
            className="w-full h-9 accent-brand cursor-pointer"
          />
          <dl className="mt-2">
            {lines.map(([name, amount]) => (
              <div key={name} className="flex justify-between py-1.5 text-soft">
                <dt>{name}</dt>
                <dd>{formatAmount(amount)}</dd>
              </div>
            ))}
            <div className="flex justify-between items-baseline mt-2 pt-3 border-t border-ink font-semibold">
              <dt>Total</dt>
              <dd className="text-2xl tracking-tight">
                {formatAmount(totals.grandTotal)} USD
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
