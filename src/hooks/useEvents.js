import { useState, useCallback, useEffect } from 'react';
import { eventService } from '../services/api';

/**
 * Custom Hook Centralizado para la Lógica de Negocio de los Eventos.
 * Actúa como "Redux" o "Zustand" ligero. Extrae toda la complejidad asíncrona (carga, error, datos)
 * fuera de la vista principal (EventsPage.jsx), dejándola limpia.
 */
export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Obtiene todos los eventos desde la API y los normaliza al formato interno.
   * Usa `useCallback` para que la referencia de la función sea estable entre renders.
   */
  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await eventService.getAll();
      const formattedEvents = response.data.map(event => ({
        id: event.id,
        name: event.name || event.title || 'Evento sin nombre',
        description: event.description || event.body || 'Sin descripción',
        date: event.date || '',
        location: event.location || 'Local host',
        image: event.image || '',
        category: event.category || 'General',
        attendees: event.attendees || 0,
      }));
      setEvents(formattedEvents);
    } catch (err) {
      setError(err.message || 'Error al cargar los eventos');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Crea un nuevo evento en la API y lo añade al inicio del listado local.
   * @param {Object} data - Datos del evento a crear.
   * @returns {Promise<Object>} El evento creado devuelto por la API.
   */
  const addEvent = async (data) => {
    try {
      const response = await eventService.create(data);
      setEvents(prev => [response.data, ...prev]);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  /**
   * Elimina un evento por su ID aplicando Optimistic UI:
   * lo quita del estado local de inmediato y luego confirma la eliminación con la API.
   * @param {string} id - ID del evento a eliminar.
   */
  const removeEvent = async (id) => {
    try {
      await eventService.delete(id);
      setEvents(prev => prev.filter(event => event.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return { events, loading, error, fetchEvents, addEvent, removeEvent, setEvents };
};

export default useEvents;
