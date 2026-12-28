import React, { Component, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  CloseModal,
  OpenConfirm,
  CloseConfirm,
  OpenModal,
} from "../../Redux/Slices/ModalSlice";
import { useDispatch } from "react-redux";
import {
  FaBuilding,
  FaFileInvoiceDollar,
  FaRegHandshake,
  FaGlobe,
  FaPlus,
  FaTrash,
} from "react-icons/fa";
import { useState } from "react";
import { PostData } from "../../Redux/Slices/PostQuotationSlice";
import { Confirm } from "semantic-ui-react";
import { useNavigate, useLocation } from "react-router-dom";
import { QuotationFormSchema } from "../../Schema/Schema";
import { useFormik } from "formik";
import { set } from "date-fns";
import { NotificationData } from "../../Redux/Slices/NotificationSlice";
import { ConfirmModal } from "../ConfirmModal";

// Same steps as QuotationPDFServices.cs, so the form and the PDF show the same total.
function getTotals(values) {
  const subtotal = values.financialItems.reduce(
    (sum, item) =>
      sum + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
    0,
  );
  const discount = subtotal * (values.discountPercentage / 100);
  const tax = (subtotal - discount) * (values.taxPercentage / 100);
  return { subtotal, discount, tax, grandTotal: subtotal - discount + tax };
}

const formatAmount = (amount) =>
  amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export function QuotationPage() {
  const location = useLocation();
  const item = location.state?.item;

  const dispatch = useDispatch();

  const ModalState = useSelector((state) => state.modal || {});

  const Navigate = useNavigate();
  const OnSubmit = () => {
    setShowConfirm(true);
  };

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
  const { errors, values, handleSubmit, handleChange, setFieldValue } =
    useFormik({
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
        projectId: item?.id || null,
      },
      validationSchema: QuotationFormSchema,

      onSubmit: (values) => {
        dispatch(OpenModal("QuotationForm"));
      },
    });

  const totals = getTotals(values);

  const HandleConfirm = async () => {
    const DataForm = {
      ...values,
    };

    const result = await dispatch(PostData(DataForm));
    const notificationResult = await dispatch(
      NotificationData({
        ReceiverId: item?.userId || "",
        Message: "has submitted quotation for your project",
        Type: "Quotation",
      }),
    );

    if (PostData.fulfilled.match(result)) {
      Navigate("/MainPage/HomePage");
    }
  };

  const HandleDelete = (index) => {
    //splice the financial items array to remove the item at the specified index and should create copy of the array
    const UpdateFinancial = [...values.financialItems];
    UpdateFinancial.splice(index, 1);
    setFieldValue("financialItems", UpdateFinancial);
  };

  return (
    <div className="flex justify-center min-h-screen bg-gray-100 sm:px-4 sm:py-6 font-[Poppins,sans-serif]">
      <form action="" onSubmit={handleSubmit} className="w-full max-w-5xl">
        <div className="bg-white shadow-sm flex flex-col rounded-sm">
          {/* HEADER SECTION */}
          <div className="px-5 sm:px-8 pt-7 bg-white border-none flex justify-between items-end">
            <div>
              <h1 className="text-3xl! font-semibold! text-[#0c2b78]! m-0!">
                Quotation
              </h1>
              <p className="text-gray-600 mt-1">
                {values.quotationNumber}, {values.date}
              </p>
            </div>
            <div className="text-right space-y-1">
              <div className="flex items-center gap-2 justify-end text-sm"></div>
            </div>
          </div>

          {/* SCROLLABLE CONTENT */}
          <div className="p-5 sm:p-8 flex-1 space-y-8">
            {/* ROW 1: COMPANY & CLIENT PROFILES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column: Your Company */}
              <div className="space-y-4">
                <p className="flex items-center gap-2  text-[#0c2b78]  font-semibold">
                  <FaBuilding /> Your company
                </p>

                <textarea
                  name="companyHistory"
                  placeholder="Company history"
                  className="w-full  bg-gray-100 h-36  pl-3 pr-3 pt-2 pb-2 border-none rounded-sm focus:ring-2 ring-slate-800 outline-none transition  text-sm"
                  value={values.companyHistory}
                  onChange={handleChange}
                />
                {errors.companyHistory && (
                  <p className="text-red-500 text-xs">
                    {errors.companyHistory}
                  </p>
                )}
              </div>

              <div className="space-y-4 ">
                <p className="flex items-center gap-2  text-[#0c2b78]  font-semibold">
                  <FaGlobe /> Client and achievements
                </p>
                <input
                  name="clientCompany"
                  placeholder="Client company"
                  className="w-full bg-gray-100 pl-3 pr-3 pt-2 pb-2 border-none rounded-sm focus:ring-2 ring-slate-800 outline-none transition"
                  value={values.clientCompany}
                  onChange={handleChange}
                />
                {errors.clientCompany && (
                  <p className="text-red-500 text-xs">{errors.clientCompany}</p>
                )}
                <div className="space-y-2">
                  <label className="block text-sm text-gray-600">
                    Key achievements
                  </label>
                  <div className="flex flex-col items-start gap-2">
                    {values.keyAchievements.map((achievement, index) => (
                      <div key={index} className="flex items-center gap-2 w-full">
                        <input
                          name={`keyAchievements[${index}]`}
                          value={values.keyAchievements[index]}
                          placeholder="e.g. ISO 9001 Certified"
                          className="flex-1 bg-gray-100 p-2 text-sm border-none rounded-md outline-none"
                          onChange={handleChange}
                        />
                      </div>
                    ))}

                    <button
                      className="bg-slate-200 p-2 rounded hover:bg-slate-300 transition text-slate-600 block cursor-pointer"
                      type="button"
                      onClick={() => AddKeyAcheviment()}
                    >
                      <span className="flex items-center gap-2 text-sm">
                        <FaPlus size={10} /> Add achievement
                      </span>
                    </button>
                  </div>
                  {errors.keyAchievements && (
                    <p className="text-red-500 text-xs ">
                      {errors.keyAchievements}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-3 ">
              <p className="flex items-center gap-2 font-semibold text-[#0c2b78]">
                <FaFileInvoiceDollar className="bg-whit text-[#0c2b78]" />{" "}
                Costs
              </p>

              <div className="bg-white border border-slate-200 rounded-sm overflow-x-auto">
                <table className="w-full min-w-[640px] text-left border-collapse">
                  <thead className="bg-slate-100 border-b text-sm text-[#0c2b78]">
                    <tr>
                      <th className="px-4 py-3 text-center w-19">Item</th>
                      <th className="px-4 py-3">Description</th>
                      <th className="px-4 py-3 w-24">Unit</th>
                      <th className="px-4 py-3 w-24 text-center">Qty</th>
                      <th className="px-4 py-3 w-32">Unit price</th>
                      <th className="px-4 py-3 w-32 text-right">Total</th>
                      <th className="px-4 py-3 w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-sm">
                    {values.financialItems.map((item, index) => (
                      <tr
                        className="hover:bg-slate-50/50 transition"
                        key={index}
                      >
                        {/* Item Number */}
                        <td className="px-4 py-3 text-center font-mono">
                          {item.itemNo}
                        </td>

                        {/* Description */}
                        <td className="px-4 py-3">
                          <input
                            name={`financialItems[${index}].description`}
                            className="w-full bg-transparent outline-none font-medium border-none"
                            placeholder="What this item covers"
                            value={values.financialItems[index].description}
                            onChange={handleChange}
                          />
                          {errors.financialItems?.[index]?.description && (
                            <p className="text-red-500 text-xs">
                              {errors.financialItems?.[index]?.description}
                            </p>
                          )}
                        </td>

                        {/* Unit */}
                        <td className="px-4 py-3">
                          <input
                            name={`financialItems[${index}].unit`}
                            className="w-full bg-transparent outline-none"
                            placeholder="e.g. M2"
                            value={values.financialItems[index].unit}
                            onChange={handleChange}
                          />
                          {errors.financialItems?.[index]?.unit && (
                            <p className="text-red-500 text-xs">
                              {errors.financialItems?.[index]?.unit}
                            </p>
                          )}
                        </td>

                        {/* Quantity */}
                        <td className="px-4 py-3">
                          <input
                            name={`financialItems[${index}].quantity`}
                            className="w-full bg-transparent outline-none text-center"
                            placeholder="0"
                            value={values.financialItems[index].quantity}
                            onChange={handleChange}
                          />
                          {errors.financialItems?.[index]?.quantity && (
                            <p className="text-red-500 text-xs">
                              {errors.financialItems?.[index]?.quantity}
                            </p>
                          )}
                        </td>

                        {/* Price */}
                        <td className="px-4 py-3 font-mono font-bold">
                          <input
                            name={`financialItems[${index}].unitPrice`}
                            className="w-full bg-transparent outline-none"
                            placeholder="0.00"
                            value={values.financialItems[index].unitPrice}
                            onChange={handleChange}
                          />
                          {errors.financialItems?.[index]?.unitPrice && (
                            <p className="text-red-500 text-xs">
                              {errors.financialItems?.[index]?.unitPrice}
                            </p>
                          )}
                        </td>

                        {/* Line total */}
                        <td className="px-4 py-3 text-right tabular-nums">
                          {formatAmount(
                            (Number(item.quantity) || 0) *
                              (Number(item.unitPrice) || 0),
                          )}
                        </td>

                        {/* Delete Button */}
                        <td className="px-4 py-3">
                          <button
                            className="p-2 text-slate-500 hover:text-red-600 transition cursor-pointer"
                            type="button"
                            aria-label={`Delete item ${item.itemNo}`}
                            onClick={() => HandleDelete(index)}
                          >
                            <FaTrash size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button
                  type="button"
                  className="w-full py-4 text-sm font-medium text-[#0c2b78] hover:bg-slate-100 cursor-pointer transition border-t border-slate-200 flex items-center justify-center gap-2"
                  onClick={AddFinancialItems}
                >
                  <FaPlus size={10} /> Add item
                </button>
              </div>
            </div>

            {/* SECTION 3: TERMS & ADDITIONAL INFO */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className=" ">
                <p className="flex items-center gap-2 font-semibold text-[#0c2b78] pb-3">
                  <FaRegHandshake /> Payment and delivery
                </p>
                <textarea
                  placeholder="Payment terms"
                  className="w-full bg-gray-100 p-3 mb-2 border-none rounded-sm h-24 text-sm"
                  name="paymentTerms"
                  value={values.paymentTerms}
                  onChange={handleChange}
                />
                {errors.paymentTerms && (
                  <p className="text-red-500 text-xs">{errors.paymentTerms}</p>
                )}
                <textarea
                  placeholder="Delivery timeline"
                  className="w-full bg-gray-100 p-3 mb-2 border-none rounded-sm h-24 text-sm "
                  value={values.deliveryTimeline}
                  name="deliveryTimeline"
                  onChange={handleChange}
                />
                {errors.deliveryTimeline && (
                  <p className="text-red-500 text-xs">
                    {errors.deliveryTimeline}
                  </p>
                )}
              </div>
              <div className="  ">
                <p className="flex items-center gap-2 font-semibold text-[#0c2b78] pb-3">
                  <FaRegHandshake /> Terms and notes
                </p>
                <textarea
                  placeholder="Terms and conditions"
                  className="w-full bg-gray-100 p-3 mb-2 border-none rounded-sm h-24 text-sm"
                  name="termsAndConditions"
                  value={values.termsAndConditions}
                  onChange={handleChange}
                />
                {errors.termsAndConditions && (
                  <p className="text-red-500 text-xs">
                    {errors.termsAndConditions}
                  </p>
                )}
                <textarea
                  placeholder="Notes"
                  className="w-full bg-gray-100 p-3 mb-2 border-none rounded-sm h-24 text-sm"
                  value={values.notes}
                  name="notes"
                  onChange={handleChange}
                />
                {errors.notes && (
                  <p className="text-red-500 text-xs">{errors.notes}</p>
                )}
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-8 py-5 bg-[#0c2b78] text-white flex flex-wrap gap-5 justify-between items-center rounded-b-sm">
            <dl className="flex flex-wrap items-end gap-x-10 gap-y-3 m-0 tabular-nums">
              <div>
                <dt className="text-sm text-white/80">Subtotal</dt>
                <dd className="m-0">{formatAmount(totals.subtotal)}</dd>
              </div>
              {totals.discount > 0 && (
                <div>
                  <dt className="text-sm text-white/80">
                    Discount ({values.discountPercentage}%)
                  </dt>
                  <dd className="m-0">-{formatAmount(totals.discount)}</dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-white/80">
                  {values.taxLabel} ({values.taxPercentage}%)
                </dt>
                <dd className="m-0">{formatAmount(totals.tax)}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/80">Grand total</dt>
                <dd className="m-0 text-2xl font-semibold">
                  {formatAmount(totals.grandTotal)} {values.currency}
                </dd>
              </div>
            </dl>
            <button
              type="submit"
              className="bg-white text-[#0c2b78] px-7 py-3 rounded-sm font-semibold hover:bg-slate-100 transition cursor-pointer"
            >
              Submit quotation
            </button>
          </div>

          <ConfirmModal
            Title={"Submit quotation"}
            Message={"The client will receive it straight away."}
            modalName={"QuotationForm"}
            OnConfirm={HandleConfirm}
          />
        </div>
      </form>
    </div>
  );
}

export default QuotationPage;
