'use client';

import { useState, useEffect } from 'react';

type DailyForecast = {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
};

export default function WeatherWidget() {
  const [forecast, setForecast] = useState<DailyForecast | null>(null);
  const [loading, setLoading] = useState(true);

  // Weather codes mapping to emojis
  const getWeatherIcon = (code: number) => {
    if (code === 0) return '☀️'; // Clear sky
    if (code >= 1 && code <= 3) return '⛅'; // Partly cloudy
    if (code >= 45 && code <= 48) return '🌫️'; // Fog
    if (code >= 51 && code <= 67) return '🌧️'; // Drizzle / Rain
    if (code >= 71 && code <= 77) return '❄️'; // Snow
    if (code >= 80 && code <= 82) return '🌦️'; // Showers
    if (code >= 95 && code <= 99) return '⛈️'; // Thunderstorm
    return '🌤️'; // Default
  };

  const getDayName = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', { weekday: 'short' }).format(date);
  };

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=33.8938&longitude=-5.5516&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&forecast_days=6'
        );
        const data = await res.json();
        setForecast(data.daily);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch weather:', error);
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) return <div className="weather-widget loading">Chargement de la météo...</div>;
  if (!forecast) return null;

  return (
    <div className="weather-widget">
      <h3>
        <span className="icon">🌡️</span> Douceur du Climat à Meknès
      </h3>
      <div className="forecast-grid">
        {forecast.time.slice(0, 5).map((day, index) => (
          <div key={day} className="forecast-day">
            <span className="day-name">{getDayName(day)}</span>
            <span className="weather-icon" role="img" aria-label="icône météo">{getWeatherIcon(forecast.weathercode[index])}</span>
            <div className="temps">
              <span className="max">{Math.round(forecast.temperature_2m_max[index])}°</span>
              <span className="min">{Math.round(forecast.temperature_2m_min[index])}°</span>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .weather-widget {
          background: linear-gradient(135deg, #fef9c3 0%, #fef3c7 100%);
          padding: 1.5rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .loading {
           text-align: center;
           color: #666;
           font-style: italic;
           background: #f8f9fa;
        }

        h3 {
          font-family: var(--font-heading, sans-serif);
          font-size: 1.1rem;
          color: #92400e;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .forecast-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.5rem;
          text-align: center;
        }

        .forecast-day {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: rgba(255, 255, 255, 0.5);
          padding: 0.5rem;
          border-radius: 8px;
        }

        .day-name {
          font-size: 0.85rem;
          font-weight: 600;
          color: #78350f;
          text-transform: capitalize;
          margin-bottom: 0.25rem;
        }

        .weather-icon {
          font-size: 1.5rem;
          margin: 0.25rem 0;
        }

        .temps {
          display: flex;
          flex-direction: column;
          font-size: 0.8rem;
          line-height: 1.2;
        }

        .max {
          font-weight: bold;
          color: #d97706;
        }

        .min {
          color: #92400e;
          opacity: 0.8;
        }

        @media (max-width: 480px) {
           .forecast-grid {
              overflow-x: auto;
              padding-bottom: 0.5rem;
           }
        }
      `}</style>
    </div>
  );
}
