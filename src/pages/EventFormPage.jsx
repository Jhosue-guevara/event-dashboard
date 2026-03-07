import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventService } from '../services/api';
import EventForm from '../components/events/EventForm';
import { sileo } from 'sileo';
import Skeleton from '../components/ui/Skeleton';

/**
 * Página Contenedor para la Creación y Edición de Eventos.
 * 
 * Opera en dos modos dependientes de la presencia del parámetro `id` en la URL:
 * - Modo Edición (id presente): Llama a la API para precargar los datos originales del evento.
 * - Modo Creación (id ausente): Provee un formulario limpio inicializado en valores vacíos.
 * 
 * Maneja internamente los estados de carga asíncrona (Skeleton) e inyecta la 
 * validación final (vía handleSubmit) hacia el componente presentacional puro de Formulario.
 * 
 * @returns {JSX.Element} Vista que renderiza el esqueleto de carga o el Componente del Formulario.
 */
const EventFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      setLoading(true);
      eventService.getById(id)
        .then(res => {
          const data = res.data;
          setInitialData({
            ...data,
            name: data.name || data.title || '',
            description: data.description || '',
            date: data.date ? new Date(data.date).toISOString().split('T')[0] : '',
            location: data.location || '',
            image: data.image || '',
            category: data.category || '',
          });
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (id) {
        await eventService.update(id, formData);
        sileo.success({ title: "Renovado", description: "Evento actualizado correctamente." });
      } else {
        await eventService.create(formData);
        sileo.success({ title: "¡Felicidades!", description: "El evento se ha publicado con éxito." });
      }
      navigate('/');
    } catch (err) {
      sileo.error({ title: "Ocurrió un error", description: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50/50 py-10 flex items-center justify-center">
      <div className="bg-white p-6 sm:p-8 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 w-full max-w-[500px]">
        <div className="flex gap-4 items-center mb-8">
          <Skeleton variant="rounded" width={40} height={40} className="rounded-xl" />
          <div className="space-y-2">
            <Skeleton variant="text" width={150} height={20} />
            <Skeleton variant="text" width={250} height={14} />
          </div>
        </div>

        <div className="flex gap-2 mb-8">
          <Skeleton variant="rounded" height={32} className="flex-1 rounded-md" />
          <Skeleton variant="rounded" height={32} className="flex-1 rounded-md" />
          <Skeleton variant="rounded" height={32} className="flex-1 rounded-md" />
        </div>

        <div className="space-y-6">
          <Skeleton variant="rounded" className="w-full h-32 rounded-xl" />
          <Skeleton variant="rounded" className="w-full h-12 rounded-xl" />
          <div className="flex gap-4">
            <Skeleton variant="rounded" className="flex-1 h-12 rounded-xl" />
            <Skeleton variant="rounded" className="flex-1 h-12 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="animate-in slide-in-from-right-10 duration-500">
      <EventForm 
        onSubmit={handleSubmit} 
        initialData={initialData} 
        isSubmitting={isSubmitting} 
      />
    </div>
  );
};

export default EventFormPage;
