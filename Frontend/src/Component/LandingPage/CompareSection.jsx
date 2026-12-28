import { useState } from "react";
import { formatAmount, getTotals } from "../../utils/quotation";

// Three example answers to the same project.
const quotations = [
  {
    company: "Company A",
    weeks: 3,
    payment: "50% now, 50% on delivery",
    discountPercentage: 0,
    financialItems: [
      { description: "Cabling and sockets", quantity: 40, unitPrice: 85 },
      { description: "Rack and setup", quantity: 1, unitPrice: 1200 },
    ],
  },
  {
    company: "Company B",
    weeks: 6,
    payment: "30% now, 70% on delivery",
    discountPercentage: 5,
    financialItems: [
      { description: "Cabling and sockets", quantity: 40, unitPrice: 72 },
      { description: "Rack and setup", quantity: 1, unitPrice: 1100 },
    ],
  },
  {
    company: "Company C",
    weeks: 2,
    payment: "100% on delivery",
    discountPercentage: 0,
    financialItems: [
      { description: "Cabling and sockets", quantity: 40, unitPrice: 98 },
      { description: "Rack and setup", quantity: 1, unitPrice: 1350 },
      { description: "Wi-Fi access points", quantity: 3, unitPrice: 140 },
    ],
  },
].map((quotation) => ({
  ...quotation,
  totals: getTotals({ ...quotation, taxPercentage: 15 }),
}));

const sorts = {
  price: { label: "Lowest price", value: (q) => q.totals.grandTotal },
  time: { label: "Fastest delivery", value: (q) => q.weeks },
};
const highest = Math.max(...quotations.map((q) => q.totals.grandTotal));

// Laid out like the PDF that the app makes.
function Paper({ quotation }) {
  const { totals } = quotation;
  const lines = [
    ["Subtotal", totals.subtotal],
    ...(totals.discount > 0
      ? [[`Discount (${quotation.discountPercentage}%)`, -totals.discount]]
      : []),
    ["VAT (15%)", totals.tax],
  ];
  return (
    <div
      key={quotation.company}
      aria-live="polite"
      className="paper bg-white text-ink p-6 sm:p-9 rounded-sm shadow-[0_24px_60px_rgb(4_14_40/0.45)] tabular-nums"
    >
      <div className="flex justify-between items-start gap-4 pb-4 border-b-3 border-[#1a3c6e]">
        <div>
          <p className="text-xl font-semibold text-[#1a3c6e]">
            {quotation.company}
          </p>
          <p className="text-soft">Network for a new office</p>
        </div>
        <p className="px-4 py-2 bg-[#1a3c6e] text-white font-semibold">
          Quotation
        </p>
      </div>
      <table className="w-full mt-6 text-left">
        <thead className="text-sm text-soft">
          <tr>
            <th className="pb-2 font-medium">Item</th>
            <th className="pb-2 font-medium text-right">Qty</th>
            <th className="pb-2 font-medium text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {quotation.financialItems.map((item) => (
            <tr key={item.description} className="border-t border-line">
              <td className="py-2.5">{item.description}</td>
              <td className="py-2.5 text-right">{item.quantity}</td>
              <td className="py-2.5 text-right">
                {formatAmount(item.quantity * item.unitPrice)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="mt-4 pt-4 border-t border-line ml-auto sm:w-3/5">
        {lines.map(([label, amount]) => (
          <div key={label} className="flex justify-between py-1 text-soft">
            <dt>{label}</dt>
            <dd>{formatAmount(amount)}</dd>
          </div>
        ))}
        <div className="flex justify-between mt-2 px-3 py-2.5 bg-[#1a3c6e] text-white font-semibold">
          <dt>Total</dt>
          <dd>{formatAmount(totals.grandTotal)} USD</dd>
        </div>
      </dl>
      <p className="mt-6 text-sm text-soft">
        Payment: {quotation.payment}. Delivery: {quotation.weeks} weeks.
      </p>
    </div>
  );
}

function CompareSection() {
  const [sort, setSort] = useState("price");
  const [chosen, setChosen] = useState("Company B");
  const sorted = [...quotations].sort(
    (a, b) => sorts[sort].value(a) - sorts[sort].value(b),
  );

  return (
    <section id="compare" className="mt-20 sm:mt-28 bg-[#0B2356] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 py-20 sm:py-28">
        <h2 className="max-w-3xl text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.04em] text-balance">
          Three companies answered. Which one would you choose?
        </h2>
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-10 mt-12 items-start">
          <div>
            <p className="text-lg text-white/85 max-w-prose">
              Every quotation uses the same layout, so the differences are easy
              to see. Choose one to open it. These are examples.
            </p>
            <div role="group" aria-label="Sort quotations" className="flex flex-wrap gap-2 mt-7">
              {Object.entries(sorts).map(([key, { label }]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={sort === key}
                  onClick={() => {
                    setSort(key);
                    const first = [...quotations].sort(
                      (a, b) => sorts[key].value(a) - sorts[key].value(b),
                    )[0];
                    setChosen(first.company);
                  }}
                  className={`min-h-11 px-4 rounded-lg font-medium outline-white ${sort === key ? "bg-white text-ink" : "bg-white/12 hover:bg-white/20"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <ul className="mt-5">
              {sorted.map((q) => {
                const active = q.company === chosen;
                return (
                  <li key={q.company} className="border-t border-white/25">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setChosen(q.company)}
                      className={`w-[calc(100%+2rem)] text-left py-5 px-4 -mx-4 rounded-lg outline-white tabular-nums ${active ? "bg-white/12" : "hover:bg-white/6"}`}
                    >
                      <span className="flex justify-between items-baseline gap-4">
                        <span className="text-xl font-semibold">{q.company}</span>
                        <span className="text-xl font-semibold">
                          {formatAmount(q.totals.grandTotal)} USD
                        </span>
                      </span>
                      <span className="block h-2 mt-3 rounded-full bg-white/15">
                        <span
                          className={`block h-full rounded-full ${active ? "bg-[#FFC94A]" : "bg-white/55"}`}
                          style={{ width: `${(q.totals.grandTotal / highest) * 100}%` }}
                        />
                      </span>
                      <span className="flex justify-between gap-4 mt-3 text-white/85">
                        <span>{q.payment}</span>
                        <span className="shrink-0">{q.weeks} weeks</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <Paper quotation={quotations.find((q) => q.company === chosen)} />
        </div>
      </div>
    </section>
  );
}

export default CompareSection;
