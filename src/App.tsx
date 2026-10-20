import { useState } from "react";

import AppHeader from "./components/AppHeader";
import MapPlaceholder from "./components/MapPlaceholder";
import CategoryFilter from "./components/CategoryFilter";
import ResultsPanel from "./components/ResultsPanel";
import DateFilter from "./components/DateFilter";

import { experiences } from "./data/experiences";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const filteredExperiences = experiences.filter((experience) => {
    const matchesCategory =
      selectedCategory === "" || experience.category === selectedCategory;

    const eventDate = experience.startsAt
      ? new Intl.DateTimeFormat("sv-SE", {
          timeZone: "Europe/Lisbon",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(new Date(experience.startsAt))
      : null;

    const matchesDate =
      selectedDate === "" ||
      experience.kind === "place" ||
      eventDate === selectedDate;

    return matchesCategory && matchesDate;
  });

  function clearFilters() {
    setSelectedCategory("");
    setSelectedDate("");
  }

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
        <section aria-labelledby="filters-title" className="mt-6">
          <h2
            id="filters-title"
            className="mb-4 text-xl font-semibold text-vento-text"
          >
            Filtrar experiências
          </h2>

          <div className="mb-4">
            <CategoryFilter
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            />
          </div>

          <DateFilter value={selectedDate} onValueChange={setSelectedDate} />

          <button
            type="button"
            onClick={clearFilters}
            disabled={selectedCategory === "" && selectedDate === ""}
            className="min-h-11 rounded-full bg-vento-yellow px-4 py-2 text-sm font-semibold text-vento-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vento-yellow disabled:opacity-50"
          >
            Limpar todos os filtros
          </button>
        </section>

        <div className="mt-6">
          <ResultsPanel experiences={filteredExperiences} />
        </div>
      </main>
    </div>
  );
}

export default App;
