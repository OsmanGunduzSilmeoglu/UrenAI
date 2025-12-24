
import React from 'react';
import {
  Sprout,
  MapPin,
  CloudRain,
  Cpu,
  TrendingUp,
  ShieldCheck,
  Droplets,
  Bug,
  Zap,
  Leaf
} from 'lucide-react';
import { Feature, PricingPlan, Testimonial, BlogPost } from './types';

export const FEATURES: Feature[] = [
  {
    id: 'rag-engine',
    title: 'RAG Destekli Bilgi Tabanı',
    description: 'LLM halüsinasyonlarını minimize eden, akademik ve kurumsal verilerle eğitilmiş uzman agronomik motor.',
    icon: <Cpu className="w-6 h-6" />
  },
  {
    id: 'gis-location',
    title: 'Hassas Konum Analizi',
    description: 'GPS verileriyle tarlanızın topografya, yükselti ve toprak haritalarına göre özelleşmiş tavsiyeler.',
    icon: <MapPin className="w-6 h-6" />
  },
  {
    id: 'micro-climate',
    title: 'Sanal Mikroklima (VMS)',
    description: 'Hiper-yerel hava durumu verileriyle sulama ve ilaçlama zamanlamasında %90 doğruluk.',
    icon: <CloudRain className="w-6 h-6" />
  },
  {
    id: 'pse-engine',
    title: 'Fenolojik Durum Takibi',
    description: 'Mahsulün gelişim aşamalarını (PSE) takip eden ve büyüme evresine özel direktifler sunan akıllı motor.',
    icon: <Sprout className="w-6 h-6" />
  }
];

export const STATS = [
  {
    label: 'Su Tasarrufu',
    value: '%25+',
    icon: <Droplets />,
    bgImage: '/river.jfif'
  },
  {
    label: 'Zararlı Kontrolü',
    value: '%40',
    icon: <Bug />,
    bgImage: '/Pentatomidae_-_Halyomorpha_halys-001.JPG'
  },
  {
    label: 'Maliyet Optimizasyonu',
    value: '%30',
    icon: <Zap />,
    bgImage: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=800' // Precision fertilizer/soil tech
  },
  {
    label: 'Verim Artışı',
    value: '%18',
    icon: <TrendingUp />,
    bgImage: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&q=80&w=800' // Lush healthy green crops
  },
];

export const PRICING: PricingPlan[] = [
  {
    name: 'Ücretsiz',
    price: '0₺',
    period: '/ay',
    description: 'Bireysel deneme için temel araçlar.',
    features: ['Temel Hava Durumu', '1 Adet Parsel Kaydı', 'Topluluk Erişimi', 'E-posta Desteği']
  },
  {
    name: 'Başlangıç',
    price: '199₺',
    period: '/ay',
    description: 'Küçük aile çiftlikleri ve hobi bahçeleri için.',
    features: ['5 Parsel Kaydı', 'Haftalık Raporlama', 'SMS Uyarıları', 'VMS Lite Erişimi'],
    highlight: false
  },
  {
    name: 'Profesyonel',
    price: '499₺',
    period: '/ay',
    description: 'Ticari üretim yapan profesyonel çiftçiler için.',
    features: ['Sınırsız Parsel', 'Anlık AI Danışmanlık', 'Hastalık Tahmini', 'Uydu Takibi', 'Öncelikli Destek'],
    highlight: true
  },
  {
    name: 'Enterprise',
    price: 'Özel',
    period: '',
    description: 'Kurumlar ve Kooperatifler için.',
    features: ['API Erişimi', 'Drone Entegrasyonu', 'Filo Yönetimi', 'Özel Agronomist Ataması'],
    highlight: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Mehmet Yılmaz',
    role: 'Pamuk Üreticisi',
    content: 'Uren AI sayesinde sulama zamanlamasını değiştirdim ve bu sene su faturamda %25 tasarruf sağladım. Müthiş bir teknoloji.',
    avatar: 'https://i.pravatar.cc/150?u=mehmet'
  },
  {
    id: '2',
    author: 'Dr. Ayşe Demir',
    role: 'Ziraat Mühendisi',
    content: 'Saha çalışmalarımızda Uren AI\'nın fenolojik takip motoru işimizi çok kolaylaştırıyor. Veriler inanılmaz hassas.',
    avatar: 'https://i.pravatar.cc/150?u=ayse'
  },
  {
    id: '3',
    author: 'Kenan Sönmez',
    role: 'Elma Bahçesi Sahibi',
    content: 'İlaçlama maliyetlerimi ilk 3 ayda %20 aşağı çektim. Yapay zekanın ne zaman ilaç atacağımı söylemesi güven verici.',
    avatar: 'https://i.pravatar.cc/150?u=kenan'
  },
  {
    id: '4',
    author: 'Fatma Şahin',
    role: 'Sera İşletmecisi',
    content: 'Mikroklima verileri sera içindeki nem dengesini yönetmemde devrim yarattı. Kayıplarımız neredeyse sıfıra inci.',
    avatar: 'https://i.pravatar.cc/150?u=fatma'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Yapay Zeka Tarımda Verimliliği Nasıl Artırıyor?',
    summary: 'Modern tarım yöntemlerinde yapay zekanın rolü ve su tasarrufu üzerindeki kritik etkilerini inceliyoruz.',
    date: '15 Mart 2024',
    category: 'Teknoloji',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b2',
    title: 'İklim Değişikliğine Karşı Akıllı Sulama Sistemleri',
    summary: 'Değişen iklim koşullarında mahsul güvenliğini sağlamak için yeni nesil mikroklima analizlerinin önemi.',
    date: '10 Mart 2024',
    category: 'Sürdürülebilirlik',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b3',
    title: 'Hassas Tarım: Geleceğin Çiftçiliği',
    summary: 'İleri teknoloji perspektifiyle verinin tarlada işlenmesi ve karar destek mekanizmalarının dijitalleşme süreci.',
    date: '05 Mart 2024',
    category: 'Eğitim',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=800'
  }
];
