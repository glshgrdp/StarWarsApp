import axios from 'axios';

const API_URL = 'https://swapi.dev/api/starships/';

// 1. fetchStarships: Liste sayfasındaki verileri çeker
export const fetchStarships = async (page = 1) => {
  const response = await axios.get(`${API_URL}?page=${page}`);
  return response.data;
};

// 2. searchStarships: Arama çubuğu için çalışır
export const searchStarships = async (query, page = 1) => {
  const response = await axios.get(`${API_URL}?search=${query}&page=${page}`);
  return response.data;
};

// 3. fetchStarshipById: Detay sayfasında tek bir gemiyi ID ile çeker
export const fetchStarshipById = async (id) => {
  const response = await axios.get(`${API_URL}${id}/`);
  return response.data;
};

// 4. getIdFromUrl: API'den gelen linkten ID'yi ayıklar (Kritik fonksiyon)
export const getIdFromUrl = (url) => {
  if (!url) return "";
  const matches = url.match(/\/([0-9]+)\/$/);
  return matches ? matches[1] : "";
};