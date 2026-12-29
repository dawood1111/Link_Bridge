import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { FaPlus, FaTimes } from "react-icons/fa";
import { OpenModal } from "../../Redux/Slices/ModalSlice";
import { NotificationData } from "../../Redux/Slices/NotificationSlice";
import { PostData } from "../../Redux/Slices/PostQuotationSlice";
import { QuotationFormSchema } from "../../Schema/Schema";
import {
  clearDraft,
  formatAmount,
  getTotals,
  loadDraft,
  saveDraft,
} from "../../utils/quotation";
import { ConfirmModal } from "../ConfirmModal";
import { QuotationPaper } from "../QuotationPaper";
import { Alert, Field, primaryButton, quietButton } from "../ui";

const currencies = ["USD", "JOD", "SAR", "AED", "EUR"];

export function QuotationPage() {
  const location = useLocation();
  const item = location.state?.item;

  const dispatch = useDispatch();

  const Navigate = useNavigate();
  const AddFinancialItems = () => {
    const newItem = {
      itemNo: (values.financialItems.length + 1).toString(),
      description: "",
      unit: "pcs",
      quantity: 1,
      unitPrice: 0,
    };

    setFieldValue("financialItems", [...values.financialItems, newItem]);
  };
  const AddKeyAcheviment = () => {
    setFieldValue("keyAchievements", [...values.keyAchievements, ""]);
  };
  const projectId = item?.id || null;
  const [draft, setDraft] = useState(() => loadDraft(projectId));

  const {
    errors: allErrors,
    values,
    dirty,
    submitCount,
    handleSubmit,
    handleChange,
    setFieldValue,
    setValues,
    initialValues,
  } = useFormik({
      initialValues: {
        quotationNumber: `QT-${Math.floor(Math.random() * 10000)}`,
        date: new Date().toISOString().split("T")[0],
        companyName: "",
        companyEmail: "",
        discountPercentage: 0,
        taxPercentage: 15,
        taxLabel: "VAT",
        currency: "USD",
        pdFurl: "",
        companyHistory: "",
        clientCompany: "",
        keyAchievements: [""],
        financialItems: [
          {
            itemNo: "1",
            description: "",
            unit: "pcs",
            quantity: 1,
            unitPrice: 0,
          },
        ],
        paymentTerms: "",
        deliveryTimeline: "",
        termsAndConditions: "",
        notes: "",
        aboutCompaniesId: null,
        userId: item?.userId || "",
        projectId,
      },
      validationSchema: QuotationFormSchema,

      onSubmit: (values) => {
        dispatch(OpenModal("QuotationForm"));
      },
    });

  // Errors appear after the first try to submit, not while the form is still being filled in.
  const errors = submitCount > 0 ? allErrors : {};
  const totals = getTotals(values);

  useEffect(() => {
    if (dirty) saveDraft(projectId, values);
  }, [dirty, projectId, values]);

  const RestoreDraft = () => {
    // The ids come from the project that is open now, not from the draft.
    const { userId, projectId: id } = initialValues;
    setValues({ ...draft, userId, projectId: id }, false);
    setDraft(null);
  };

  const [failed, setFailed] = useState(false);

  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    error: errors[name],
  });

  const HandleConfirm = async () => {
    const DataForm = {
      ...values,
      discountPercentage: Number(values.discountPercentage) || 0,
      taxPercentage: Number(values.taxPercentage) || 0,
    };

    const result = await dispatch(PostData(DataForm));
    setFailed(!PostData.fulfilled.match(result));

    if (PostData.fulfilled.match(result)) {
      clearDraft(projectId);
      await dispatch(
        NotificationData({
          ReceiverId: item?.userId || "",
          Message: "has submitted quotation for your project",
          Type: "Quotation",
        }),
      );
      Navigate("/MainPage/HomePage");
    }
  };

  const HandleDelete = (index) => {
    //splice the financial items array to remove the item at the specified index and should create copy of the array
    const UpdateFinancial = [...values.financialItems];
    UpdateFinancial.splice(index, 1);
    setFieldValue(
      "financialItems",
      UpdateFinancial.map((row, i) => ({ ...row, itemNo: String(i + 1) })),
    );
  };

  return (
    <div className="min-h-screen bg-mist">
      <header className="bg-white border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 h-18 flex items-center justify-between">
          <Link to="/MainPage/HomePage" className="font-semibold text-xl">
            LinkBridge
          </Link>
          <Link to="/MainPage/HomePage" className={quietButton}>
            Back to projects
          </Link>
        </div>
      </header>

      <main>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto max-w-7xl px-4 sm:px-8 py-8 grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-8 items-start"
      >
        <div className="grid gap-5">
          <div>
            <h1 className="text-3xl">Write a quotation</h1>
            <p className="mt-1 text-soft">
              {item?.projectTitle
                ? `For ${item.projectTitle}. Your draft is saved in this browser.`
                : "Your draft is saved in this browser."}
            </p>
          </div>

          {draft && !dirty && (
            <div className="p-4 bg-[#FFF3D6] rounded-xl flex flex-wrap items-center justify-between gap-3">
              <p>You have an unfinished draft of this quotation.</p>
              <div className="flex gap-2">
                <button type="button" onClick={RestoreDraft} className={primaryButton}>
                  Continue draft
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearDraft(projectId);
                    setDraft(null);
                  }}
                  className={quietButton}
                >
                  Delete it
                </button>
              </div>
            </div>
          )}

          <section className="p-5 sm:p-7 bg-white rounded-xl grid gap-5">
            <h2 className="text-xl">Client and company</h2>
            <Field {...field("clientCompany")} label="Client's company" />
            <Field {...field("companyHistory")} as="textarea" label="About your company" />
            <div>
              <p className="mb-1 font-medium">Certificates and achievements</p>
              <div className="grid gap-2">
                {values.keyAchievements.map((achievement, index) => (
                  <input
                    key={index}
                    name={`keyAchievements[${index}]`}
                    aria-label={`Achievement ${index + 1}`}
                    placeholder="e.g. ISO 9001 certified"
                    value={achievement}
                    onChange={handleChange}
                    className="w-full min-h-12 px-3 border border-[#8496a9] rounded-lg bg-white"
                  />
                ))}
              </div>
              {typeof errors.keyAchievements === "string" && (
                <p className="mt-1 text-sm text-red-700">{errors.keyAchievements}</p>
              )}
              <button type="button" onClick={AddKeyAcheviment} className={`${quietButton} mt-2`}>
                <FaPlus size={11} aria-hidden="true" /> Add another
              </button>
            </div>
          </section>

          <section className="p-5 sm:p-7 bg-white rounded-xl">
            <h2 className="text-xl">Costs</h2>
            <ul className="mt-4 grid gap-6">
              {values.financialItems.map((row, index) => {
                const cell = (name) => ({
                  name: `financialItems[${index}].${name}`,
                  value: row[name],
                  onChange: handleChange,
                  error: errors.financialItems?.[index]?.[name],
                });
                return (
                  <li key={index} className="grid grid-cols-3 gap-3 pb-6 border-b border-line">
                    <div className="col-span-3 flex items-end gap-2">
                      <div className="flex-1">
                        <Field {...cell("description")} label={`Item ${index + 1}`} />
                      </div>
                      {values.financialItems.length > 1 && (
                        <button
                          type="button"
                          aria-label={`Delete item ${index + 1}`}
                          onClick={() => HandleDelete(index)}
                          className="self-start mt-7 w-12 h-12 shrink-0 rounded-lg flex items-center justify-center text-soft hover:bg-red-50 hover:text-red-700"
                        >
                          <FaTimes aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <Field {...cell("quantity")} label="Quantity" type="number" min="0" step="any" />
                    <Field {...cell("unit")} label="Unit" />
                    <Field {...cell("unitPrice")} label="Unit price" type="number" min="0" step="any" />
                  </li>
                );
              })}
            </ul>
            <button type="button" onClick={AddFinancialItems} className={`${quietButton} mt-4`}>
              <FaPlus size={11} aria-hidden="true" /> Add item
            </button>
            <div className="grid grid-cols-3 gap-3 mt-7">
              <Field {...field("currency")} as="select" label="Currency">
                {currencies.map((code) => (
                  <option key={code}>{code}</option>
                ))}
              </Field>
              <Field {...field("discountPercentage")} type="number" min="0" max="100" step="any" label="Discount %" />
              <Field {...field("taxPercentage")} type="number" min="0" max="100" step="any" label={`${values.taxLabel} %`} />
            </div>
          </section>

          <section className="p-5 sm:p-7 bg-white rounded-xl grid sm:grid-cols-2 gap-5">
            <h2 className="sm:col-span-2 text-xl">Terms</h2>
            <Field {...field("paymentTerms")} as="textarea" label="Payment" />
            <Field {...field("deliveryTimeline")} as="textarea" label="Delivery time" />
            <Field {...field("termsAndConditions")} as="textarea" label="Conditions" />
            <Field {...field("notes")} as="textarea" label="Notes" />
          </section>
        </div>

        <section className="lg:sticky lg:top-6 grid gap-4" aria-label="Preview">
          <h2 className="text-xl max-lg:mt-4">What the client will see</h2>
          <div className="shadow-[0_16px_40px_rgb(19_38_58/0.14)] lg:max-h-[calc(100vh-13rem)] lg:overflow-y-auto">
            <QuotationPaper
              company="Your company"
              subject={values.clientCompany && `For ${values.clientCompany}`}
              reference={values.quotationNumber}
              items={values.financialItems}
              discountPercentage={values.discountPercentage}
              taxPercentage={values.taxPercentage}
              taxLabel={values.taxLabel}
              currency={values.currency}
              payment={values.paymentTerms}
              delivery={values.deliveryTimeline}
            />
          </div>
          {submitCount > 0 && Object.keys(errors).length > 0 && (
            <Alert>Some answers are missing. Check the fields marked in red.</Alert>
          )}
          {failed && (
            <Alert>
              We couldn't send your quotation. It's saved as a draft, so you can
              try again.
            </Alert>
          )}
          <button type="submit" className={primaryButton}>
            Submit quotation, {formatAmount(totals.grandTotal)} {values.currency}
          </button>
        </section>
      </form>
      </main>
      <ConfirmModal
        Title="Submit quotation"
        Message="The client will receive it straight away."
        modalName="QuotationForm"
        OnConfirm={HandleConfirm}
      />
    </div>
  );
}

export default QuotationPage;
