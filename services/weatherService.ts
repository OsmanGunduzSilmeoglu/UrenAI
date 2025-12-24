import { WeatherData, CurrentWeather, WeatherForecast, MicroclimateData, WeatherAlert } from '../types';

/**
 * Weather Service - Simulates AccuWeather/UBIMET API responses
 * In production, replace with real API calls
 */

// Simulated weather conditions based on location
const getWeatherCondition = (temp: number, humidity: number): string => {
    if (humidity > 80 && temp < 15) return 'Rainy';
    if (humidity > 70 && temp > 25) return 'Humid';
    if (temp > 30) return 'Hot';
    if (temp < 10) return 'Cold';
    if (humidity < 40) return 'Dry';
    return 'Partly Cloudy';
};

const getWeatherIcon = (condition: string): string => {
    const icons: Record<string, string> = {
        'Rainy': 'Yağmurlu',
        'Humid': 'Nemli',
        'Hot': 'Sıcak',
        'Cold': 'Soğuk',
        'Dry': 'Kuru',
        'Partly Cloudy': 'Parçalı Bulutlu',
        'Sunny': 'Güneşli',
        'Cloudy': 'Bulutlu'
    };
    return icons[condition] || 'Parçalı Bulutlu';
};

export const getWeatherData = async (farmId: string, lat: number, lng: number): Promise<WeatherData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Generate realistic weather data based on location and season
    const now = new Date();
    const month = now.getMonth();
    const isWinter = month >= 11 || month <= 2;
    const isSummer = month >= 5 && month <= 8;

    // Base temperature varies by season
    const baseTemp = isWinter ? 8 : isSummer ? 28 : 18;
    const tempVariation = Math.random() * 6 - 3;

    const current: CurrentWeather = {
        temperature: Math.round((baseTemp + tempVariation) * 10) / 10,
        humidity: Math.round(50 + Math.random() * 40),
        windSpeed: Math.round((5 + Math.random() * 15) * 10) / 10,
        windDirection: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(Math.random() * 8)],
        precipitation: Math.random() > 0.7 ? Math.round(Math.random() * 5 * 10) / 10 : 0,
        pressure: Math.round(1010 + Math.random() * 20),
        uvIndex: Math.max(0, Math.min(11, Math.round(5 + Math.random() * 4))),
        cloudCover: Math.round(Math.random() * 100)
    };

    // Generate 7-day forecast
    const forecast: WeatherForecast[] = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() + i);

        const dayTemp = baseTemp + Math.random() * 8 - 4;
        const dayHumidity = 40 + Math.random() * 50;

        forecast.push({
            date: date.toISOString().split('T')[0],
            tempMin: Math.round((dayTemp - 5) * 10) / 10,
            tempMax: Math.round((dayTemp + 5) * 10) / 10,
            humidity: Math.round(dayHumidity),
            precipitation: Math.random() > 0.6 ? Math.round(Math.random() * 10 * 10) / 10 : 0,
            precipitationProbability: Math.round(Math.random() * 100),
            windSpeed: Math.round((5 + Math.random() * 15) * 10) / 10,
            condition: getWeatherCondition(dayTemp, dayHumidity),
            icon: getWeatherIcon(getWeatherCondition(dayTemp, dayHumidity))
        });
    }

    // Microclimate data
    const microclimate: MicroclimateData = {
        soilTemperature: Math.round((current.temperature - 2 + Math.random() * 4) * 10) / 10,
        soilMoisture: Math.round(30 + Math.random() * 50),
        evapotranspiration: Math.round((2 + Math.random() * 4) * 10) / 10,
        dewPoint: Math.round((current.temperature - 5 + Math.random() * 3) * 10) / 10,
        frostRisk: current.temperature < 5 ? 'high' : current.temperature < 10 ? 'medium' : 'none'
    };

    // Generate alerts based on conditions
    const alerts: WeatherAlert[] = [];

    if (microclimate.frostRisk === 'high') {
        alerts.push({
            id: `alert_${Date.now()}_1`,
            type: 'frost',
            severity: 'high',
            message: 'Don riski yüksek! Hassas bitkileri koruyun.',
            startDate: now.toISOString(),
            endDate: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString()
        });
    }

    if (current.temperature > 35) {
        alerts.push({
            id: `alert_${Date.now()}_2`,
            type: 'heat',
            severity: 'medium',
            message: 'Aşırı sıcak uyarısı. Sulama programını gözden geçirin.',
            startDate: now.toISOString(),
            endDate: new Date(now.getTime() + 12 * 60 * 60 * 1000).toISOString()
        });
    }

    if (forecast.some(f => f.precipitation > 20)) {
        alerts.push({
            id: `alert_${Date.now()}_3`,
            type: 'storm',
            severity: 'medium',
            message: 'Yoğun yağış bekleniyor. Drenaj sistemlerini kontrol edin.',
            startDate: forecast.find(f => f.precipitation > 20)?.date || now.toISOString(),
            endDate: new Date(now.getTime() + 48 * 60 * 60 * 1000).toISOString()
        });
    }

    return {
        farmId,
        current,
        forecast,
        microclimate,
        alerts,
        lastUpdated: now.toISOString()
    };
};

// Calculate irrigation recommendation based on weather and soil
export const calculateIrrigationNeed = (weather: WeatherData): {
    shouldIrrigate: boolean;
    amount: number;
    reason: string;
} => {
    const { microclimate, current, forecast } = weather;

    // Check soil moisture
    if (microclimate.soilMoisture > 70) {
        return {
            shouldIrrigate: false,
            amount: 0,
            reason: 'Toprak nemi optimal seviyede (%' + microclimate.soilMoisture + ')'
        };
    }

    // Check upcoming rain
    const upcomingRain = forecast.slice(0, 2).reduce((sum, f) => sum + f.precipitation, 0);
    if (upcomingRain > 10) {
        return {
            shouldIrrigate: false,
            amount: 0,
            reason: 'Önümüzdeki 48 saatte ' + upcomingRain + 'mm yağış bekleniyor'
        };
    }

    // Calculate irrigation need
    const moistureDeficit = 70 - microclimate.soilMoisture;
    const evapotranspirationLoss = microclimate.evapotranspiration;
    const recommendedAmount = Math.round((moistureDeficit * 0.5 + evapotranspirationLoss) * 10) / 10;

    return {
        shouldIrrigate: true,
        amount: recommendedAmount,
        reason: `Toprak nemi düşük (%${microclimate.soilMoisture}), ${recommendedAmount}mm sulama önerilir`
    };
};
