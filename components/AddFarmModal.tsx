import React, { useState } from 'react';
import { X, MapPin, Plus, Loader } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { addFarm, addCrop, getCropName } from '../services/farmService';
import { Farm, Crop, CropType, PhenologicalStage } from '../types';

interface AddFarmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const CROP_TYPES: { value: CropType; label: string }[] = [
    { value: 'wheat', label: 'Buğday' },
    { value: 'barley', label: 'Arpa' },
    { value: 'corn', label: 'Mısır' },
    { value: 'tomato', label: 'Domates' },
    { value: 'pepper', label: 'Biber' },
    { value: 'cucumber', label: 'Salatalık' },
    { value: 'grape', label: 'Üzüm' },
    { value: 'olive', label: 'Zeytin' },
    { value: 'cotton', label: 'Pamuk' },
    { value: 'sunflower', label: 'Ayçiçeği' }
];

const SOIL_TYPES = [
    { value: 'clay', label: 'Killi Toprak' },
    { value: 'sandy', label: 'Kumlu Toprak' },
    { value: 'loamy', label: 'Tınlı Toprak' },
    { value: 'silty', label: 'Siltli Toprak' },
    { value: 'peaty', label: 'Turbalı Toprak' }
];

const STAGES: { value: PhenologicalStage; label: string }[] = [
    { value: 'germination', label: 'Çimlenme' },
    { value: 'vegetative', label: 'Vejetatif' },
    { value: 'flowering', label: 'Çiçeklenme' },
    { value: 'fruiting', label: 'Meyve Tutumu' },
    { value: 'ripening', label: 'Olgunlaşma' }
];

const AddFarmModal: React.FC<AddFarmModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const { user, updateUser } = useAuth();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [farmData, setFarmData] = useState({
        name: '',
        lat: 39.9334, // Default: Ankara
        lng: 32.8597,
        address: '',
        area: '',
        soilType: 'loamy' as const,
        elevation: '',
        slope: ''
    });

    const [cropData, setCropData] = useState({
        type: 'wheat' as CropType,
        variety: '',
        plantingDate: '',
        currentStage: 'vegetative' as PhenologicalStage,
        area: ''
    });

    if (!isOpen) return null;

    const handleGetLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setFarmData({
                        ...farmData,
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        address: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`
                    });
                },
                (error) => {
                    alert('Konum alınamadı. Lütfen manuel olarak girin.');
                }
            );
        }
    };

    const handleSubmit = async () => {
        if (!user) return;

        setLoading(true);
        try {
            // Create farm
            const newFarm = addFarm(user.id, {
                name: farmData.name,
                location: {
                    lat: farmData.lat,
                    lng: farmData.lng,
                    address: farmData.address || `${farmData.lat}, ${farmData.lng}`
                },
                area: parseFloat(farmData.area),
                soilType: farmData.soilType,
                elevation: parseFloat(farmData.elevation) || 0,
                slope: parseFloat(farmData.slope) || 0,
                crops: []
            });

            // Add crop to farm
            const expectedHarvest = new Date(cropData.plantingDate);
            expectedHarvest.setMonth(expectedHarvest.getMonth() + 4); // Estimate 4 months

            addCrop(user.id, newFarm.id, {
                farmId: newFarm.id,
                type: cropData.type,
                variety: cropData.variety,
                plantingDate: cropData.plantingDate,
                expectedHarvestDate: expectedHarvest.toISOString().split('T')[0],
                currentStage: cropData.currentStage,
                stageProgress: 50,
                area: parseFloat(cropData.area)
            });

            // Update user in context
            const updatedUser = {
                ...user,
                farms: [...(user.farms || []), newFarm]
            };
            updateUser(updatedUser);

            onSuccess();
            onClose();
        } catch (error) {
            alert('Bir hata oluştu. Lütfen tekrar deneyin.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl">
                <div className="p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-bold text-slate-900">
                            {step === 1 ? 'Tarla Bilgileri' : 'Mahsul Bilgileri'}
                        </h3>
                        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <X size={24} className="text-slate-400" />
                        </button>
                    </div>

                    {/* Progress Steps */}
                    <div className="flex items-center gap-4 mb-8">
                        <div className={`flex-1 h-2 rounded-full ${step >= 1 ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
                        <div className={`flex-1 h-2 rounded-full ${step >= 2 ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>
                    </div>

                    {step === 1 ? (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Tarla Adı</label>
                                <input
                                    type="text"
                                    value={farmData.name}
                                    onChange={(e) => setFarmData({ ...farmData, name: e.target.value })}
                                    placeholder="Örn: Aşağı Tarla, Üst Parsel"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Enlem (Latitude)</label>
                                    <input
                                        type="number"
                                        step="0.0001"
                                        value={farmData.lat}
                                        onChange={(e) => setFarmData({ ...farmData, lat: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Boylam (Longitude)</label>
                                    <input
                                        type="number"
                                        step="0.0001"
                                        value={farmData.lng}
                                        onChange={(e) => setFarmData({ ...farmData, lng: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleGetLocation}
                                className="w-full bg-blue-50 text-blue-600 py-3 rounded-xl font-medium hover:bg-blue-100 transition-all flex items-center justify-center gap-2"
                            >
                                <MapPin size={20} />
                                Konumumu Kullan
                            </button>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Alan (Hektar)</label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={farmData.area}
                                        onChange={(e) => setFarmData({ ...farmData, area: e.target.value })}
                                        placeholder="Örn: 5.5"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Toprak Tipi</label>
                                    <select
                                        value={farmData.soilType}
                                        onChange={(e) => setFarmData({ ...farmData, soilType: e.target.value as any })}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    >
                                        {SOIL_TYPES.map(type => (
                                            <option key={type.value} value={type.value}>{type.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <button
                                onClick={() => setStep(2)}
                                disabled={!farmData.name || !farmData.area}
                                className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Devam Et
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Mahsul Tipi</label>
                                    <select
                                        value={cropData.type}
                                        onChange={(e) => setCropData({ ...cropData, type: e.target.value as CropType })}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    >
                                        {CROP_TYPES.map(type => (
                                            <option key={type.value} value={type.value}>{type.label}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Çeşit</label>
                                    <input
                                        type="text"
                                        value={cropData.variety}
                                        onChange={(e) => setCropData({ ...cropData, variety: e.target.value })}
                                        placeholder="Örn: Bezostaja, Pehlivan"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Ekim Tarihi</label>
                                    <input
                                        type="date"
                                        value={cropData.plantingDate}
                                        onChange={(e) => setCropData({ ...cropData, plantingDate: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Mevcut Aşama</label>
                                    <select
                                        value={cropData.currentStage}
                                        onChange={(e) => setCropData({ ...cropData, currentStage: e.target.value as PhenologicalStage })}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    >
                                        {STAGES.map(stage => (
                                            <option key={stage.value} value={stage.value}>{stage.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Mahsul Alanı (Hektar)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={cropData.area}
                                    onChange={(e) => setCropData({ ...cropData, area: e.target.value })}
                                    placeholder="Örn: 3.5"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => setStep(1)}
                                    className="flex-1 bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                                >
                                    Geri
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={loading || !cropData.variety || !cropData.plantingDate || !cropData.area}
                                    className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading && <Loader size={20} className="animate-spin" />}
                                    {loading ? 'Kaydediliyor...' : 'Tamamla'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AddFarmModal;
