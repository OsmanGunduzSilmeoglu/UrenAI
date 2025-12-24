
// Add React import for ReactNode
import React from 'react';

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlight?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  avatar: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  image: string;
}

// User & Authentication Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
  farms: Farm[];
}

// Farm & Location Types
export interface Farm {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  area: number; // in hectares
  soilType: 'clay' | 'sandy' | 'loamy' | 'silty' | 'peaty';
  elevation: number; // in meters
  slope: number; // in degrees
  crops: Crop[];
  createdAt: string;
}

// Crop & Phenology Types
export interface Crop {
  id: string;
  farmId: string;
  type: CropType;
  variety: string;
  plantingDate: string;
  expectedHarvestDate: string;
  currentStage: PhenologicalStage;
  stageProgress: number; // 0-100
  area: number; // in hectares
  protectionStatus?: ProtectionStatus;
}

export type CropType =
  | 'wheat' | 'barley' | 'corn' | 'rice'
  | 'tomato' | 'pepper' | 'cucumber' | 'eggplant'
  | 'apple' | 'grape' | 'olive' | 'citrus'
  | 'cotton' | 'sunflower' | 'soybean';

export type PhenologicalStage =
  | 'germination'
  | 'vegetative'
  | 'flowering'
  | 'fruiting'
  | 'ripening'
  | 'harvest';

export interface ProtectionStatus {
  lastApplication: string;
  chemical: string;
  activeUntil: string;
  type: 'pesticide' | 'fungicide' | 'herbicide';
}

// Weather & Microclimate Types
export interface WeatherData {
  farmId: string;
  current: CurrentWeather;
  forecast: WeatherForecast[];
  microclimate: MicroclimateData;
  alerts: WeatherAlert[];
  lastUpdated: string;
}

export interface CurrentWeather {
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  precipitation: number;
  pressure: number;
  uvIndex: number;
  cloudCover: number;
}

export interface WeatherForecast {
  date: string;
  tempMin: number;
  tempMax: number;
  humidity: number;
  precipitation: number;
  precipitationProbability: number;
  windSpeed: number;
  condition: string;
  icon: string;
}

export interface MicroclimateData {
  soilTemperature: number;
  soilMoisture: number; // 0-100%
  evapotranspiration: number; // mm/day
  dewPoint: number;
  frostRisk: 'none' | 'low' | 'medium' | 'high';
}

export interface WeatherAlert {
  id: string;
  type: 'frost' | 'heat' | 'storm' | 'drought' | 'flood';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  startDate: string;
  endDate: string;
}

// Disease & Pest Types
export interface DiseaseRisk {
  farmId: string;
  cropId: string;
  forecast: DiseaseRiskDay[];
  recommendations: string[];
  lastUpdated: string;
}

export interface DiseaseRiskDay {
  date: string;
  diseases: DiseaseInfo[];
  overallRisk: 'low' | 'medium' | 'high';
}

export interface DiseaseInfo {
  name: string;
  type: 'fungal' | 'bacterial' | 'viral' | 'pest';
  risk: 'low' | 'medium' | 'high';
  conditions: string;
  symptoms: string[];
  treatment: string;
}

// AI Recommendation Types
export interface Recommendation {
  id: string;
  farmId: string;
  cropId?: string;
  type: 'irrigation' | 'fertilization' | 'pesticide' | 'harvest' | 'general';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  reasoning: string;
  actionItems: string[];
  dueDate?: string;
  completed: boolean;
  createdAt: string;
}

// Irrigation Types
export interface IrrigationSchedule {
  farmId: string;
  cropId: string;
  schedule: IrrigationEvent[];
  waterUsage: WaterUsageStats;
  recommendations: string[];
}

export interface IrrigationEvent {
  id: string;
  date: string;
  amount: number; // in mm or liters
  duration: number; // in minutes
  method: 'drip' | 'sprinkler' | 'flood' | 'manual';
  status: 'scheduled' | 'completed' | 'skipped';
  reason?: string;
}

export interface WaterUsageStats {
  totalUsed: number; // liters
  averageDaily: number;
  savings: number; // percentage
  efficiency: number; // percentage
  period: string;
}
