import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { type ValidationError } from '../types';

export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
      await login(formData.email, formData.password);
      navigate('/profile');
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosError = err as { response?: { data?: { error?: string | ValidationError[] } } };
        const errorMessage = axiosError.response?.data?.error;
        
        if (typeof errorMessage === 'string') {
          setError(errorMessage);
        } else if (Array.isArray(errorMessage)) {
          const backendErrors: Record<string, string> = {};
          errorMessage.forEach((e: ValidationError) => {
            if (e.path && e.path[0]) {
              backendErrors[e.path[0]] = e.message;
            }
          });
          setErrors(backendErrors);
        } else {
          setError('Credenciales inválidas. Verifica tu email y contraseña.');
        }
      } else {
        setError('Error al iniciar sesión');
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
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand-purple rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-display font-bold text-2xl">TB</span>
          </div>
          <h1 className="font-display font-bold text-3xl text-text-primary mb-2">
            ¡Bienvenido de vuelta!
          </h1>
          <p className="text-text-secondary">
            Inicia sesión para acceder a tus favoritos y pedidos
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface rounded-card shadow-soft p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Email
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
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="••••••••"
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
                Iniciando sesión...
              </>
            ) : (
              'Iniciar Sesión'
            )}
          </button>

          <p className="text-center text-text-secondary text-sm pt-2">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="text-brand-purple font-semibold hover:underline">
              Regístrate aquí
            </Link>
          </p>
        </form>

        <div className="mt-6 bg-support-lavender rounded-card p-4 text-sm">
          <p className="font-semibold text-brand-purple mb-2">🔑 Credenciales de prueba:</p>
          <p className="text-text-secondary">
            <strong>Admin:</strong> admin@tacobell.com / admin123
          </p>
          <p className="text-text-secondary">
            <strong>Cliente:</strong> test@test.com / test123
          </p>
        </div>
      </div>
    </div>
  );
}