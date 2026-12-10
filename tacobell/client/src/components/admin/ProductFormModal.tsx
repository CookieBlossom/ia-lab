import { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { api } from '../../services/api';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  product?: any | null;
  categories: any[];
}

export const ProductFormModal = ({ 
  isOpen, 
  onClose, 
  onSuccess, 
  product, 
  categories 
}: ProductFormModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    badge: '',
    rating: '4.8',
    isAvailable: true,
    isFeatured: false,
    categoryId: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price?.toString() || '',
        imageUrl: product.imageUrl || '',
        badge: product.badge || '',
        rating: product.rating?.toString() || '4.8',
        isAvailable: product.isAvailable ?? true,
        isFeatured: product.isFeatured ?? false,
        categoryId: product.categoryId?.toString() || '',
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        imageUrl: '',
        badge: '',
        rating: '4.8',
        isAvailable: true,
        isFeatured: false,
        categoryId: categories[0]?.id?.toString() || '',
      });
    }
    setErrors({});
    setError('');
  }, [product, categories, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'El nombre debe tener al menos 2 caracteres';
    }
    if (!formData.description.trim() || formData.description.trim().length < 5) {
      newErrors.description = 'La descripción debe tener al menos 5 caracteres';
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'El precio debe ser mayor a 0';
    }
    if (!formData.imageUrl.trim()) {
      newErrors.imageUrl = 'La URL de la imagen es requerida';
    } else {
      try {
        new URL(formData.imageUrl);
      } catch {
        newErrors.imageUrl = 'Ingresa una URL válida';
      }
    }
    if (!formData.categoryId) {
      newErrors.categoryId = 'Selecciona una categoría';
    }
    const rating = parseFloat(formData.rating);
    if (isNaN(rating) || rating < 0 || rating > 5) {
      newErrors.rating = 'El rating debe estar entre 0 y 5';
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
      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.price),
        imageUrl: formData.imageUrl.trim(),
        badge: formData.badge || null,
        rating: parseFloat(formData.rating),
        isAvailable: formData.isAvailable,
        isFeatured: formData.isFeatured,
        categoryId: parseInt(formData.categoryId),
      };

      if (product) {
        await api.patch(`/admin/products/${product.id}`, payload);
      } else {
        await api.post('/admin/products', payload);
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      const errorMessage = err.response?.data?.error;
      if (Array.isArray(errorMessage)) {
        const backendErrors: Record<string, string> = {};
        errorMessage.forEach((e: any) => {
          if (e.path && e.path[0]) {
            backendErrors[e.path[0]] = e.message;
          }
        });
        setErrors(backendErrors);
      } else {
        setError(errorMessage || 'Error al guardar el producto');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-surface rounded-card shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="font-display font-bold text-2xl text-text-primary">
            {product ? 'Editar Producto' : 'Nuevo Producto'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Nombre del producto *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Ej: Crunchy Taco"
              className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none ${
                errors.name ? 'border-status-error' : 'border-transparent focus:border-brand-orange'
              }`}
            />
            {errors.name && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.name}
              </p>
            )}
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Descripción *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Ingredientes y descripción del producto..."
              rows={3}
              className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none resize-none ${
                errors.description ? 'border-status-error' : 'border-transparent focus:border-brand-orange'
              }`}
            />
            {errors.description && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.description}
              </p>
            )}
          </div>

          {/* Precio y Rating */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Precio ($) *
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => handleChange('price', e.target.value)}
                placeholder="0.00"
                className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none ${
                  errors.price ? 'border-status-error' : 'border-transparent focus:border-brand-orange'
                }`}
              />
              {errors.price && (
                <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.price}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Rating (0-5)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.rating}
                onChange={(e) => handleChange('rating', e.target.value)}
                className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none ${
                  errors.rating ? 'border-status-error' : 'border-transparent focus:border-brand-orange'
                }`}
              />
              {errors.rating && (
                <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.rating}
                </p>
              )}
            </div>
          </div>

          {/* URL de imagen */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              URL de imagen *
            </label>
            <input
              type="text"
              value={formData.imageUrl}
              onChange={(e) => handleChange('imageUrl', e.target.value)}
              placeholder="https://ejemplo.com/imagen.jpg"
              className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none ${
                errors.imageUrl ? 'border-status-error' : 'border-transparent focus:border-brand-orange'
              }`}
            />
            {errors.imageUrl && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.imageUrl}
              </p>
            )}
            {formData.imageUrl && (
              <img 
                src={formData.imageUrl} 
                alt="Preview" 
                className="mt-2 w-32 h-32 object-cover rounded-lg"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            )}
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Categoría *
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => handleChange('categoryId', e.target.value)}
              className={`w-full px-4 py-2 bg-cream rounded-lg border transition-colors focus:outline-none ${
                errors.categoryId ? 'border-status-error' : 'border-transparent focus:border-brand-orange'
              }`}
            >
              <option value="">Selecciona una categoría</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.categoryId && (
              <p className="text-status-error text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.categoryId}
              </p>
            )}
          </div>

          {/* Badge */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Badge (opcional)
            </label>
            <select
              value={formData.badge}
              onChange={(e) => handleChange('badge', e.target.value)}
              className="w-full px-4 py-2 bg-cream rounded-lg border border-transparent focus:border-brand-orange focus:outline-none"
            >
              <option value="">Sin badge</option>
              <option value="BESTSELLER">BESTSELLER</option>
              <option value="POPULAR">POPULAR</option>
              <option value="SAVE 15%">SAVE 15%</option>
              <option value="NEW">NEW</option>
            </select>
          </div>

          {/* Checkboxes */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isAvailable}
                onChange={(e) => handleChange('isAvailable', e.target.checked)}
                className="w-4 h-4 text-brand-orange rounded focus:ring-brand-orange"
              />
              <span className="text-sm font-medium text-text-primary">Disponible</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isFeatured}
                onChange={(e) => handleChange('isFeatured', e.target.checked)}
                className="w-4 h-4 text-brand-orange rounded focus:ring-brand-orange"
              />
              <span className="text-sm font-medium text-text-primary">Destacado</span>
            </label>
          </div>

          {/* Error general */}
          {error && (
            <div className="bg-status-error/10 border border-status-error text-status-error px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-surface text-text-primary font-bold py-3 rounded-pill border-2 border-gray-200 hover:bg-cream transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-brand-orange text-white font-bold py-3 rounded-pill hover:bg-orange-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Guardando...' : product ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};