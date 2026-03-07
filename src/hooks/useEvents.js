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
   * MEMOIZACIÓN DE FUNCIÓN ASÍNCRONA
   * Usamos useCallback para que la función fetchEvents no se vuelva a instanciar 
   * en memoria cada vez que useEvents re-renderiza.
   * Esto previene loops infinitos si la pasamos como dependencia a un useEffect.
   */
  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await eventService.getAll();
      const formattedEvents = response.data.map(event => ({
        id: event.id,
        name: event.name || event.title || 'Evento sin nombre',
        description: event.description || event.body || 'Sin descripción',
        date: event.date ? new Date(event.date).toLocaleDateString() : new Date().toLocaleDateString(),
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
   * ACTUALIZACIÓN OPTIMISTA (Optimistic UI Update) - Variante
   * Borramos primero el evento visualmente del State de React para que el usuario sienta gratificación instantánea,
   * mientras por debajo manda la petición Delete real a la API.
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
