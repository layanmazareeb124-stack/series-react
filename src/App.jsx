import { useState } from "react";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";

export default function App() {
  const [runningOnly, setRunningOnly] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);

  const filteredSeries = runningOnly ? series.filter(item => !item.ended) : series;
  const visibleSeries = sortByYear
    ? [...filteredSeries].sort((first, second) => first.startYear - second.startYear)
    : filteredSeries;

  return (
    <>
      <Header platform={platform} count={series.length} />
      <main className="page">
        <div className="toolbar">
          <button
            className={runningOnly ? "btn btn--active" : "btn"}
            type="button"
            aria-pressed={runningOnly}
            onClick={() => setRunningOnly(value => !value)}
          >
            רק סדרות משודרות
          </button>
          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            type="button"
            aria-pressed={sortByYear}
            onClick={() => setSortByYear(value => !value)}
          >
            מיון לפי שנה
          </button>
        </div>
        <h2 className="page__title">הסדרות ({visibleSeries.length})</h2>
        <SeriesList series={visibleSeries} />
      </main>
    </>
  );
}
