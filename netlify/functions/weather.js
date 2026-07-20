
const BASE_URL = "https://api.openweathermap.org/data/2.5";

const ALLOWED_TYPES = {
  weather: "/weather",
  forecast: "/forecast",
  air_pollution: "/air_pollution",
};

export async function handler(event) {
  if (event.httpMethod !== "GET") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  const API_KEY = process.env.OPENWEATHER_API_KEY;

  if (!API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Server is missing OPENWEATHER_API_KEY. Add it in Netlify dashboard → Site configuration → Environment variables.",
      }),
    };
  }

  const { type, ...restParams } = event.queryStringParameters || {};
  const endpointPath = ALLOWED_TYPES[type];

  if (!endpointPath) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Invalid or missing 'type' param. Use weather, forecast, or air_pollution." }),
    };
  }

  try {
    const params = new URLSearchParams({ ...restParams, appid: API_KEY });
    const owmResponse = await fetch(`${BASE_URL}${endpointPath}?${params.toString()}`);
    const data = await owmResponse.json();

    return {
      statusCode: owmResponse.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    };
  } catch (err) {
    return {
      statusCode: 502,
      body: JSON.stringify({ error: "Failed to reach OpenWeatherMap. Please try again." }),
    };
  }
}
