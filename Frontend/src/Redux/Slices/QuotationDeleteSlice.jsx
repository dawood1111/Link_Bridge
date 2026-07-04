import { createAsyncThunk } from "@reduxjs/toolkit";
export const DeleteQuotationRequest = createAsyncThunk(
  "QuotationDelete",
  async (Id) => {
    console.log("Deleting Quotation Request with id:", Id);

      const response=await fetch(
          `http://linkbridge01.runasp.net/api/quotations/DeleteQuotationsRequest?Id=${Id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },

        credentials: "include",
      },
      );
    
    if (!response.ok) {
      throw new Error("Failed to delete Quotation Request");
    }
    return Id;
  },
);
