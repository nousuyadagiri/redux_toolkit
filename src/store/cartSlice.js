import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    add(state, action) {
      state.push(action.payload);
    },

    remove(state, action) {
      const result = state.filter((item) => item.id !== action.payload);
      console.log(result);
      return result;
    },
  },
});

export const { add, remove } = cartSlice.actions;
export default cartSlice.reducer;
