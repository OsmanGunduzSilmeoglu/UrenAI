import { Farm, Crop, Recommendation, IrrigationSchedule, IrrigationEvent, WaterUsageStats } from '../types';

/**
 * Farm Service - Manages farm data and operations
 * Uses localStorage for MVP, can be replaced with backend API
 */

export const getFarms = (userId: string): Farm[] => {
    const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
    const user = users.find((u: any) => u.id === userId);
    return user?.farms || [];
};

export const addFarm = (userId: string, farm: Omit<Farm, 'id' | 'createdAt'>): Farm => {
    const newFarm: Farm = {
        ...farm,
        id: `farm_${Date.now()}`,
        createdAt: new Date().toISOString()
    };

    const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === userId);

    if (userIndex !== -1) {
        if (!users[userIndex].farms) {
            users[userIndex].farms = [];
        }
        users[userIndex].farms.push(newFarm);
        localStorage.setItem('uren_users', JSON.stringify(users));
    }

    return newFarm;
};

export const updateFarm = (userId: string, farmId: string, updates: Partial<Farm>): void => {
    const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === userId);

    if (userIndex !== -1 && users[userIndex].farms) {
        const farmIndex = users[userIndex].farms.findIndex((f: Farm) => f.id === farmId);
        if (farmIndex !== -1) {
            users[userIndex].farms[farmIndex] = {
                ...users[userIndex].farms[farmIndex],
                ...updates
            };
            localStorage.setItem('uren_users', JSON.stringify(users));
        }
    }
};

export const deleteFarm = (userId: string, farmId: string): void => {
    const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === userId);

    if (userIndex !== -1 && users[userIndex].farms) {
        users[userIndex].farms = users[userIndex].farms.filter((f: Farm) => f.id !== farmId);
        localStorage.setItem('uren_users', JSON.stringify(users));
    }
};

// Crop management
export const addCrop = (userId: string, farmId: string, crop: Omit<Crop, 'id'>): Crop => {
    const newCrop: Crop = {
        ...crop,
        id: `crop_${Date.now()}`
    };

    const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === userId);

    if (userIndex !== -1 && users[userIndex].farms) {
        const farmIndex = users[userIndex].farms.findIndex((f: Farm) => f.id === farmId);
        if (farmIndex !== -1) {
            if (!users[userIndex].farms[farmIndex].crops) {
                users[userIndex].farms[farmIndex].crops = [];
            }
            users[userIndex].farms[farmIndex].crops.push(newCrop);
            localStorage.setItem('uren_users', JSON.stringify(users));
        }
    }

    return newCrop;
};

export const updateCrop = (userId: string, farmId: string, cropId: string, updates: Partial<Crop>): void => {
    const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === userId);

    if (userIndex !== -1 && users[userIndex].farms) {
        const farmIndex = users[userIndex].farms.findIndex((f: Farm) => f.id === farmId);
        if (farmIndex !== -1 && users[userIndex].farms[farmIndex].crops) {
            const cropIndex = users[userIndex].farms[farmIndex].crops.findIndex((c: Crop) => c.id === cropId);
            if (cropIndex !== -1) {
                users[userIndex].farms[farmIndex].crops[cropIndex] = {
                    ...users[userIndex].farms[farmIndex].crops[cropIndex],
                    ...updates
                };
                localStorage.setItem('uren_users', JSON.stringify(users));
            }
        }
    }
};

// Recommendations
export const getRecommendations = (userId: string, farmId?: string): Recommendation[] => {
    const key = `recommendations_${userId}${farmId ? `_${farmId}` : ''}`;
    return JSON.parse(localStorage.getItem(key) || '[]');
};

export const addRecommendation = (userId: string, recommendation: Omit<Recommendation, 'id' | 'createdAt'>): Recommendation => {
    const newRec: Recommendation = {
        ...recommendation,
        id: `rec_${Date.now()}`,
        createdAt: new Date().toISOString()
    };

    const key = `recommendations_${userId}_${recommendation.farmId}`;
    const recs = JSON.parse(localStorage.getItem(key) || '[]');
    recs.unshift(newRec);
    localStorage.setItem(key, JSON.stringify(recs.slice(0, 50))); // Keep last 50

    return newRec;
};

export const completeRecommendation = (userId: string, farmId: string, recId: string): void => {
    const key = `recommendations_${userId}_${farmId}`;
    const recs = JSON.parse(localStorage.getItem(key) || '[]');
    const index = recs.findIndex((r: Recommendation) => r.id === recId);

    if (index !== -1) {
        recs[index].completed = true;
        localStorage.setItem(key, JSON.stringify(recs));
    }
};

// Irrigation schedule
export const getIrrigationSchedule = (farmId: string, cropId: string): IrrigationSchedule | null => {
    const key = `irrigation_${farmId}_${cropId}`;
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
};

export const saveIrrigationEvent = (farmId: string, cropId: string, event: Omit<IrrigationEvent, 'id'>): void => {
    const key = `irrigation_${farmId}_${cropId}`;
    const schedule = getIrrigationSchedule(farmId, cropId) || {
        farmId,
        cropId,
        schedule: [],
        waterUsage: {
            totalUsed: 0,
            averageDaily: 0,
            savings: 0,
            efficiency: 85,
            period: 'last_30_days'
        },
        recommendations: []
    };

    const newEvent: IrrigationEvent = {
        ...event,
        id: `irr_${Date.now()}`
    };

    schedule.schedule.unshift(newEvent);
    schedule.schedule = schedule.schedule.slice(0, 100); // Keep last 100 events

    // Update water usage stats
    if (event.status === 'completed') {
        schedule.waterUsage.totalUsed += event.amount;
        const completedEvents = schedule.schedule.filter(e => e.status === 'completed');
        schedule.waterUsage.averageDaily = schedule.waterUsage.totalUsed / Math.max(1, completedEvents.length);
    }

    localStorage.setItem(key, JSON.stringify(schedule));
};

// Get crop name in Turkish
export const getCropName = (cropType: string): string => {
    const names: Record<string, string> = {
        wheat: 'Buğday',
        barley: 'Arpa',
        corn: 'Mısır',
        rice: 'Pirinç',
        tomato: 'Domates',
        pepper: 'Biber',
        cucumber: 'Salatalık',
        eggplant: 'Patlıcan',
        apple: 'Elma',
        grape: 'Üzüm',
        olive: 'Zeytin',
        citrus: 'Narenciye',
        cotton: 'Pamuk',
        sunflower: 'Ayçiçeği',
        soybean: 'Soya'
    };
    return names[cropType] || cropType;
};

// Get stage name in Turkish
export const getStageName = (stage: string): string => {
    const names: Record<string, string> = {
        germination: 'Çimlenme',
        vegetative: 'Vejetatif',
        flowering: 'Çiçeklenme',
        fruiting: 'Meyve Tutumu',
        ripening: 'Olgunlaşma',
        harvest: 'Hasat'
    };
    return names[stage] || stage;
};
