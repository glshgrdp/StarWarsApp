import { Routes, Route, Navigate } from "react-router-dom";
import StarshipsList from "./pages/StarshipsList.jsx";
import StarshipDetail from "./pages/StarshipDetail.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StarshipsList />} />
      <Route path="/starships/:id" element={<StarshipDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
