
import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, Loader } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  type: 'signup' | 'login' | 'demo' | 'success';
  planName?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, type, planName }) => {
  const { login, signup } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (type === 'login') {
        if (!formData.email || !formData.password) {
          setError('Lütfen tüm alanları doldurun');
          setLoading(false);
          return;
        }

        const success = await login(formData.email, formData.password);
        if (success) {
          onClose();
          window.location.reload(); // Refresh to show dashboard
        } else {
          setError('E-posta veya şifre hatalı');
        }
      } else if (type === 'signup') {
        if (!formData.name || !formData.email || !formData.password) {
          setError('Lütfen tüm alanları doldurun');
          setLoading(false);
          return;
        }

        if (!validateEmail(formData.email)) {
          setError('Geçerli bir e-posta adresi girin');
          setLoading(false);
          return;
        }

        if (formData.password.length < 6) {
          setError('Şifre en az 6 karakter olmalıdır');
          setLoading(false);
          return;
        }

        const success = await signup(formData.name, formData.email, formData.password, formData.phone);
        if (success) {
          onClose();
          window.location.reload(); // Refresh to show dashboard
        } else {
          setError('Bu e-posta adresi zaten kullanılıyor');
        }
      } else {
        // Demo request - just close modal
        onClose();
      }
    } catch (err) {
      setError('Bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X size={24} className="text-slate-400" />
            </button>
          </div>

          {type === 'success' ? (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <p className="text-slate-600 mb-8">
                Tebrikler! {planName && <span className="font-bold">{planName} </span>} talebiniz başarıyla alındı. Ekibimiz en kısa sürede sizinle iletişime geçecektir.
              </p>
              <button
                onClick={onClose}
                className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
              >
                Anladım
              </button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 text-red-700">
                  <AlertCircle size={20} />
                  <span className="text-sm font-medium">{error}</span>
                </div>
              )}

              {type !== 'login' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Ad Soyad</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Mehmet Yılmaz"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">E-posta Adresi</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="ornek@mail.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>

              {type === 'demo' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Telefon Numarası</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                </div>
              )}

              {(type === 'login' || type === 'signup') && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Şifre</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  />
                  {type === 'signup' && (
                    <p className="text-xs text-slate-400 mt-1">En az 6 karakter</p>
                  )}
                </div>
              )}

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading && <Loader size={20} className="animate-spin" />}
                  {loading ? 'İşleniyor...' : type === 'login' ? 'Giriş Yap' : type === 'demo' ? 'Sunum Talebi Gönder' : 'Hesabımı Oluştur'}
                </button>
              </div>

              {type === 'signup' && (
                <p className="text-center text-xs text-slate-400 mt-4">
                  Kayıt olarak Kullanım Şartları ve Gizlilik Politikası'nı kabul etmiş sayılırsınız.
                </p>
              )}

              {type === 'login' && (
                <p className="text-center text-sm text-slate-500 mt-4">
                  Hesabınız yok mu?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setFormData({ name: '', email: '', password: '', phone: '' });
                    }}
                    className="text-emerald-600 font-bold hover:underline"
                  >
                    Ücretsiz Kaydolun
                  </button>
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
