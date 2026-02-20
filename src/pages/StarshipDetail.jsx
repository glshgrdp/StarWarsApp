import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import falcon from "../assets/falcon.jpg";

export default function StarshipDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ship, setShip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://swapi.dev/api/starships/${id}/`)
      .then(res => {
        setShip(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={styles.msg}>Yükleniyor...</div>;
  if (!ship) return <div style={styles.msg}>Gemi bulunamadı!</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>← Geri Dön</button>
        
        <div style={styles.detailCard}>
          <div style={styles.imgSection}>
            <img src={falcon} alt={ship.name} style={styles.bigImg} />
          </div>
          
          <div style={styles.infoSection}>
            <h1 style={styles.title}>{ship.name}</h1>
            <div style={styles.specs}>
              <p><strong>Model:</strong> {ship.model}</p>
              <p><strong>Üretici:</strong> {ship.manufacturer}</p>
              <p><strong>Mürettebat:</strong> {ship.crew}</p>
              <p><strong>Yolcular:</strong> {ship.passengers}</p>
              <p><strong>Maksimum Hız:</strong> {ship.max_atmosphering_speed}</p>
              <p><strong>Kargo Kapasitesi:</strong> {ship.cargo_capacity}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { width: "100%", minHeight: "100vh", backgroundColor: "#000", color: "#fff", padding: "50px 0" },
  container: { width: "800px", margin: "0 auto" },
  msg: { color: "#fff", textAlign: "center", marginTop: "100px" },
  backBtn: { backgroundColor: "transparent", color: "#FFE81F", border: "1px solid #FFE81F", padding: "10px 20px", borderRadius: "5px", cursor: "pointer", marginBottom: "20px" },
  detailCard: { backgroundColor: "#161616", borderRadius: "20px", overflow: "hidden", display: "flex", flexDirection: "column", border: "1px solid #333" },
  imgSection: { width: "100%", height: "400px", backgroundColor: "#000" },
  bigImg: { width: "100%", height: "100%", objectFit: "cover" },
  infoSection: { padding: "40px" },
  title: { color: "#FFE81F", fontSize: "32px", marginBottom: "20px" },
  specs: { lineHeight: "2" }
};