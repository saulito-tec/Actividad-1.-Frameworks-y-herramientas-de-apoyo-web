const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

const API_KEY = "5a7876a58dcdee34f7cfd242e8126b33";
const GEO_URL = "http://api.openweathermap.org/geo/1.0/direct";
const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";

app.get("/weather", async (req, res) => {
  try {
    const { city } = req.query;
    if (!city) {
      return res.status(400).json({ error: "Debes enviar el parámetro city" });
    }

    const geoResponse = await axios.get(GEO_URL, {
      params: {
        q: city,
        limit: 1,
        appid: API_KEY
      }
    });

    if (geoResponse.data.length === 0) {
      return res.status(404).json({ error: "Ciudad no encontrada" });
    }

    const { lat, lon } = geoResponse.data[0];

    const weatherResponse = await axios.get(WEATHER_URL, {
      params: {
        lat,
        lon,
        units: "metric",
        appid: API_KEY
      }
    });

    return res.json(weatherResponse.data);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: "Error obteniendo datos del clima" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});