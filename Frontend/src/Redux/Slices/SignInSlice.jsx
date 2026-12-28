import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

export const FetchData = createAsyncThunk("FetchUser", async (UserData, { rejectWithValue }) => {
  const Response = await fetch("http://localhost:5194/api/User/Login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",

    body: JSON.stringify(UserData),
  });
  if (!Response.ok) {
    return rejectWithValue(await Response.text());
  }

  return await Response.json();
});
const SignInSlice = createSlice({
  name: "SignInUser",
  initialState: {
    isloading: false,
    userInfo: null,
    error: null,
  },
  reducers: {
    ClearInfo: (state) => {
      userInfo: null;
      isloading: false;
      error: null;
    },
  },
  extraReducers: (builder) => {
    (builder.addCase(FetchData.pending, (state) => {
      state.isloading = true;
    }),
      builder.addCase(FetchData.fulfilled, (state, action) => {
        state.isloading = false;
        state.userInfo = action.payload;
        state.error = null;
      }),
      builder.addCase(FetchData.rejected, (state, action) => {
        state.isloading = false;
        state.error = true;
      }));
  },
});
export default SignInSlice.reducer;
export const { ClearInfo } = SignInSlice.actions;
