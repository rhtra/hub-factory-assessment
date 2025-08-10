import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface User {
  email?: string;
  uid?: string;
}

const initialState: User = {
  email: "",
  uid: "",
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state = action.payload;
    },
  },
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;
