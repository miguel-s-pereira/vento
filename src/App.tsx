import { useState } from "react";

import AppHeader from "./components/AppHeader";
import MapPlaceholder from "./components/MapPlaceholder";
import CategoryFilter from "./components/CategoryFilter";
import ResultsPanel from "./components/ResultsPanel";

import { experiences } from "./data/experiences";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredExperiences = experiences.filter(
    (experience) =>
      selectedCategory === "" || experience.category === selectedCategory,
  );

  return (
    <div className="min-h-screen bg-vento-bg">
      <AppHeader location="São João da Madeira, Portugal" />

      <main className="p-4">
        <p className="mb-4 rounded-xl bg-vento-surface px-3 py-2 text-sm text-vento-muted">
          Demonstração - São João da Madeira
        </p>
        <h1 className="text-2xl font-bold text-vento-text">
          Descobre experiências à tua volta.
        </h1>
        <div className="mt-6">
          <MapPlaceholder />
        </div>
        <div className="mt-6">
          <div className="mb-4">
            <CategoryFilter
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            />
          </div>
          <button
            type="button"
            onClick={() => setSelectedCategory("")}
            disabled={selectedCategory === ""}
            className="mb-4 min-h-11 rounded-full bg-vento-surface px-4 py-2 text-sm text-vento-text focus-visible:outline-2 focus-visible:outline-vento-yellow disabled:opacity-50"
          >
            Limpar interesse
          </button>
          <ResultsPanel experiences={filteredExperiences} />
        </div>
      </main>
    </div>
  );
}

export default App;
