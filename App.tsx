
import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Globe2,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  Twitter,
  Leaf,
  Calendar,
  Sparkles,
  Shield,
  ArrowLeft,
  Map as MapIcon,
  Activity,
  ThermometerSun,
  Layers,
  Search,
  Target,
  Zap,
  Cpu,
  Droplets,
  Star,
  Sprout
} from 'lucide-react';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import Modal from './components/Modal';
import Dashboard from './components/Dashboard';
import { useAuth } from './contexts/AuthContext';
import { FEATURES, STATS, PRICING, TESTIMONIALS, BLOG_POSTS } from './constants';
import { BlogPost } from './types';

const App: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    type: 'signup' | 'login' | 'demo' | 'success';
    planName?: string;
  }>({
    isOpen: false,
    title: '',
    type: 'signup'
  });

  // Auto-slide carousel every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const openModal = (type: 'signup' | 'login' | 'demo' | 'success', title: string, planName?: string) => {
    setModalConfig({ isOpen: true, type, title, planName });
  };

  const closeModal = () => {
    setModalConfig(prev => ({ ...prev, isOpen: false }));
  };

  const scrollToSection = (id: string, smooth = true) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: smooth ? 'smooth' : 'auto'
      });
    }
  };

  const handleBlogClick = (post: BlogPost) => {
    setActiveBlog(post);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackFromBlog = () => {
    setActiveBlog(null);
    setTimeout(() => {
      scrollToSection('blog', true);
    }, 50);
  };

  // Show Dashboard if user is authenticated (AFTER all hooks)
  if (isAuthenticated) {
    return <Dashboard />;
  }

  if (activeBlog) {
    return (
      <div className="min-h-screen bg-white">
        <nav className="fixed top-0 left-0 right-0 z-[100] glass py-4">
          <div className="container mx-auto px-6 flex items-center justify-between">
            <button
              onClick={handleBackFromBlog}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-bold transition-all"
            >
              <ArrowLeft size={20} /> Bloglara Dön
            </button>
            <div className="flex items-center gap-2">
              <Leaf className="text-emerald-600" size={24} />
              <span className="font-black tracking-tighter uppercase">UREN <span className="text-emerald-600">AI</span></span>
            </div>
            <div className="w-20"></div>
          </div>
        </nav>

        <div className="pt-32 pb-24 container mx-auto px-6 max-w-4xl">
          <span className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8 inline-block">
            {activeBlog.category}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-[1.3] tracking-tight">
            {activeBlog.title}
          </h1>
          <div className="flex items-center gap-4 text-slate-400 font-medium mb-12">
            <Calendar size={18} /> {activeBlog.date} • 5 Dakika Okuma
          </div>
          <img
            src={activeBlog.image}
            alt={activeBlog.title}
            className="w-full h-[500px] object-cover rounded-[3rem] mb-12 shadow-2xl"
          />
          <div className="prose prose-xl prose-slate max-w-none text-slate-600 leading-relaxed space-y-8 font-medium">
            <p className="text-2xl text-slate-900 font-semibold italic">
              {activeBlog.summary}
            </p>
            <p>
              Tarım sektörü, dijitalleşmenin en heyecan verici aşamalarından birini yaşıyor. Yapay zeka, sadece veriyi işlemekle kalmıyor, aynı zamanda toprağın ve bitkinin biyolojik dilini anlayarak üreticiye gerçek zamanlı kararlar aldırmayı sağlıyor.
            </p>
          </div>
        </div>
        <footer className="bg-slate-50 py-12 text-center text-slate-400 font-medium border-t border-slate-100">
          © 2024 Uren AI Blog. Tüm Hakları Saklıdır.
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative bg-white">
      <Navbar onLogin={() => openModal('login', 'Giriş Yap')} onSignUp={() => openModal('signup', 'Ücretsiz Başla')} />

      {/* Hero Section - Left image removed, text centered */}
      <section className="relative h-screen min-h-[650px] flex items-center justify-center overflow-hidden">
        {/* Background Video/Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover"
            alt="Agricultural background"
          />
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-60">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-flying-over-a-large-green-field-41006-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-white"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto space-y-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-5 py-2 rounded-full text-sm font-semibold border border-white/20 shadow-xl">
              <Sparkles size={16} className="text-emerald-400" />
              <span>Yapay Zeka Destekli Tarım Devrimi</span>
            </div>

            <div
              className="cursor-pointer group select-none transition-transform active:scale-[0.99]"
              onClick={() => scrollToSection('features')}
            >
              <h1 className="text-5xl md:text-8xl font-extrabold text-white tracking-tight leading-[1.3] text-balance drop-shadow-2xl">
                Toprağı Veriye <br />
                <span className="text-emerald-400 italic group-hover:text-emerald-300 transition-colors">Bilgeliğe</span> Dönüştürün
              </h1>

              <p className="text-xl md:text-2xl text-emerald-50 max-w-2xl mt-8 mx-auto font-medium leading-relaxed drop-shadow-lg opacity-90 group-hover:opacity-100 transition-opacity">
                Drone ve uydu verilerini yapay zeka ile işleyen Uren AI ile tarlanızın her metrekaresini akıllıca yönetin.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
              <button
                onClick={() => openModal('signup', 'Hemen Ücretsiz Deneyin')}
                className="apple-button bg-emerald-500 text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-emerald-400 transition-all shadow-2xl shadow-emerald-500/20 flex items-center gap-3"
              >
                Hemen Başlayın
                <ArrowRight className="w-6 h-6" />
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className="apple-button bg-white/10 backdrop-blur-xl text-white border border-white/30 px-12 py-5 rounded-full text-xl font-bold hover:bg-white/20 transition-all"
              >
                Nasıl Çalışır?
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Features */}
      <section className="py-16 bg-white">
        <div id="features" className="container mx-auto px-6">
          <div className="mb-12 space-y-4">
            <h2 className="text-emerald-600 font-bold uppercase tracking-[0.2em] text-sm">Üstün Yetenekler</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight">Akıllı Tarımın Kalbi</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 bento-card bg-slate-50 rounded-[3rem] p-8 flex flex-col justify-between overflow-hidden relative group">
              <div className="relative z-10 max-w-md">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-5"><MapIcon size={24} /></div>
                <h4 className="text-2xl font-black text-slate-900 mb-4">Hassas Konum Analizi</h4>
                <p className="text-base text-slate-500 font-medium leading-relaxed">GIS ve uydu katmanlarını birleştirerek tarlanızın topografik yapısına özel reçeteler sunuyoruz.</p>
              </div>
              <div className="absolute right-[-10%] bottom-[-10%] w-2/3 h-full opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                <Layers size={400} />
              </div>
            </div>

            <div className="md:col-span-4 bento-card bg-emerald-600 rounded-[3rem] p-8 text-white relative group flex flex-col justify-between">
              <div>
                <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6"><Shield size={24} /></div>
                <h4 className="text-xl font-bold mb-4">Mahsul Güvenliği</h4>
                <p className="text-sm text-emerald-50 font-medium">Hastalık ve zararlı risklerini 7 gün önceden tespit eden yapay zeka kalkanı.</p>
              </div>
              <div className="absolute bottom-8 right-8 opacity-20 group-hover:scale-110 transition-transform">
                <Target size={96} />
              </div>
            </div>

            <div id="fentak" className="md:col-span-4 bento-card bg-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden group">
              <div className="mb-6">
                <div className="bg-emerald-500/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><Activity size={24} /></div>
                <h4 className="text-xl font-bold mb-2">Fenolojik Takip</h4>
                <p className="text-[10px] text-slate-400 font-medium">Büyüme evrelerini saniye saniye izleyen biyometrik takip sistemi.</p>
              </div>

              {/* Carousel Container */}
              <div className="relative overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${(activeSlide % 3) * 100}%)` }}
                >
                  {/* Slide 1 - Çimlenme */}
                  <div className="min-w-full">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                      <div className="bg-emerald-500/20 w-8 h-8 rounded-xl flex items-center justify-center mb-2">
                        <Sprout size={18} />
                      </div>
                      <h5 className="text-sm font-bold mb-1">Çimlenme</h5>
                      <p className="text-[9px] text-slate-400 leading-relaxed">Tohum aşamasından ilk yaprak çıkışına kadar detaylı izleme</p>
                      <div className="mt-2 h-1 w-full bg-emerald-50/20 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[30%]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Slide 2 - Vejetatif */}
                  <div className="min-w-full">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                      <div className="bg-emerald-500/20 w-8 h-8 rounded-xl flex items-center justify-center mb-2">
                        <Leaf size={18} />
                      </div>
                      <h5 className="text-sm font-bold mb-1">Vejetatif</h5>
                      <p className="text-[9px] text-slate-400 leading-relaxed">Yaprak ve gövde gelişiminin optimize edilmesi</p>
                      <div className="mt-2 h-1 w-full bg-emerald-50/20 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[65%]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Slide 3 - Hasat */}
                  <div className="min-w-full">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                      <div className="bg-emerald-500/20 w-8 h-8 rounded-xl flex items-center justify-center mb-2">
                        <Target size={18} />
                      </div>
                      <h5 className="text-sm font-bold mb-1">Hasat</h5>
                      <p className="text-[9px] text-slate-400 leading-relaxed">Optimal hasat zamanının belirlenmesi ve kalite kontrolü</p>
                      <div className="mt-2 h-1 w-full bg-emerald-50/20 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[95%]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Indicators */}
              <div className="flex gap-2 mt-4 justify-center">
                {[0, 1, 2].map((index) => (
                  <div
                    key={index}
                    className={`h-1 rounded-full transition-all duration-300 ${index === (activeSlide % 3) ? 'w-8 bg-emerald-500' : 'w-4 bg-emerald-500/30'
                      }`}
                  ></div>
                ))}
              </div>
            </div>

            <div className="md:col-span-8 bento-card bg-emerald-50 rounded-[3rem] p-8 flex flex-col md:flex-row items-center gap-8 group">
              <div className="flex-1">
                <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-emerald-600"><ThermometerSun size={24} /></div>
                <h4 className="text-2xl font-black text-slate-900 mb-4">Sanal Mikroklima (VMS)</h4>
                <p className="text-base text-slate-600 font-medium leading-relaxed">Tarlanıza özel hiper-yerel hava verileriyle sulamada %95 hassasiyet.</p>
              </div>
              <div className="flex-1 bg-white p-6 rounded-[2.5rem] shadow-2xl border border-emerald-100 w-full transition-all group-hover:scale-105">
                <div className="space-y-4">
                  <div className="flex justify-between items-center"><span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Nem Dengesi</span><span className="text-emerald-600 font-black text-xs">Optimal</span></div>
                  <div className="h-2 w-full bg-emerald-50 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-[82%]"></div></div>
                  <div className="flex justify-between items-center"><span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Toprak Isısı</span><span className="text-emerald-600 font-black text-xs">24°C</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div id="stats" className="container mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <h2 className="text-emerald-600 font-bold uppercase tracking-[0.2em] text-xs mb-4">Somut Sonuçlar</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Verimlilikte Uren AI Etkisi</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <div key={i} className="group relative h-[473px] rounded-[3rem] overflow-hidden bento-card flex flex-col justify-end p-9">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `url(${stat.bgImage})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                <div className="relative z-10 space-y-4">
                  <div className="bg-white/10 backdrop-blur-md text-white w-16 h-16 rounded-2xl flex items-center justify-center border border-white/20">
                    {React.cloneElement(stat.icon as React.ReactElement, { size: 30 })}
                  </div>
                  <div>
                    <span className="text-[4rem] font-black text-white tracking-tighter block mb-2">{stat.value}</span>
                    <p className="text-emerald-300 font-bold uppercase tracking-[0.2em] text-[11px]">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - RESTORED */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-4">Müşteri Yorumları</h3>
            <p className="text-slate-500 text-xl font-medium">Uren AI kullanan üreticilerimiz anlatıyor.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-between group hover:border-emerald-200 transition-all">
                <div>
                  <div className="flex gap-1 text-emerald-500 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-slate-600 font-medium leading-relaxed italic mb-10">"{t.content}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-50" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">{t.author}</h5>
                    <p className="text-slate-400 text-xs font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section - 4 Card Grid */}
      <section
        id="pricing"
        className="relative py-16 overflow-hidden transition-all duration-500"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
          e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
        }}
        style={{
          backgroundColor: '#1a1a2e',
          backgroundImage: `
            radial-gradient(circle 3150px at var(--mouse-x, 20%) var(--mouse-y, 30%), 
              rgba(120, 80, 50, 0.3), 
              transparent 65%
            ),
            radial-gradient(circle 2625px at calc(var(--mouse-x, 80%) * 1.2) calc(var(--mouse-y, 20%) * 0.8), 
              rgba(34, 197, 94, 0.35), 
              transparent 60%
            ),
            radial-gradient(circle 2888px at calc(100% - var(--mouse-x, 40%)) calc(var(--mouse-y, 70%) * 1.1), 
              rgba(234, 179, 8, 0.3), 
              transparent 63%
            ),
            radial-gradient(circle 3413px at calc(var(--mouse-x, 90%) * 0.9) calc(100% - var(--mouse-y, 80%)), 
              rgba(59, 130, 246, 0.3), 
              transparent 67%
            ),
            radial-gradient(circle 2363px at calc(var(--mouse-x, 10%) * 0.7) calc(var(--mouse-y, 90%) * 1.3), 
              rgba(16, 185, 129, 0.25), 
              transparent 57%
            ),
            radial-gradient(circle 3675px at calc(var(--mouse-x, 60%) * 1.1) calc(var(--mouse-y, 40%) * 0.9), 
              rgba(139, 92, 70, 0.28), 
              transparent 70%
            ),
            radial-gradient(circle 2730px at calc(100% - var(--mouse-x, 30%)) calc(100% - var(--mouse-y, 10%)), 
              rgba(220, 38, 38, 0.15), 
              transparent 61%
            )
          `
        }}
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-7xl font-bold text-white tracking-tight mb-6">Şeffaf Fiyatlandırma</h3>
            <p className="text-slate-400 text-xl font-medium">Büyüklüğünüz ne olursa olsun, Uren AI yanınızda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRICING.map((plan, i) => (
              <div
                key={i}
                className={`p-10 rounded-[3rem] border flex flex-col justify-between transition-all duration-500 backdrop-blur-xl hover:-translate-y-2 ${plan.highlight ? 'bg-emerald-600/80 border-emerald-400/30 scale-105 shadow-2xl z-10' : 'bg-white/10 border-white/20 hover:bg-white/15 hover:border-white/30'}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-10">
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-2">{plan.name}</h4>
                      <p className="text-white/50 text-sm font-medium leading-relaxed">{plan.description}</p>
                    </div>
                  </div>
                  <div className="mb-10">
                    <span className="text-5xl font-black text-white tracking-tighter">{plan.price}</span>
                    <span className="text-lg font-medium text-white/40 ml-2">{plan.period}</span>
                  </div>
                  <ul className="space-y-5 mb-10">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3 font-bold text-white/90 text-sm">
                        <CheckCircle2 className={`w-5 h-5 ${plan.highlight ? 'text-white/30' : 'text-emerald-400'}`} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <button onClick={() => openModal('success', 'Plan Talebi', plan.name)} className="w-full bg-white text-slate-900 py-5 rounded-2xl font-black text-lg hover:bg-slate-100 transition-all active:scale-95 shadow-xl">Hemen Başla</button>
              </div>
            ))}
          </div>
        </div>
      </section >

      {/* Blog & Haberler */}
      <section className="py-16 bg-white">
        <div id="blog" className="container mx-auto px-6">
          <div className="mb-12">
            <h3 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight">Blog & Haberler</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} onClick={() => handleBlogClick(post)} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-[2.5rem] mb-8 aspect-[5/4] shadow-2xl shadow-slate-200">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-slate-900 uppercase tracking-widest">{post.category}</span>
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors leading-tight mb-4">{post.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed line-clamp-2">{post.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section >

      {/* Sunum Al CTA - RESTORED */}
      < section className="py-12 bg-white border-b border-slate-100" >
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-100 p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
            <div className="flex items-center gap-6">
              <div className="bg-emerald-600 text-white p-4 rounded-2xl shadow-lg"><Search size={32} /></div>
              <div>
                <h4 className="text-xl font-bold text-slate-900">Platformumuzu Keşfedin</h4>
                <p className="text-slate-500 font-medium text-sm">Ücretsiz 15 dakikalık canlı sunum ile sistemi görün.</p>
              </div>
            </div>
            <button onClick={() => openModal('demo', 'Sunum Talebi')} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all apple-button whitespace-nowrap">Sunum Al</button>
          </div>
        </div>
      </section >

      {/* Footer */}
      < footer className="bg-white pt-16 pb-8 border-t border-slate-100 font-medium overflow-hidden" >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-lg"><Leaf size={24} /></div>
                <span className="text-3xl font-black tracking-tighter text-slate-900 uppercase">UREN <span className="text-emerald-600">AI</span></span>
              </div>
              <p className="text-slate-400 max-w-xs mb-10 leading-relaxed font-medium">Toprağın dijital ikizini oluşturuyor, veriyi berekete dönüştürüyoruz. Geleceğin tarımı burada.</p>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-slate-50 rounded-xl hover:text-emerald-600 transition-all"><Instagram size={20} /></a>
                <a href="#" className="p-3 bg-slate-50 rounded-xl hover:text-emerald-600 transition-all"><Linkedin size={20} /></a>
                <a href="#" className="p-3 bg-slate-50 rounded-xl hover:text-emerald-600 transition-all"><Twitter size={20} /></a>
              </div>
            </div>

            <div>
              <h5 className="text-slate-900 font-black mb-8 text-xs uppercase tracking-[0.2em]">Çözümler</h5>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-emerald-600 transition-all">AI Danışmanlık</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">VMS Analizi</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Hassas Sulama</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Zararlı Tahmini</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Drone Entegrasyonu</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-slate-900 font-black mb-8 text-xs uppercase tracking-[0.2em]">Ürünler</h5>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-emerald-600 transition-all">Uren Mobile</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Web Dashboard</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Uren API</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Sensör Paketleri</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-slate-900 font-black mb-8 text-xs uppercase tracking-[0.2em]">Kurumsal</h5>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-emerald-600 transition-all">Hakkımızda</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Kariyer</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Basın Odası</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">İletişim</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-slate-900 font-black mb-8 text-xs uppercase tracking-[0.2em]">Yasal</h5>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-emerald-600 transition-all">Gizlilik Politikası</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Kullanım Şartları</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">KVKK Metni</a></li>
                <li><a href="#" className="hover:text-emerald-600 transition-all">Çerez Politikası</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-400">
            <p>© 2024 Uren AI Technologies Inc. Gelecek toprakta, güç veride.</p>
            <div className="flex gap-8 font-bold">
              <span className="flex items-center gap-2"><Globe2 size={16} /> Türkçe (TR)</span>
              <span>İstanbul, TR</span>
            </div>
          </div>
        </div>
      </footer >

      <Chatbot />
      <Modal isOpen={modalConfig.isOpen} onClose={closeModal} title={modalConfig.title} type={modalConfig.type} planName={modalConfig.planName} />
    </div >
  );
};

export default App;
