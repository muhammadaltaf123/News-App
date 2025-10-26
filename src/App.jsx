import React from "react";
import FilterBar from "./components/FilterBar";
import NewsList from "./components/NewsList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        📰 News Filter App
      </h1>
      <FilterBar />
      <NewsList />
    </div>
  );
};

export default App;
