// Same steps as QuotationPDFServices.cs, so the website and the PDF show the same total.
export function getTotals({ financialItems, discountPercentage, taxPercentage }) {
  const subtotal = financialItems.reduce(
    (sum, item) =>
      sum + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
    0,
  );
  const discount = subtotal * ((Number(discountPercentage) || 0) / 100);
  const tax = (subtotal - discount) * ((Number(taxPercentage) || 0) / 100);
  return { subtotal, discount, tax, grandTotal: subtotal - discount + tax };
}

export const formatAmount = (amount) =>
  amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// A draft of the quotation is kept in the browser, one for each project.
const draftKey = (projectId) => `quotation-draft-${projectId ?? "new"}`;

export function loadDraft(projectId) {
  try {
    return JSON.parse(localStorage.getItem(draftKey(projectId)));
  } catch {
    return null;
  }
}

export const saveDraft = (projectId, values) =>
  localStorage.setItem(draftKey(projectId), JSON.stringify(values));

export const clearDraft = (projectId) =>
  localStorage.removeItem(draftKey(projectId));
