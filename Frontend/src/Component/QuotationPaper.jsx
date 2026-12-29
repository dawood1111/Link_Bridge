import { formatAmount, getTotals } from "../utils/quotation";

// A quotation laid out like the PDF that the app makes.
export function QuotationPaper({
  company,
  subject,
  reference,
  items,
  discountPercentage = 0,
  taxPercentage = 15,
  taxLabel = "VAT",
  currency = "USD",
  payment,
  delivery,
}) {
  const totals = getTotals({
    financialItems: items,
    discountPercentage,
    taxPercentage,
  });
  const lines = [
    ["Subtotal", totals.subtotal],
    ...(totals.discount > 0
      ? [[`Discount (${discountPercentage}%)`, -totals.discount]]
      : []),
    ...(Number(taxPercentage) > 0
      ? [[`${taxLabel} (${taxPercentage}%)`, totals.tax]]
      : []),
  ];

  return (
    <div className="bg-white text-ink p-6 sm:p-8 rounded-sm tabular-nums wrap-anywhere">
      <div className="flex justify-between items-start gap-4 pb-4 border-b-3 border-[#1a3c6e]">
        <div>
          <p className="text-xl font-semibold text-[#1a3c6e]">{company}</p>
          <p className="text-soft">{subject}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="px-4 py-2 bg-[#1a3c6e] text-white font-semibold">
            Quotation
          </p>
          {reference && <p className="mt-2 text-sm text-soft">{reference}</p>}
        </div>
      </div>
      <table className="w-full mt-6 text-left">
        <thead className="text-sm text-soft">
          <tr>
            <th className="pb-2 font-medium">Item</th>
            <th className="pb-2 pl-3 font-medium text-right">Qty</th>
            <th className="pb-2 pl-3 font-medium text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index} className="border-t border-line">
              <td className="py-2.5">
                {item.description || (
                  <span className="text-soft">Item {index + 1}</span>
                )}
              </td>
              <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                {item.quantity} {item.unit}
              </td>
              <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                {formatAmount(
                  (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="mt-4 pt-4 border-t border-line ml-auto sm:w-3/4">
        {lines.map(([label, amount]) => (
          <div key={label} className="flex justify-between py-1 text-soft">
            <dt>{label}</dt>
            <dd>{formatAmount(amount)}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-3 mt-2 px-3 py-2.5 bg-[#1a3c6e] text-white font-semibold">
          <dt>Total</dt>
          <dd>
            {formatAmount(totals.grandTotal)} {currency}
          </dd>
        </div>
      </dl>
      {(payment || delivery) && (
        <p className="mt-6 text-sm text-soft whitespace-pre-line">
          {payment && `Payment: ${payment}\n`}
          {delivery && `Delivery: ${delivery}`}
        </p>
      )}
    </div>
  );
}
