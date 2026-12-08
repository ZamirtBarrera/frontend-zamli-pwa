import { api } from '../lib/api';

// Interfaz Product con campos en español según el mapeo de PROJECT_CONTEXT.md
export interface Product {
  id: string;
  nombre: string;
  descripcion?: string | null;
  precio: number | string; // Backend puede serializar Decimal como string
  stockActual: number;
  stockMinimo: number;
  codigoBarras: string;
  tipoMedida: TipoMedida;
  categoryId: string;
  providerId?: string | null;
  category?: Category;
  provider?: Provider | null;
  createdAt: string;
  updatedAt: string;
}

// Tipo de medida según el enum de Prisma
export type TipoMedida = 'UNIDAD' | 'KG';

// Interfaz Category (relación opcional en las respuestas del backend)
export interface Category {
  id: string;
  nombre: string;
  createdAt: string;
  updatedAt: string;
}

// Interfaz Provider (relación opcional en las respuestas del backend)
export interface Provider {
  id: string;
  nombre: string;
  contacto?: string | null;
  telefono?: string | null;
  email?: string | null;
  createdAt: string;
  updatedAt: string;
}

// Respuesta paginada del backend para GET /api/products
interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Respuesta estándar del backend (wrapper)
interface BackendResponse<T> {
  status: 'success' | 'error';
  data: T;
}

/**
 * Obtiene la lista de productos desde el backend.
 * Maneja el "doble wrapper" del backend: { status, data: { data: Product[], total, ... } }
 * 
 * @returns Array de productos. Retorna [] si la respuesta no tiene el formato esperado.
 */
export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get<BackendResponse<PaginatedResponse<Product>>>('/products');
    
    // Validar que la respuesta tenga el formato esperado
    if (
      response.data?.status === 'success' &&
      response.data?.data &&
      Array.isArray(response.data.data.data)
    ) {
      // Retornar únicamente el array de productos (response.data.data.data)
      return response.data.data.data;
    }
    
    // Si no tiene el formato esperado, retornar array vacío
    console.warn('La respuesta del backend no tiene el formato esperado:', response.data);
    return [];
  } catch (error) {
    console.error('Error al obtener productos:', error);
    // Retornar array vacío en caso de error para evitar errores de ejecución
    return [];
  }
};

/**
 * DTO para crear un producto (campos en español según PROJECT_CONTEXT.md)
 */
export interface CreateProductDto {
  nombre: string;
  descripcion?: string;
  precio: number;
  stockActual: number;
  stockMinimo: number;
  codigoBarras: string;
  tipoMedida: TipoMedida;
  categoryId: string;
  providerId?: string;
}

/**
 * Crea un nuevo producto en el backend.
 * Maneja el wrapper del backend: { status: 'success', data: Product }
 * 
 * @param product Datos del producto a crear
 * @returns El producto creado
 * @throws Error si la creación falla
 */
export const createProduct = async (product: CreateProductDto): Promise<Product> => {
  try {
    const response = await api.post<BackendResponse<Product>>('/products', product);
    
    // Validar que la respuesta tenga el formato esperado
    if (response.data?.status === 'success' && response.data?.data) {
      return response.data.data;
    }
    
    throw new Error('La respuesta del backend no tiene el formato esperado');
  } catch (error) {
    console.error('Error al crear producto:', error);
    throw error;
  }
};

/**
 * Elimina un producto del backend.
 * Maneja el wrapper del backend: { status: 'success', data: ... }
 * 
 * @param id ID del producto a eliminar
 * @throws Error si la eliminación falla
 */
export const deleteProduct = async (id: string): Promise<void> => {
  try {
    const response = await api.delete<BackendResponse<unknown>>(`/products/${id}`);
    
    // Validar que la respuesta tenga el formato esperado
    if (response.data?.status !== 'success') {
      throw new Error('La respuesta del backend no tiene el formato esperado');
    }
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    throw error;
  }
};

/**
 * Obtiene la lista de categorías desde el backend.
 * Maneja el wrapper del backend: { status: 'success', data: Category[] }
 * 
 * @returns Array de categorías. Retorna [] si hay error.
 */
export const getCategories = async (): Promise<Category[]> => {
  try {
    const response = await api.get<BackendResponse<Category[]>>('/products/categories');
    
    if (response.data?.status === 'success' && Array.isArray(response.data.data)) {
      return response.data.data;
    }
    
    console.warn('La respuesta del backend no tiene el formato esperado:', response.data);
    return [];
  } catch (error) {
    console.error('Error al obtener categorías:', error);
    return [];
  }
};

/**
 * Obtiene la lista de proveedores desde el backend.
 * Maneja el wrapper del backend: { status: 'success', data: Provider[] }
 * 
 * @returns Array de proveedores. Retorna [] si hay error.
 */
export const getProviders = async (): Promise<Provider[]> => {
  try {
    const response = await api.get<BackendResponse<Provider[]>>('/products/providers');
    
    if (response.data?.status === 'success' && Array.isArray(response.data.data)) {
      return response.data.data;
    }
    
    console.warn('La respuesta del backend no tiene el formato esperado:', response.data);
    return [];
  } catch (error) {
    console.error('Error al obtener proveedores:', error);
    return [];
  }
};

/**
 * Crea una nueva categoría en el backend.
 * Maneja el wrapper del backend: { status: 'success', data: Category }
 * 
 * @param nombre Nombre de la categoría a crear
 * @returns La categoría creada
 * @throws Error si la creación falla
 */
export const createCategory = async (nombre: string): Promise<Category> => {
  try {
    const response = await api.post<BackendResponse<Category>>('/products/categories', {
      nombre,
    });
    
    // Validar que la respuesta tenga el formato esperado
    if (response.data?.status === 'success' && response.data?.data) {
      return response.data.data;
    }
    
    throw new Error('La respuesta del backend no tiene el formato esperado');
  } catch (error) {
    console.error('Error al crear categoría:', error);
    throw error;
  }
};

/**
 * Crea un nuevo proveedor en el backend.
 * Maneja el wrapper del backend: { status: 'success', data: Provider }
 * 
 * @param nombre Nombre del proveedor a crear
 * @returns El proveedor creado
 * @throws Error si la creación falla
 */
export const createProvider = async (nombre: string): Promise<Provider> => {
  try {
    const response = await api.post<BackendResponse<Provider>>('/products/providers', {
      nombre,
    });
    
    // Validar que la respuesta tenga el formato esperado
    if (response.data?.status === 'success' && response.data?.data) {
      return response.data.data;
    }
    
    throw new Error('La respuesta del backend no tiene el formato esperado');
  } catch (error) {
    console.error('Error al crear proveedor:', error);
    throw error;
  }
};