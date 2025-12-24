import { DiseaseRisk, DiseaseRiskDay, DiseaseInfo, CropType, PhenologicalStage } from '../types';

/**
 * Disease Service - Simulates Doktar EWS API responses
 * Provides 5-day disease risk forecast based on crop type and phenological stage
 */

// Disease database by crop type
const DISEASE_DATABASE: Record<CropType, DiseaseInfo[]> = {
    wheat: [
        {
            name: 'Kara Pas',
            type: 'fungal',
            risk: 'medium',
            conditions: 'Yüksek nem (>80%) ve 15-25°C sıcaklık',
            symptoms: ['Yapraklarda kahverengi lekeler', 'Sap üzerinde siyah sporlar'],
            treatment: 'Triazol grubu fungisit uygulaması'
        },
        {
            name: 'Sarı Pas',
            type: 'fungal',
            risk: 'low',
            conditions: 'Serin hava (10-20°C) ve yüksek nem',
            symptoms: ['Yapraklarda sarı-turuncu sporlar'],
            treatment: 'Erken dönem fungisit uygulaması'
        }
    ],
    tomato: [
        {
            name: 'Alternaria',
            type: 'fungal',
            risk: 'high',
            conditions: 'Sıcak ve nemli hava (25-30°C, nem >70%)',
            symptoms: ['Yapraklarda koyu kahverengi halkalar', 'Meyve çürümesi'],
            treatment: 'Bakır bazlı fungisit veya Mancozeb'
        },
        {
            name: 'Beyaz Sinek',
            type: 'pest',
            risk: 'medium',
            conditions: 'Sıcak hava (>25°C)',
            symptoms: ['Yaprak altında beyaz böcekler', 'Yapraklarda sararma'],
            treatment: 'İmidakloprid veya sarı yapışkan tuzaklar'
        }
    ],
    corn: [
        {
            name: 'Mısır Kurdu',
            type: 'pest',
            risk: 'medium',
            conditions: 'Çiçeklenme döneminde sıcak hava',
            symptoms: ['Koçanda tünel açma', 'Dışkı kalıntıları'],
            treatment: 'Spinosad veya Bt (Bacillus thuringiensis)'
        }
    ],
    pepper: [
        {
            name: 'Antraknoz',
            type: 'fungal',
            risk: 'high',
            conditions: 'Yağışlı ve sıcak hava (>25°C)',
            symptoms: ['Meyvelerde çökük lekeler', 'Yaprak dökümü'],
            treatment: 'Azoksistrobin veya bakır fungisit'
        }
    ],
    grape: [
        {
            name: 'Mildiyö',
            type: 'fungal',
            risk: 'high',
            conditions: 'Yağışlı dönem, 20-25°C',
            symptoms: ['Yapraklarda yağ lekeleri', 'Yaprak altında beyaz küf'],
            treatment: 'Metalaksil + Mancozeb kombinasyonu'
        }
    ],
    // Default diseases for other crops
    barley: [],
    rice: [],
    cucumber: [],
    eggplant: [],
    apple: [],
    olive: [],
    citrus: [],
    cotton: [],
    sunflower: [],
    soybean: []
};

// Calculate disease risk based on weather conditions
const calculateDiseaseRisk = (
    disease: DiseaseInfo,
    temperature: number,
    humidity: number,
    precipitation: number,
    stage: PhenologicalStage
): 'low' | 'medium' | 'high' => {
    let riskScore = 0;

    // Temperature risk
    if (disease.conditions.includes('25-30°C') && temperature >= 25 && temperature <= 30) {
        riskScore += 2;
    } else if (disease.conditions.includes('15-25°C') && temperature >= 15 && temperature <= 25) {
        riskScore += 2;
    } else if (disease.conditions.includes('>25°C') && temperature > 25) {
        riskScore += 2;
    }

    // Humidity risk
    if (disease.conditions.includes('>80%') && humidity > 80) {
        riskScore += 2;
    } else if (disease.conditions.includes('>70%') && humidity > 70) {
        riskScore += 1;
    }

    // Precipitation risk
    if (disease.conditions.includes('Yağışlı') && precipitation > 0) {
        riskScore += 2;
    }

    // Phenological stage risk (some diseases are more dangerous at certain stages)
    if (disease.type === 'fungal' && (stage === 'flowering' || stage === 'fruiting')) {
        riskScore += 1;
    }

    if (riskScore >= 4) return 'high';
    if (riskScore >= 2) return 'medium';
    return 'low';
};

export const getDiseaseRisk = async (
    farmId: string,
    cropId: string,
    cropType: CropType,
    currentStage: PhenologicalStage,
    weatherForecast: any[]
): Promise<DiseaseRisk> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));

    const diseases = DISEASE_DATABASE[cropType] || [];
    const forecast: DiseaseRiskDay[] = [];

    // Generate 5-day disease forecast
    for (let i = 0; i < 5; i++) {
        const dayWeather = weatherForecast[i];
        if (!dayWeather) continue;

        const dayDiseases: DiseaseInfo[] = diseases.map(disease => ({
            ...disease,
            risk: calculateDiseaseRisk(
                disease,
                (dayWeather.tempMin + dayWeather.tempMax) / 2,
                dayWeather.humidity,
                dayWeather.precipitation,
                currentStage
            )
        }));

        // Determine overall risk for the day
        const highRiskCount = dayDiseases.filter(d => d.risk === 'high').length;
        const mediumRiskCount = dayDiseases.filter(d => d.risk === 'medium').length;

        let overallRisk: 'low' | 'medium' | 'high' = 'low';
        if (highRiskCount > 0) overallRisk = 'high';
        else if (mediumRiskCount > 0) overallRisk = 'medium';

        forecast.push({
            date: dayWeather.date,
            diseases: dayDiseases,
            overallRisk
        });
    }

    // Generate recommendations
    const recommendations: string[] = [];
    const highRiskDiseases = forecast
        .flatMap(f => f.diseases)
        .filter(d => d.risk === 'high');

    if (highRiskDiseases.length > 0) {
        const uniqueDiseases = Array.from(new Set(highRiskDiseases.map(d => d.name)));
        recommendations.push(
            `⚠️ Yüksek risk: ${uniqueDiseases.join(', ')} için önleyici ilaçlama yapın`
        );

        // Add specific treatment recommendations
        highRiskDiseases.slice(0, 2).forEach(disease => {
            recommendations.push(`💊 ${disease.name}: ${disease.treatment}`);
        });
    } else {
        recommendations.push('✅ Şu an hastalık riski düşük, rutin kontrollere devam edin');
    }

    // Add weather-based recommendations
    const upcomingRain = forecast.slice(0, 3).some(f =>
        f.diseases.some(d => d.risk === 'high')
    );

    if (upcomingRain) {
        recommendations.push('🌧️ Yağış öncesi koruyucu ilaçlama yapılması önerilir');
    }

    return {
        farmId,
        cropId,
        forecast,
        recommendations,
        lastUpdated: new Date().toISOString()
    };
};

// Check if crop is currently protected (chemical protection tracking)
export const checkProtectionStatus = (
    lastApplicationDate: string,
    chemicalActiveDay: number
): boolean => {
    const lastApp = new Date(lastApplicationDate);
    const now = new Date();
    const daysSinceApplication = Math.floor((now.getTime() - lastApp.getTime()) / (1000 * 60 * 60 * 24));

    return daysSinceApplication < chemicalActiveDay;
};
