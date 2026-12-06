import Header from "./components/Header.jsx";
import SeriesCard from "./components/SeriesCard.jsx";
import { platform, series } from "./data/series.js";

export default function App() {
  const codeRed = series.find(item => item.id === 3);

  return (
    <>
      <Header platform={platform} count={series.length} />
      <SeriesCard
        title="Code Red"
        genre="Thriller"
        startYear={2020}
        creator="Noam Shalev"
        ended={true}
        seasons={codeRed.seasons}
      />
    </>
  );
}
