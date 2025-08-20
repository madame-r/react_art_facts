import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

import styles from "./TypesCountChart.module.css";

const COLORS = [
  "#0088FE", "#00C49F", "#FFBB28", "#FF8042",
  "#AF19FF", "#FF4560", "#00E6E6", "#FF99CC"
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
    .sort((a, b) => b.value - a.value) // trier par ordre décroissant
    .slice(0, 3); // garder seulement les 5 premiers

  return (
    <div className={styles.typesCountChart}>
      <h2 className={styles.typesTitle}>Top Categories</h2>
      <PieChart width={400} height={400}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
          fill="#8884d8"
          label
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
