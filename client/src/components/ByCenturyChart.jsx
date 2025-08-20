import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import styles from "./ByCenturyChart.module.css";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#a4de6c"];

export default function ByCenturyChart() {
  const { byCentury, selectedMuseumId, loading, error } = useMuseumsStats();

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur: {error}</p>;
  if (!byCentury) return <p>Aucune donnée disponible</p>;

  // Filtrer selon le musée sélectionné
  const filtered = selectedMuseumId
    ? byCentury.filter(item => item.museumId === selectedMuseumId)
    : byCentury;

  // Extraire tous les siècles
  const centuriesSet = new Set();
  filtered.forEach(museum => {
    Object.keys(museum.countsByCentury).forEach(c => centuriesSet.add(c));
  });
  const centuries = Array.from(centuriesSet).sort((a, b) => a - b);

  // Transformer les données
  const chartData = centuries.map(century => {
    const entry = { century };
    filtered.forEach(museum => {
      entry[museum.museumName] = museum.countsByCentury[century] || 0;
    });
    return entry;
  });

  return (
    <div className={styles.byCenturyChart}>
      <h2 className={styles.centuryTitle}>Centuries</h2>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="century" label={{ value: "Century", position: "insideBottom", offset: -20 }} />
          <YAxis label={{ value: "Artworks count", angle: -90, position: "insideLeft" }} />
          <Tooltip />
          {filtered.map((museum, index) => (
            <Line
              key={museum.museumId}
              type="monotone"
              dataKey={museum.museumName}
              stroke={COLORS[index % COLORS.length]}
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
