import { useEffect, useState } from "react";
import { getTopArtists } from "../services/apiMuseumsStats";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function TopArtistsChart({ museumId }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getTopArtists()
      .then((res) => {
        if (!res.success) throw new Error("Erreur API");
        // trouver le musée correspondant
        const museum = res.data.find((m) => m.museumId === museumId);
        if (museum) {
          // transformer topArtists en format adapté pour Recharts
          const chartData = museum.topArtists.map((a) => ({
            name: a.artistName,
            artworks: a.artworksCount,
          }));
          setData(chartData);
        } else {
          setData([]);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [museumId]);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur : {error}</div>;
  if (!data.length) return <div>Aucun artiste trouvé pour ce musée.</div>;

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h3>Top Artists</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 50 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} height={60} />
          <YAxis />
          <Tooltip />
          <Bar dataKey="artworks" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}