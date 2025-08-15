import { useMuseumsStats } from "../contexts/MuseumsStatsContext.jsx";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";



const COLORS = [
  "#0088FE", "#00C49F", "#FFBB28", "#FF8042",
  "#AF19FF", "#FF4560", "#00E6E6", "#FF99CC"
];



export default function TypesCountChart() {
  const { typesCount, selectedMuseumId, loading, error } = useMuseumsStats();

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur: {error}</p>;
  if (!typesCount) return <p>Aucune donnée disponible</p>;

  // Filtrer les types selon le musée sélectionné
  const filtered = selectedMuseumId
    ? typesCount.filter(item => item.museumId === selectedMuseumId)
    : typesCount;

  // Transformer les données pour le PieChart
  const chartData = filtered.map(item => ({
    name: item.type,
    value: item.count
  }));

  return (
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
  );
}
