import React, { useState, useEffect } from 'react';
import {
    MapPin, Plus, TrendingUp, Droplets, AlertTriangle, CheckCircle2,
    Leaf, Calendar, ThermometerSun, Wind, CloudRain, Sun, Activity,
    Sprout, Target, Zap, BarChart3, Settings, LogOut, Bell, X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Farm, Crop, WeatherData, DiseaseRisk, Recommendation } from '../types';
import { getWeatherData, calculateIrrigationNeed } from '../services/weatherService';
import { getDiseaseRisk } from '../services/diseaseService';
import { getCropName, getStageName, addRecommendation } from '../services/farmService';
import AddFarmModal from './AddFarmModal';
import Chatbot from './Chatbot';

const Dashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [diseaseRisks, setDiseaseRisks] = useState<Map<string, DiseaseRisk>>(new Map());
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddFarm, setShowAddFarm] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    // Load data when farm is selected
    useEffect(() => {
        if (selectedFarm) {
            loadFarmData();
        }
    }, [selectedFarm]);

    // Auto-select first farm on mount
    useEffect(() => {
        if (user?.farms && user.farms.length > 0 && !selectedFarm) {
            setSelectedFarm(user.farms[0]);
        }
        setLoading(false);
    }, [user]);

    const loadFarmData = async () => {
        if (!selectedFarm) return;

        try {
            // Load weather data
            const weather = await getWeatherData(
                selectedFarm.id,
                selectedFarm.location.lat,
                selectedFarm.location.lng
            );
            setWeatherData(weather);

            // Load disease risks for all crops
            const risks = new Map<string, DiseaseRisk>();
            for (const crop of selectedFarm.crops) {
                const risk = await getDiseaseRisk(
                    selectedFarm.id,
                    crop.id,
                    crop.type,
                    crop.currentStage,
                    weather.forecast
                );
                risks.set(crop.id, risk);
            }
            setDiseaseRisks(risks);

            // Generate AI recommendations
            generateRecommendations(weather, selectedFarm, risks);
        } catch (error) {
            console.error('Error loading farm data:', error);
        }
    };

    const generateRecommendations = (
        weather: WeatherData,
        farm: Farm,
        risks: Map<string, DiseaseRisk>
    ) => {
        const recs: Recommendation[] = [];

        // Irrigation recommendation
        const irrigationNeed = calculateIrrigationNeed(weather);
        if (irrigationNeed.shouldIrrigate) {
            recs.push({
                id: `rec_irr_${Date.now()}`,
                farmId: farm.id,
                type: 'irrigation',
                priority: weather.microclimate.soilMoisture < 40 ? 'urgent' : 'high',
                title: 'Sulama Gerekli',
                description: irrigationNeed.reason,
                reasoning: `Toprak nemi %${weather.microclimate.soilMoisture} seviyesinde. Optimal verim için sulama önerilir.`,
                actionItems: [
                    `${irrigationNeed.amount}mm sulama yapın`,
                    'Sabah erken saatlerde sulayın (buharlaşmayı azaltır)',
                    'Damla sulama sistemi kullanırsanız %15 su tasarrufu sağlarsınız'
                ],
                completed: false,
                createdAt: new Date().toISOString()
            });
        }

        // Disease warnings
        risks.forEach((risk, cropId) => {
            const highRiskDays = risk.forecast.filter(f => f.overallRisk === 'high');
            if (highRiskDays.length > 0) {
                const crop = farm.crops.find(c => c.id === cropId);
                if (crop && !crop.protectionStatus) {
                    recs.push({
                        id: `rec_disease_${cropId}_${Date.now()}`,
                        farmId: farm.id,
                        cropId,
                        type: 'pesticide',
                        priority: 'urgent',
                        title: `${getCropName(crop.type)} - Hastalık Riski Yüksek`,
                        description: `Önümüzdeki ${highRiskDays.length} gün yüksek hastalık riski var`,
                        reasoning: risk.recommendations.join('. '),
                        actionItems: [
                            'Hemen koruyucu ilaçlama yapın',
                            'İlaçlamadan sonra sisteme kaydedin',
                            'Yaprak altlarını da ilaçlamayı unutmayın'
                        ],
                        completed: false,
                        createdAt: new Date().toISOString()
                    });
                }
            }
        });

        // Weather alerts
        weather.alerts.forEach(alert => {
            if (alert.severity === 'high' || alert.severity === 'critical') {
                recs.push({
                    id: `rec_alert_${alert.id}`,
                    farmId: farm.id,
                    type: 'general',
                    priority: alert.severity === 'critical' ? 'urgent' : 'high',
                    title: alert.message,
                    description: `${alert.type.toUpperCase()} uyarısı`,
                    reasoning: `Meteoroloji verileri ${alert.type} riski gösteriyor`,
                    actionItems: ['Önlem alın', 'Hassas bitkileri koruyun'],
                    completed: false,
                    createdAt: new Date().toISOString()
                });
            }
        });

        setRecommendations(recs);
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'urgent': return 'bg-red-100 text-red-700 border-red-200';
            case 'high': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            default: return 'bg-blue-100 text-blue-700 border-blue-200';
        }
    };

    const getRiskColor = (risk: string) => {
        switch (risk) {
            case 'high': return 'text-red-600 bg-red-100';
            case 'medium': return 'text-orange-600 bg-orange-100';
            default: return 'text-emerald-600 bg-emerald-100';
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-500 border-t-transparent mx-auto mb-4"></div>
                    <p className="text-slate-600 font-medium">Yükleniyor...</p>
                </div>
            </div>
        );
    }

    // Show welcome screen if no farms
    if (!user?.farms || user.farms.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
                {/* Header */}
                <nav className="bg-white border-b border-slate-200">
                    <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-emerald-600 p-2 rounded-xl text-white">
                                <Leaf size={24} />
                            </div>
                            <span className="text-2xl font-black tracking-tighter text-slate-900">
                                UREN <span className="text-emerald-600">AI</span>
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-slate-600">Hoş geldiniz, <strong>{user?.name}</strong></span>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
                            >
                                <LogOut size={18} />
                                Çıkış
                            </button>
                        </div>
                    </div>
                </nav>

                {/* Welcome Content */}
                <div className="container mx-auto px-6 py-24">
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="bg-emerald-100 text-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
                            <MapPin size={40} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                            İlk Tarlanızı Ekleyin
                        </h1>
                        <p className="text-xl text-slate-600 mb-12 leading-relaxed">
                            Yapay zeka destekli tarım danışmanlığından faydalanmak için tarlanızın konumunu ve mahsul bilgilerini ekleyin.
                        </p>
                        <button
                            onClick={() => setShowAddFarm(true)}
                            className="bg-emerald-600 text-white px-12 py-5 rounded-2xl text-lg font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 flex items-center gap-3 mx-auto"
                        >
                            <Plus size={24} />
                            Tarla Ekle
                        </button>

                        {/* Features Grid */}
                        <div className="grid md:grid-cols-3 gap-6 mt-20">
                            {[
                                { icon: <ThermometerSun />, title: 'Mikroklima Analizi', desc: 'Tarlanıza özel hava durumu' },
                                { icon: <Droplets />, title: 'Akıllı Sulama', desc: 'Su tasarrufu önerileri' },
                                { icon: <AlertTriangle />, title: 'Hastalık Uyarısı', desc: '5 günlük risk tahmini' }
                            ].map((feature, i) => (
                                <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                                    <div className="text-emerald-600 mb-4">{React.cloneElement(feature.icon as React.ReactElement, { size: 32 })}</div>
                                    <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                                    <p className="text-sm text-slate-500">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Add Farm Modal for Welcome Screen */}
                <AddFarmModal
                    isOpen={showAddFarm}
                    onClose={() => setShowAddFarm(false)}
                    onSuccess={() => {
                        window.location.reload(); // Refresh to show new farm
                    }}
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-3">
                                <div className="bg-emerald-600 p-2 rounded-xl text-white">
                                    <Leaf size={24} />
                                </div>
                                <span className="text-2xl font-black tracking-tighter text-slate-900">
                                    UREN <span className="text-emerald-600">AI</span>
                                </span>
                            </div>

                            {/* Farm Selector */}
                            <select
                                value={selectedFarm?.id || ''}
                                onChange={(e) => {
                                    const farm = user.farms.find(f => f.id === e.target.value);
                                    setSelectedFarm(farm || null);
                                }}
                                className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none"
                            >
                                {user.farms.map(farm => (
                                    <option key={farm.id} value={farm.id}>
                                        📍 {farm.name} ({farm.area} ha)
                                    </option>
                                ))}
                            </select>

                            {/* Add Farm Button */}
                            <button
                                onClick={() => setShowAddFarm(true)}
                                className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2"
                            >
                                <Plus size={18} />
                                Yeni Tarla Ekle
                            </button>
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="relative p-2 hover:bg-slate-100 rounded-xl transition-all"
                            >
                                <Bell size={20} className="text-slate-600" />
                                {recommendations.filter(r => !r.completed).length > 0 && (
                                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                                )}
                            </button>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
                            >
                                <LogOut size={18} />
                                Çıkış
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="container mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Weather & Stats */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Weather Card */}
                        {weatherData && (
                            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-[2.5rem] p-8 text-white shadow-xl">
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <h2 className="text-3xl font-bold mb-2">
                                            {Math.round(weatherData.current.temperature)}°C
                                        </h2>
                                        <p className="text-blue-100 font-medium">{selectedFarm?.location.address}</p>
                                    </div>
                                    <div className="text-6xl font-bold text-white">
                                        {weatherData.current.cloudCover > 70 ? 'Bulutlu' : weatherData.current.cloudCover > 30 ? 'Parçalı Bulutlu' : 'Güneşli'}
                                    </div>
                                </div>

                                <div className="grid grid-cols-4 gap-4">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                                        <Droplets size={20} className="mb-2 text-blue-200" />
                                        <p className="text-2xl font-bold">{weatherData.current.humidity}%</p>
                                        <p className="text-xs text-blue-200">Nem</p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                                        <Wind size={20} className="mb-2 text-blue-200" />
                                        <p className="text-2xl font-bold">{weatherData.current.windSpeed}</p>
                                        <p className="text-xs text-blue-200">km/s Rüzgar</p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                                        <ThermometerSun size={20} className="mb-2 text-blue-200" />
                                        <p className="text-2xl font-bold">{weatherData.microclimate.soilTemperature}°C</p>
                                        <p className="text-xs text-blue-200">Toprak</p>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                                        <Activity size={20} className="mb-2 text-blue-200" />
                                        <p className="text-2xl font-bold">{weatherData.microclimate.soilMoisture}%</p>
                                        <p className="text-xs text-blue-200">Nem</p>
                                    </div>
                                </div>

                                {/* 7-Day Forecast */}
                                <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
                                    {weatherData.forecast.slice(0, 7).map((day, i) => (
                                        <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 min-w-[100px] text-center">
                                            <p className="text-xs text-blue-200 mb-2">
                                                {i === 0 ? 'Bugün' : new Date(day.date).toLocaleDateString('tr-TR', { weekday: 'short' })}
                                            </p>
                                            <div className="text-lg mb-2 font-semibold">{day.icon}</div>
                                            <p className="font-bold text-sm">{Math.round(day.tempMax)}° / {Math.round(day.tempMin)}°</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Crops Grid */}
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-lg border border-slate-100">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-2xl font-bold text-slate-900">Mahsuller</h3>
                                <button
                                    onClick={() => setShowAddFarm(true)}
                                    className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2"
                                >
                                    <Plus size={18} />
                                    Mahsul Ekle
                                </button>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                                {selectedFarm?.crops.map(crop => {
                                    const risk = diseaseRisks.get(crop.id);
                                    const overallRisk = risk?.forecast[0]?.overallRisk || 'low';

                                    return (
                                        <div key={crop.id} className="border border-slate-200 rounded-2xl p-6 hover:border-emerald-200 transition-all">
                                            <div className="flex items-start justify-between mb-4">
                                                <div>
                                                    <h4 className="font-bold text-slate-900 text-lg">{getCropName(crop.type)}</h4>
                                                    <p className="text-sm text-slate-500">{crop.variety}</p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getRiskColor(overallRisk)}`}>
                                                    {overallRisk === 'high' ? 'Yüksek Risk' : overallRisk === 'medium' ? 'Orta Risk' : 'Düşük Risk'}
                                                </span>
                                            </div>

                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="text-slate-500">Fenolojik Aşama</span>
                                                    <span className="font-bold text-emerald-600">{getStageName(crop.currentStage)}</span>
                                                </div>
                                                <div className="w-full bg-slate-100 rounded-full h-2">
                                                    <div
                                                        className="bg-emerald-500 h-2 rounded-full transition-all"
                                                        style={{ width: `${crop.stageProgress}%` }}
                                                    ></div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-2 text-xs mt-3">
                                                    <div className="bg-slate-50 p-2 rounded-lg">
                                                        <span className="text-slate-400 block">Ekim Tarihi</span>
                                                        <span className="text-slate-700 font-semibold">{new Date(crop.plantingDate).toLocaleDateString('tr-TR')}</span>
                                                    </div>
                                                    <div className="bg-slate-50 p-2 rounded-lg">
                                                        <span className="text-slate-400 block">Tahmini Hasat</span>
                                                        <span className="text-slate-700 font-semibold">{new Date(crop.expectedHarvestDate).toLocaleDateString('tr-TR')}</span>
                                                    </div>
                                                    <div className="bg-slate-50 p-2 rounded-lg">
                                                        <span className="text-slate-400 block">Mahsul Alanı</span>
                                                        <span className="text-slate-700 font-semibold">{crop.area} ha</span>
                                                    </div>
                                                    <div className="bg-slate-50 p-2 rounded-lg">
                                                        <span className="text-slate-400 block">İlerleme</span>
                                                        <span className="text-slate-700 font-semibold">{crop.stageProgress}%</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Recommendations */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-lg border border-slate-100">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-2xl font-bold text-slate-900">AI Önerileri</h3>
                                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
                                    {recommendations.filter(r => !r.completed).length} Aktif
                                </span>
                            </div>

                            <div className="space-y-4">
                                {recommendations.length === 0 ? (
                                    <div className="text-center py-12">
                                        <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-4" />
                                        <p className="text-slate-500 font-medium">Tüm işlemler tamamlandı!</p>
                                    </div>
                                ) : (
                                    recommendations.map(rec => (
                                        <div key={rec.id} className={`border rounded-2xl p-5 ${getPriorityColor(rec.priority)}`}>
                                            <div className="flex items-start gap-3 mb-3">
                                                <div className="mt-1">
                                                    {rec.type === 'irrigation' && <Droplets size={20} />}
                                                    {rec.type === 'pesticide' && <AlertTriangle size={20} />}
                                                    {rec.type === 'fertilization' && <Sprout size={20} />}
                                                    {rec.type === 'general' && <Zap size={20} />}
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-bold mb-1">{rec.title}</h4>
                                                    <p className="text-sm opacity-90 mb-3">{rec.description}</p>
                                                    <ul className="space-y-1">
                                                        {rec.actionItems.map((item, i) => (
                                                            <li key={i} className="text-xs flex items-start gap-2">
                                                                <span className="mt-0.5">•</span>
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                            <button className="w-full mt-3 bg-white/50 hover:bg-white/80 py-2 rounded-xl text-sm font-bold transition-all">
                                                Tamamlandı Olarak İşaretle
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Farm Modal */}
            <AddFarmModal
                isOpen={showAddFarm}
                onClose={() => setShowAddFarm(false)}
                onSuccess={() => {
                    window.location.reload(); // Refresh to show new farm
                }}
            />
        </div>
    );
};

export default Dashboard;
