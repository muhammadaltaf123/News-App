import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews } from "../features/news/newsSlice";

const NewsList = () => {
  const dispatch = useDispatch();
  const { newsList, filter, status, error } = useSelector(
    (state) => state.news
  );

  useEffect(() => {
    dispatch(fetchNews());
  }, [dispatch]);

  if (status === "loading") return <p className="text-center">Loading...</p>;
  if (status === "failed") return <p className="text-center text-red-500">{error}</p>;

  const filteredNews =
    filter === "All"
      ? newsList
      : newsList.filter((item) => item.category === filter);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-5">
      {filteredNews.map((news) => (
        <div
          key={news.id}
          className="bg-white p-4 rounded-lg shadow-md border hover:shadow-lg transition"
        >
          <h3 className="text-lg font-semibold mb-2">{news.title}</h3>
          <p className="text-sm text-gray-500">{news.category}</p>
        </div>
      ))}
    </div>
  );
};

export default NewsList;
