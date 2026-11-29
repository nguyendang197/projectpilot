import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    change: (state: any, action: any) => {
      state.value = Number(action.payload);
    },
    increment: (state: any) => {
      state.value += 1;
    },
    decrement: (state: any) => {
      state.value -= 1;
    },
    incrementByAmount: (state: any, action: any) => {
      state.value += action.payload;
    },
  },
});

export const { change, increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;
