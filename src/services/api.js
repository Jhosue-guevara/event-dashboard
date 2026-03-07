import axios from 'axios';

// ==========================================
// Configuración del Cliente HTTP (Axios)
// ==========================================

/**
 * URL base para las peticiones API.
 * Apunta a MockAPI para simular una base de datos real.
 * Reemplazar con URL de producción en caso de despliegue real.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Instancia pre-configurada de Axios.
 * Se pueden añadir encabezados globales (como tokens de autenticación) aquí si se requiere a futuro.
 */
export const api = axios.create({
  baseURL: API_BASE_URL,
});

/**
 * Servicio para interactuar con la API de eventos.
 * Proporciona métodos para realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar)
 * sobre los recursos de eventos.
 */
export const eventService = {
  /**
   * Obtiene todos los eventos disponibles.
   * @returns {Promise<import('axios').AxiosResponse>} Una promesa que resuelve con la lista de eventos.
   */
  getAll: () => api.get('/events'),

  /**
   * Obtiene un evento específico por su ID.
   * @param {string} id - El ID único del evento a recuperar.
   * @returns {Promise<import('axios').AxiosResponse>} Una promesa que resuelve con los datos del evento.
   */
  getById: (id) => api.get(`/events/${id}`),

  /**
   * Crea un nuevo evento.
   * @param {object} data - Los datos del evento a crear.
   * @returns {Promise<import('axios').AxiosResponse>} Una promesa que resuelve con los datos del evento creado.
   */
  create: (data) => api.post('/events', data),

  /**
   * Actualiza un evento existente por su ID.
   * @param {string} id - El ID del evento a actualizar.
   * @param {object} data - Los nuevos datos para el evento.
   * @returns {Promise<import('axios').AxiosResponse>} Una promesa que resuelve con los datos del evento actualizado.
   */
  update: (id, data) => api.put(`/events/${id}`, data),

  /**
   * Elimina un evento por su ID.
   * @param {string} id - El ID del evento a eliminar.
   * @returns {Promise<import('axios').AxiosResponse>} Una promesa que resuelve tras la eliminación del evento.
   */
  delete: (id) => api.delete(`/events/${id}`)
};

export default api;
