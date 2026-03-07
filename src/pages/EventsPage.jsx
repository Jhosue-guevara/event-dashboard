import { useState } from 'react';
import useEvents from '../hooks/useEvents';
import EventList from '../components/events/EventList';
import ConfirmModal from '../components/ui/ConfirmModal';
import { sileo } from 'sileo';

const EventsPage = () => {
  const { events, loading, error, removeEvent } = useEvents();
  const [modalOpen, setModalOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 max-w-md mx-auto">
          <h3 className="text-lg font-bold">¡Oh no! Algo salió mal</h3>
          <p className="mt-2 text-sm opacity-90">{error}</p>
        </div>
      </div>
    );
  }

  const handleDeleteClick = (id) => {
    setEventToDelete(id);
    setModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (eventToDelete) {
      await removeEvent(eventToDelete);
      sileo.info({ title: "Eliminado", description: "El evento ha sido borrado de tu dashboard." });
      setModalOpen(false);
      setEventToDelete(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <EventList 
        events={events} 
        loading={loading} 
        onDelete={handleDeleteClick} 
      />

      <ConfirmModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="¿Eliminar evento?"
        message="¿Estás seguro de que quieres eliminar este evento? Esta acción no se puede deshacer y borrará todos los datos asociados."
      />
    </div>
  );
};

export default EventsPage;
