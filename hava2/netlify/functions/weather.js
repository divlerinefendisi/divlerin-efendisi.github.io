export async function handler(event, context) {
  const city = event.queryStringParameters.city || "Yozgat";
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=tr`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const result = {
      city: data.name,
      desc: data.weather[0].description,
      temp: Math.round(data.main.temp),
      humidity: data.main.humidity,
      wind: data.wind.speed
    };

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result)
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}