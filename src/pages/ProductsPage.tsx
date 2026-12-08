import { useEffect, useState } from 'react';
import {
  getProducts,
  createProduct,
  deleteProduct,
  getCategories,
  getProviders,
  createCategory,
  createProvider,
  type Product,
  type CreateProductDto,
  type Category,
  type Provider,
} from '../services/productService';
import { Modal } from '../components/ui/Modal';

export const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [isCreatingProvider, setIsCreatingProvider] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newProviderName, setNewProviderName] = useState('');
  const [showCategoryInput, setShowCategoryInput] = useState(false);
  const [showProviderInput, setShowProviderInput] = useState(false);
  
  // Estado del formulario
  const [formData, setFormData] = useState<CreateProductDto>({
    nombre: '',
    descripcion: '',
    precio: 0,
    stockActual: 0,
    stockMinimo: 0,
    codigoBarras: '',
    tipoMedida: 'UNIDAD',
    categoryId: '',
    providerId: '',
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError('Error al cargar los productos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadCategoriesAndProviders = async () => {
    try {
      const [cats, provs] = await Promise.all([
        getCategories(),
        getProviders(),
      ]);
      setCategories(cats);
      setProviders(provs);
    } catch (err) {
      console.error('Error al cargar categorías o proveedores:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    loadCategoriesAndProviders();
  }, []);

  const handleDelete = async (id: string, nombre: string) => {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar el producto "${nombre}"?`
    );
    
    if (!confirmed) return;
    
    try {
      await deleteProduct(id);
      // Refrescar la lista de productos
      await fetchProducts();
    } catch (err) {
      alert('Error al eliminar el producto');
      console.error(err);
    }
  };

  const handleOpenModal = () => {
    // Resetear el formulario
    setFormData({
      nombre: '',
      descripcion: '',
      precio: 0,
      stockActual: 0,
      stockMinimo: 0,
      codigoBarras: '',
      tipoMedida: 'UNIDAD',
      categoryId: categories.length > 0 ? categories[0].id : '',
      providerId: '',
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'precio' || name === 'stockActual' || name === 'stockMinimo'
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) {
      alert('Por favor ingresa un nombre para la categoría');
      return;
    }
    
    setIsCreatingCategory(true);
    try {
      const newCategory = await createCategory(newCategoryName.trim());
      // Refrescar la lista de categorías
      await loadCategoriesAndProviders();
      // Seleccionar automáticamente la nueva categoría
      setFormData((prev) => ({ ...prev, categoryId: newCategory.id }));
      // Limpiar el input y ocultar
      setNewCategoryName('');
      setShowCategoryInput(false);
      setIsCreatingCategory(false);
    } catch (err) {
      alert('Error al crear la categoría');
      console.error(err);
      setIsCreatingCategory(false);
    }
  };

  const handleCreateProvider = async () => {
    if (!newProviderName.trim()) {
      alert('Por favor ingresa un nombre para el proveedor');
      return;
    }
    
    setIsCreatingProvider(true);
    try {
      const newProvider = await createProvider(newProviderName.trim());
      // Refrescar la lista de proveedores
      await loadCategoriesAndProviders();
      // Seleccionar automáticamente el nuevo proveedor
      setFormData((prev) => ({ ...prev, providerId: newProvider.id }));
      // Limpiar el input y ocultar
      setNewProviderName('');
      setShowProviderInput(false);
      setIsCreatingProvider(false);
    } catch (err) {
      alert('Error al crear el proveedor');
      console.error(err);
      setIsCreatingProvider(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.codigoBarras || !formData.categoryId) {
      alert('Por favor completa los campos obligatorios');
      return;
    }
    
    setIsSubmitting(true);
    try {
      // Preparar los datos para enviar (providerId puede ser undefined si está vacío)
      const productToCreate: CreateProductDto = {
        ...formData,
        providerId: formData.providerId || undefined,
      };
      
      await createProduct(productToCreate);
      setIsModalOpen(false);
      // Refrescar la lista de productos
      await fetchProducts();
    } catch (err) {
      alert('Error al crear el producto');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Validación defensiva antes del filtro
  const filteredProducts = Array.isArray(products)
    ? products.filter((product) => {
        if (!product) return false;
        const search = searchTerm.toLowerCase();
        return (
          product.nombre?.toLowerCase().includes(search) ||
          product.descripcion?.toLowerCase().includes(search) ||
          product.codigoBarras?.toLowerCase().includes(search)
        );
      })
    : [];

  if (loading) {
    return (
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold">Gestión de Productos</h1>
        <p className="text-slate-600">Cargando productos...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold">Gestión de Productos</h1>
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
          {error}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold">Gestión de Productos</h1>
        <button
          onClick={handleOpenModal}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Crear Producto
        </button>
      </div>

      {/* Barra de búsqueda */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Buscar por nombre, descripción o código de barras..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Tabla de productos */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Descripción
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Precio
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Código de Barras
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-slate-500">
                    {searchTerm ? 'No se encontraron productos que coincidan con la búsqueda' : 'No hay productos disponibles'}
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const precio = typeof product.precio === 'string' 
                    ? parseFloat(product.precio) 
                    : product.precio;
                  const precioFormateado = isNaN(precio) ? 'N/A' : `$${precio.toFixed(2)}`;
                  
                  return (
                    <tr key={product.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        {product.nombre || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {product.descripcion || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                        {precioFormateado}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            product.stockActual <= product.stockMinimo
                              ? 'bg-red-100 text-red-800'
                              : product.stockActual <= product.stockMinimo * 1.5
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {product.stockActual} {product.tipoMedida}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {product.codigoBarras || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => handleDelete(product.id, product.nombre)}
                          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Información de resultados */}
      <div className="text-sm text-slate-600">
        Mostrando {filteredProducts.length} de {products.length} productos
      </div>

      {/* Modal de creación */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Crear Nuevo Producto"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 mb-1">
              Nombre *
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Descripción */}
          <div>
            <label htmlFor="descripcion" className="block text-sm font-medium text-slate-700 mb-1">
              Descripción
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Precio */}
          <div>
            <label htmlFor="precio" className="block text-sm font-medium text-slate-700 mb-1">
              Precio *
            </label>
            <input
              type="number"
              id="precio"
              name="precio"
              value={formData.precio}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Stock Actual */}
          <div>
            <label htmlFor="stockActual" className="block text-sm font-medium text-slate-700 mb-1">
              Stock Actual *
            </label>
            <input
              type="number"
              id="stockActual"
              name="stockActual"
              value={formData.stockActual}
              onChange={handleInputChange}
              min="0"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Stock Mínimo */}
          <div>
            <label htmlFor="stockMinimo" className="block text-sm font-medium text-slate-700 mb-1">
              Stock Mínimo *
            </label>
            <input
              type="number"
              id="stockMinimo"
              name="stockMinimo"
              value={formData.stockMinimo}
              onChange={handleInputChange}
              min="0"
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Código de Barras */}
          <div>
            <label htmlFor="codigoBarras" className="block text-sm font-medium text-slate-700 mb-1">
              Código de Barras *
            </label>
            <input
              type="text"
              id="codigoBarras"
              name="codigoBarras"
              value={formData.codigoBarras}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Tipo de Medida */}
          <div>
            <label htmlFor="tipoMedida" className="block text-sm font-medium text-slate-700 mb-1">
              Tipo de Medida *
            </label>
            <select
              id="tipoMedida"
              name="tipoMedida"
              value={formData.tipoMedida}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="UNIDAD">UNIDAD</option>
              <option value="KG">KG</option>
            </select>
          </div>

          {/* Categoría */}
          <div>
            <label htmlFor="categoryId" className="block text-sm font-medium text-slate-700 mb-1">
              Categoría *
            </label>
            <div className="flex gap-2">
              <select
                id="categoryId"
                name="categoryId"
                value={formData.categoryId}
                onChange={handleInputChange}
                required
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Selecciona una categoría</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.nombre}
                  </option>
                ))}
              </select>
              {categories.length === 0 && (
                <>
                  {showCategoryInput ? (
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        placeholder="Nueva categoría"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCreateCategory();
                          }
                          if (e.key === 'Escape') {
                            setShowCategoryInput(false);
                            setNewCategoryName('');
                          }
                        }}
                        autoFocus
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        type="button"
                        onClick={handleCreateCategory}
                        disabled={isCreatingCategory}
                        className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Crear nueva categoría"
                      >
                        {isCreatingCategory ? '...' : '✓'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowCategoryInput(false);
                          setNewCategoryName('');
                        }}
                        className="px-3 py-2 bg-slate-400 text-white rounded-lg hover:bg-slate-500 transition-colors"
                        title="Cancelar"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowCategoryInput(true)}
                      className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      title="Crear nueva categoría"
                    >
                      +
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Proveedor */}
          <div>
            <label htmlFor="providerId" className="block text-sm font-medium text-slate-700 mb-1">
              Proveedor
            </label>
            <div className="flex gap-2">
              <select
                id="providerId"
                name="providerId"
                value={formData.providerId}
                onChange={handleInputChange}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Sin proveedor</option>
                {providers.map((provider) => (
                  <option key={provider.id} value={provider.id}>
                    {provider.nombre}
                  </option>
                ))}
              </select>
              {providers.length === 0 && (
                <>
                  {showProviderInput ? (
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        placeholder="Nuevo proveedor"
                        value={newProviderName}
                        onChange={(e) => setNewProviderName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCreateProvider();
                          }
                          if (e.key === 'Escape') {
                            setShowProviderInput(false);
                            setNewProviderName('');
                          }
                        }}
                        autoFocus
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        type="button"
                        onClick={handleCreateProvider}
                        disabled={isCreatingProvider}
                        className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Crear nuevo proveedor"
                      >
                        {isCreatingProvider ? '...' : '✓'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowProviderInput(false);
                          setNewProviderName('');
                        }}
                        className="px-3 py-2 bg-slate-400 text-white rounded-lg hover:bg-slate-500 transition-colors"
                        title="Cancelar"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowProviderInput(true)}
                      className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      title="Crear nuevo proveedor"
                    >
                      +
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Botones */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={handleCloseModal}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              disabled={isSubmitting}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creando...' : 'Crear Producto'}
            </button>
          </div>
        </form>
      </Modal>
    </section>
  );
};


