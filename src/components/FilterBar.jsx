import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/news/newsSlice";

const FilterBar = () => {
  const dispatch = useDispatch();
  const { filter } = useSelector((state) => state.news);

  const categories = ["All", "Technology", "Sports", "Politics"];

  return (
    <div className="flex gap-3 justify-center my-5">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => dispatch(setFilter(cat))}
          className={`px-4 py-2 rounded-lg text-white ${
            filter === cat
              ? "bg-blue-600"
              : "bg-blue-400 hover:bg-blue-500"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
