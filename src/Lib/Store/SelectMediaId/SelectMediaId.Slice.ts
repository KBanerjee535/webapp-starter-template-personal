import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ParamsState {
  paramsId: string | null;
}

const initialState: ParamsState = {
  paramsId: null,
};

const paramsSlice = createSlice({
  name: 'params',
  initialState,
  reducers: {
    setParamsId: (state, action: PayloadAction<string>) => {
      state.paramsId = action.payload;
    },
    clearParamsId: (state) => {
      state.paramsId = null;
    },
  },
});

export const { setParamsId, clearParamsId } = paramsSlice.actions;
export default paramsSlice.reducer;
