import { configureStore, createSlice } from "@reduxjs/toolkit";

const menuModalInitialState = { isOpen: false };
const menuModalSlice = createSlice({
  name: "menuModal",
  initialState: menuModalInitialState,
  reducers: {
    openCloseModal: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

const store = configureStore({
  reducer: menuModalSlice.reducer,
});

export default store;
export const menuModalAction = menuModalSlice.actions;
