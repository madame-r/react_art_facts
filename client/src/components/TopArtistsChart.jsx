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


import styles from "./TopArtistsChart.module.css";




export default function TopArtistsChart({ museumId }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getTopArtists()
      .then((res) => {
        if (!res.success) throw new Error("Erreur API");

        const museum = res.data.find((m) => m.museumId === museumId);
        if (museum) {
          // Trier par nombre d'œuvres et garder seulement les 5 premiers
          const chartData = museum.topArtists
            .sort((a, b) => b.artworksCount - a.artworksCount)
            .slice(0, 5)
            .map((a) => ({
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
    <div className={styles.topArtistsChart}>
      <h2 className={styles.artistsTitle}>Top Artists</h2>


      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={data}
          margin={{
            top: 20,
            right: 10,
            left: window.innerWidth < 768 ? 20 : 100,
            bottom: 20
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          {/* YAxis = noms des artistes */}
          <YAxis type="category" dataKey="name" width={200} />
          {/* XAxis = nombre d'œuvres */}
          <XAxis type="number" label={{ value: "Artworks", position: "insideBottom", offset: -20 }} />
          <Tooltip />
          <Bar dataKey="artworks" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
