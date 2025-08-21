import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

import styles from "./TypesCountChart.module.css";

// Définir les motifs disponibles
const PATTERNS = [
  "diagonalHatch",
  "crossHatch",
  "dots",
  "horizontalLines",
  "verticalLines",
  "grid",
  "smallDots",
  "bigDots"
];

export default function TypesCountChart() {
  const { typesCount, selectedMuseumId, loading, error } = useMuseumsStats();

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur: {error}</p>;
  if (!typesCount) return <p>Aucune donnée disponible</p>;

  // Filtrer selon le musée sélectionné
  const filtered = selectedMuseumId
    ? typesCount.filter(item => item.museumId === selectedMuseumId)
    : typesCount;

  // Transformer et limiter à 5 catégories max
  const chartData = filtered
    .map(item => ({
      name: item.type,
      value: item.count
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);

  return (
    <div className={styles.typesCountChart}>
      <h2 className={styles.typesTitle}>Top Categories</h2>
      <PieChart width={400} height={400}>
        {/* Définition des motifs en SVG */}
        <defs>
          <pattern id="diagonalHatch" width={6} height={6} patternUnits="userSpaceOnUse">
            <path d="M0,0 l6,6" stroke="black" strokeWidth={1} />
          </pattern>
          <pattern id="crossHatch" width={6} height={6} patternUnits="userSpaceOnUse">
            <path d="M0,0 l6,6 M6,0 l-6,6" stroke="black" strokeWidth={1} />
          </pattern>
          <pattern id="dots" width={6} height={6} patternUnits="userSpaceOnUse">
            <circle cx={1} cy={1} r={1} fill="black" />
          </pattern>
          <pattern id="horizontalLines" width={6} height={6} patternUnits="userSpaceOnUse">
            <path d="M0,3 h6" stroke="black" strokeWidth={1} />
          </pattern>
          <pattern id="verticalLines" width={6} height={6} patternUnits="userSpaceOnUse">
            <path d="M3,0 v6" stroke="black" strokeWidth={1} />
          </pattern>
          <pattern id="grid" width={6} height={6} patternUnits="userSpaceOnUse">
            <path d="M0,0 h6 M0,0 v6" stroke="black" strokeWidth={1} />
          </pattern>
          <pattern id="smallDots" width={4} height={4} patternUnits="userSpaceOnUse">
            <circle cx={2} cy={2} r={0.8} fill="black" />
          </pattern>
          <pattern id="bigDots" width={8} height={8} patternUnits="userSpaceOnUse">
            <circle cx={4} cy={4} r={2} fill="black" />
          </pattern>
        </defs>

        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
          fill="url(#diagonalHatch)" // valeur par défaut si aucune cellule
          label
        >
          {chartData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={`url(#${PATTERNS[index % PATTERNS.length]})`}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
