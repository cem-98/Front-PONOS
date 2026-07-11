import { useState } from "react";
import Nav from "../layout/Nav";
import Footer from "../layout/Footer";
import Category from "./Category";
import ResultsView from "./ResultView";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("relevance");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const showResults = selectedCategory !== null || searchText.length > 2;

  function handleBack() {
    setSelectedCategory(null);
    setSearchText("");
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <Nav />

      {showResults ? (
        <ResultsView
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onBack={handleBack}
          searchText={searchText}
          sortBy={sortBy}
          onSortChange={setSortBy}
          minRating={minRating}
          onMinRatingChange={setMinRating}
          onlyAvailable={onlyAvailable}
          onOnlyAvailableChange={setOnlyAvailable}
        />
      ) : (
        <Category onSelectCategory={setSelectedCategory} />
      )}

      <Footer />
    </div>
  );
};

export default Home;
