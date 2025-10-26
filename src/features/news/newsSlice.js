import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 🔹 Dummy API (jsonplaceholder posts)
export const fetchNews = createAsyncThunk("news/fetchNews", async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
  return res.data.slice(0, 10); // sirf 10 dummy news
});

const newsSlice = createSlice({
  name: "news",
  initialState: {
    newsList: [],
    filter: "All",
    status: "idle",
    error: null,
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.newsList = action.payload.map((item, index) => ({
          id: item.id,
          title: item.title,
          category:
            index % 3 === 0
              ? "Technology"
              : index % 3 === 1
              ? "Sports"
              : "Politics",
        }));
      })
      .addCase(fetchNews.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { setFilter } = newsSlice.actions;
export default newsSlice.reducer;
