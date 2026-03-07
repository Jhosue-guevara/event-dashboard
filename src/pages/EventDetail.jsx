import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventService } from '../services/api';
import Skeleton from '../components/ui/Skeleton';

/**
 * Página de Detalle de Evento Individual (Container View).
 * 
 * Extrae el parámetro de la URL (ID) usando `useParams()` y solicita a la API
 * la información extendida de un evento en particular (`getById`).
 * Maneja internamente los estados de carga con visuales (Skeleton).
 * 
 * @returns {JSX.Element|null} Vista completa del evento o nulo si no se encuentra.
 */
const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await eventService.getById(id);
        const eventData = response.data;
        setEvent({
          ...eventData,
          name: eventData.name || eventData.title || 'Evento sin nombre',
          description: eventData.description || eventData.body || 'Sin descripción',
          date: eventData.date ? new Date(eventData.date).toLocaleDateString() : 'Pendiente',
          location: eventData.location || 'Consultar ubicación',
          image: eventData.image || '',
          category: eventData.category || 'General',
          attendees: eventData.attendees || 0,
          host: eventData.host || 'Organizador externo',
        });
      } catch {
        setError('No se pudo encontrar el evento especificado.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchEvent();
  }, [id]);

  if (loading) return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
      <Skeleton variant="text" width={150} height={20} />
      
      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-2xl">
        <Skeleton variant="rectangular" className="h-64 w-full" animation="wave" />
        <div className="p-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton variant="rounded" className="h-24 w-full" />
            <Skeleton variant="rounded" className="h-24 w-full" />
            <Skeleton variant="rounded" className="h-24 w-full" />
          </div>

          <div className="space-y-4">
            <Skeleton variant="text" height={24} className="w-1/4" />
            <Skeleton variant="text" height={16} className="w-full" />
            <Skeleton variant="text" height={16} className="w-full" />
            <Skeleton variant="text" height={16} className="w-5/6" />
            <Skeleton variant="text" height={16} className="w-4/5" />
          </div>

          <div className="pt-8 border-t border-slate-100 flex justify-between items-center">
            <Skeleton variant="text" width={150} height={20} />
            <Skeleton variant="rounded" width={160} height={48} className="rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
  if (error) return <div className="py-20 text-center text-red-500 font-bold">{error}</div>;
  if (!event) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Volver al listado
      </Link>

      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-2xl">
        <div className="h-64 relative flex flex-col justify-end text-white overflow-hidden bg-slate-800">
            {event.image && (
              <img 
                src={event.image}
                className="absolute inset-0 w-full h-full object-cover"
                alt={event.name}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            
            <div className="relative p-10">
            <div className="absolute top-6 right-6 px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl text-sm font-medium border border-white/30">
                {event.id} #ID
            </div>
            <h1 className="text-4xl font-black leading-tight mb-2 tracking-tight">
              {event.name}
            </h1>
            <p className="opacity-80 text-lg flex items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
               </svg>
               {event.location}
            </p>
        </div>
      </div>

      <div className="p-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col gap-1 items-center justify-center">
                 <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Fecha</span>
                 <p className="font-bold text-slate-900">{event.date}</p>
             </div>
             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col gap-1 items-center justify-center">
                 <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Asistentes</span>
                 <p className="font-bold text-slate-900">{event.attendees}</p>
             </div>
             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col gap-1 items-center justify-center">
                 <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Organiza</span>
                 <p className="font-bold text-slate-900">{event.host}</p>
             </div>
          </div>

          <article>
            <h2 className="text-xl font-bold mb-4 text-slate-900 flex items-center gap-2">
               <span className="w-1.5 h-6 bg-brand-600 rounded-full block"></span>
               Sobre el evento
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg italic bg-slate-50/50 p-6 rounded-2xl">
              "{event.body || event.description}"
            </p>
          </article>

          <footer className="pt-8 border-t border-slate-100 flex justify-end">
             <Link 
              to={`/edit/${event.id}`}
              className="py-3 px-8 bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-200 hover:bg-brand-700 transition-all hover:scale-105 active:scale-95"
             >
               Editar Evento
             </Link>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
