import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStarships, searchStarships, getIdFromUrl } from "../api/swapi.js";
// Görseli tam olarak belirttiğin isimle import ediyoruz
import falcon from "../assets/falcon.jpg";

export default function StarshipsList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [nextUrl, setNextUrl] = useState(null);
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("list");
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);

  const loadData = async (isSearch = false, q = "", pageNum = 1, append = false) => {
    setLoading(true);
    try {
      const data = isSearch ? await searchStarships(q, pageNum) : await fetchStarships(pageNum);
      setItems(prev => append ? [...prev, ...data.results] : data.results);
      setNextUrl(data.next);
      setPage(pageNum);
      setMode(isSearch ? "search" : "list");
    } catch (e) { 
      console.error("Veri çekme hatası:", e); 
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { loadData(); }, []);

  useEffect(() => {
  if (debounceRef.current) clearTimeout(debounceRef.current);
  
  const q = query.trim();

  // Eğer arama kutusu boşsa ve şu an arama modundaysak, listeyi sıfırla
  if (!q) { 
    if (mode === "search") loadData(false); 
    return; 
  }

  // Debounce mekanizması
  debounceRef.current = setTimeout(() => {
    loadData(true, q);
  }, 500);

  // mode'u bağımlılık dizisine ekledik, böylece React uyarısı kesilecek
}, [query, mode]);
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.brandContainer}>
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg" 
            alt="Star Wars" 
            style={styles.logo} 
          />
        </div>

        <div style={styles.searchRow}>
          <input
            style={styles.input}
            placeholder="Gemi adı veya model ara..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div style={styles.grid}>
          {items.map((s) => {
            const shipId = getIdFromUrl(s.url);
            return (
              <Link key={s.url} to={`/starships/${shipId}`} style={styles.card}>
                <div style={styles.imgBox}>
                  <img 
                    src={falcon} 
                    alt={s.name} 
                    style={styles.cardImg} 
                  />
                </div>
                <div style={styles.cardBody}>
                  <h3 style={styles.cardTitle}>{s.name}</h3>
                  <p style={styles.cardText}><b>Model:</b> {s.model}</p>
                  <p style={styles.cardText}><b>Hız:</b> {s.max_atmosphering_speed}</p>
                  <div style={styles.hint}>Detayları Gör →</div>
                </div>
              </Link>
            );
          })}
        </div>

        {nextUrl && (
          <div style={styles.footer}>
            <button 
              onClick={() => loadData(mode === "search", query, page + 1, true)} 
              disabled={loading} 
              style={styles.loadMoreBtn}
            >
              {loading ? "Yükleniyor..." : "Daha Fazla"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { width: "100%", minHeight: "100vh", backgroundColor: "#000", margin: 0, padding: 0 },
  container: { width: "1200px", margin: "0 auto", padding: "40px 20px", boxSizing: "border-box" },
  brandContainer: { textAlign: "center", marginBottom: "40px" },
  logo: { width: "200px", filter: "invert(1)" },
  searchRow: { display: "flex", justifyContent: "center", marginBottom: "40px" },
  input: { width: "500px", padding: "15px 25px", borderRadius: "30px", border: "1px solid #444", backgroundColor: "#111", color: "#fff", outline: "none" },
  grid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px" },
  card: { backgroundColor: "#161616", borderRadius: "20px", overflow: "hidden", textDecoration: "none", color: "inherit", border: "1px solid #222" },
  imgBox: { height: "200px", backgroundColor: "#080808", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" },
  cardImg: { width: "100%", height: "100%", objectFit: "cover" },
  cardBody: { padding: "25px" },
  cardTitle: { fontSize: "20px", color: "#FFE81F", marginBottom: "12px" },
  cardText: { fontSize: "14px", color: "#ccc", margin: "6px 0" },
  hint: { marginTop: "20px", color: "#FFE81F", fontSize: "13px", fontWeight: "bold" },
  footer: { textAlign: "center", marginTop: "60px", paddingBottom: "60px" },
  loadMoreBtn: { padding: "15px 50px", borderRadius: "30px", border: "none", backgroundColor: "#FFE81F", color: "#000", fontWeight: "bold", cursor: "pointer" }
};