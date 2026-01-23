import { createSlice } from "@reduxjs/toolkit";

export const searchSlice = createSlice({
  name: "search",
  initialState: {
    query: "",
    activeTab: "photos",
    results: [],
    loading: false,
    error: null,
  },
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    setLoading: (state, action) => {
      //   so we can write dispatch(setLoading(true));
      //   dispatch(setLoading(false));

      state.loading = action.payload;
      if (state.payload) state.error = null;
    },
    setResults: (state, action) => {
      state.results = action.payload;
      state.loading = false;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearResults: (state) => {
      state.results = [];
      (state.loading = false), (state.error = null);
    },
  },
});

export const {
  setQuery,
  setActiveTab,
  setLoading,
  setResults,
  setError,
  clearResults,
} = searchSlice.actions;

export default searchSlice.reducer;
