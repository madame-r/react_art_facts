import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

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

  // Transformer les données pour le BarChart
  // On veut un tableau [{ century: '19', museumName1: count, museumName2: count, ... }, ...]
  const centuriesSet = new Set();
  filtered.forEach(museum => {
    Object.keys(museum.countsByCentury).forEach(c => centuriesSet.add(c));
  });

  const centuries = Array.from(centuriesSet).sort((a, b) => a - b);

  const chartData = centuries.map(century => {
    const entry = { century };
    filtered.forEach((museum, index) => {
      entry[museum.museumName] = museum.countsByCentury[century] || 0;
    });
    return entry;
  });

  return (
    <BarChart width={600} height={400} data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="century" label={{ value: "Siècle", position: "insideBottom", offset: -5 }} />
      <YAxis label={{ value: "Nombre d'œuvres", angle: -90, position: "insideLeft" }} />
      <Tooltip />
      <Legend />
      {filtered.map((museum, index) => (
        <Bar key={museum.museumId} dataKey={museum.museumName} fill={COLORS[index % COLORS.length]} />
      ))}
    </BarChart>
  );
}
