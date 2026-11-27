import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Cloud, Sun, CloudRain, CloudFog, CloudLightning } from "lucide-react";
import { SITE } from "../../utils/constants";

const weatherIcons = {
  clear: Sun,
  clouds: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  storm: CloudLightning,
};

function mapWeatherCode(code) {
  if (code === 0) return { condition: "Clear", icon: "clear" };
  if (code <= 3) return { condition: "Partly Cloudy", icon: "clouds" };
  if (code <= 48) return { condition: "Foggy", icon: "fog" };
  if (code <= 67) return { condition: "Rainy", icon: "rain" };
  if (code <= 77) return { condition: "Snowy", icon: "clouds" };
  if (code <= 82) return { condition: "Showers", icon: "rain" };
  return { condition: "Stormy", icon: "storm" };
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${SITE.mapLat}&longitude=${SITE.mapLng}&current=temperature_2m,relative_humidity_2m,weather_code`,
      { signal: controller.signal }
    )
      .then((res) => res.json())
      .then((data) => {
        const { condition, icon } = mapWeatherCode(data.current.weather_code);
        setWeather({
          temp: Math.round(data.current.temperature_2m),
          condition,
          icon,
          humidity: data.current.relative_humidity_2m,
        });
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  if (!weather) return null;

  const Icon = weatherIcons[weather.icon] || Cloud;

  return (
    <motion.div
      className="glass-white rounded-2xl p-4 shadow-luxury min-w-[160px]"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.8 }}
    >
      <p className="text-[10px] uppercase tracking-widest text-text/60 mb-2 font-medium">
        {SITE.location}
      </p>
      <div className="flex items-center gap-3">
        <Icon size={28} className="text-secondary" />
        <div>
          <p className="font-heading text-2xl font-semibold text-dark leading-none">
            {weather.temp}°C
          </p>
          <p className="text-xs text-text mt-0.5">{weather.condition}</p>
        </div>
      </div>
      <p className="text-[10px] text-text/50 mt-2">Humidity {weather.humidity}%</p>
    </motion.div>
  );
}
