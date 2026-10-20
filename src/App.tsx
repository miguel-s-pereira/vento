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
          <DateFilter value={selectedDate} onValueChange={setSelectedDate} />
          <ResultsPanel experiences={filteredExperiences} />
        </div>
      </main>
    </div>
  );
}

export default App;
