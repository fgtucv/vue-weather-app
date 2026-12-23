# Weather App

This is a small weather website. It is made with Vue 3 and Vite.
It uses the free OpenWeather API.

## Design

Figma: [open the design](https://www.figma.com/design/hCIqhVuchjaC55Ig5d9DGl/WeatherApp?node-id=0-1&p=f&t=iglz8ILeS55wJzsG-0)

## What you can do

- Search for a city
- See the weather now
- See the temperature for the next 24 hours
- See the forecast for 5 days
- See the air quality
- Change °C to °F

## How to start

You need Node.js and an API key from [openweathermap.org](https://openweathermap.org/).

1. Install the packages:

   ```bash
   npm install
   ```

2. Make a file with the name `.env.local` in the project folder. Add your key:

   ```
   VITE_OPENWEATHER_KEY=your_key_here
   ```

3. Start the project:

   ```bash
   npm run dev
   ```

4. Open the link from the terminal in your browser.

A new API key may not work at once. Please wait a little and try again.

## API

- Geocoding API: finds a city
- Current Weather API: weather now
- 5 Day / 3 Hour Forecast API: forecast
- Air Pollution API: air quality

## Icons

[Meteocons](https://github.com/basmilius/meteocons) by Bas Milius.