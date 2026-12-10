import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Mail, Lock, User, Phone, MapPin, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { type ValidationError } from '../types';

export default function Register() {
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    navigate('/profile');
    return null;
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[\d\s-()]{7,20}$/;

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Ingresa un email válido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    if (formData.phone && !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Ingresa un teléfono válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setErrors({});

    if (!validateForm()) return;

    setLoading(true);
    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        phone: formData.phone.trim() || undefined,
        address: formData.address.trim() || undefined,
      });
      navigate('/profile');
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosError = err as { response?: { data?: { error?: string | ValidationError[] } } };
        const errorMessage = axiosError.response?.data?.error;
        
        if (Array.isArray(errorMessage)) {
          const backendErrors: Record<string, string> = {};
          errorMessage.forEach((e: ValidationError) => {
            if (e.path && e.path[0]) {
              backendErrors[e.path[0]] = e.message;
            }
          });
          setErrors(backendErrors);
        } else if (typeof errorMessage === 'string') {
          setError(errorMessage);
        } else {
          setError('Error al crear la cuenta. Intenta nuevamente.');
        }
      } else {
        setError('Error al crear la cuenta');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4 pb-24 md:pb-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-brand-purple rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-display font-bold text-2xl">TB</span>
          </div>
          <h1 className="font-display font-bold text-3xl text-text-primary mb-2">
            Crea tu cuenta
          </h1>
          <p className="text-text-secondary">
            Guarda tus favoritos y revisa tu historial
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface rounded-card shadow-soft p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Nombre completo *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Juan Pérez"
                className={`w-full pl-10 pr-4 py-2.5 bg-cream rounded-lg border transition-colors focus:outline-none ${
                  errors.name 
                    ? 'border-status-error focus:border-status-error' 
                    : 'border-transparent focus:border-brand-orange'
                }`}
              />
            </div>
            {errors.name && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="tu@email.com"
                className={`w-full pl-10 pr-4 py-2.5 bg-cream rounded-lg border transition-colors focus:outline-none ${
                  errors.email 
                    ? 'border-status-error focus:border-status-error' 
                    : 'border-transparent focus:border-brand-orange'
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Contraseña *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className={`w-full pl-10 pr-10 py-2.5 bg-cream rounded-lg border transition-colors focus:outline-none ${
                  errors.password 
                    ? 'border-status-error focus:border-status-error' 
                    : 'border-transparent focus:border-brand-orange'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.password}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Confirmar contraseña *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                placeholder="Repite tu contraseña"
                className={`w-full pl-10 pr-4 py-2.5 bg-cream rounded-lg border transition-colors focus:outline-none ${
                  errors.confirmPassword 
                    ? 'border-status-error focus:border-status-error' 
                    : 'border-transparent focus:border-brand-orange'
                }`}
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Teléfono <span className="text-text-secondary/60">(opcional)</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+52 555 123 4567"
                className={`w-full pl-10 pr-4 py-2.5 bg-cream rounded-lg border transition-colors focus:outline-none ${
                  errors.phone 
                    ? 'border-status-error focus:border-status-error' 
                    : 'border-transparent focus:border-brand-orange'
                }`}
              />
            </div>
            {errors.phone && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Dirección <span className="text-text-secondary/60">(opcional)</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-text-secondary" />
              <textarea
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Tu dirección de entrega habitual"
                rows={2}
                className={`w-full pl-10 pr-4 py-2.5 bg-cream rounded-lg border transition-colors focus:outline-none resize-none ${
                  errors.address 
                    ? 'border-status-error focus:border-status-error' 
                    : 'border-transparent focus:border-brand-orange'
                }`}
              />
            </div>
          </div>

          {error && (
            <div className="bg-status-error/10 border border-status-error text-status-error px-4 py-3 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-orange text-white font-bold py-3 rounded-pill hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creando cuenta...
              </>
            ) : (
              'Crear Cuenta'
            )}
          </button>

          <p className="text-center text-text-secondary text-sm pt-1">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-brand-purple font-semibold hover:underline">
              Inicia sesión
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}