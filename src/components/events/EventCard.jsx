import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Tarjeta de Presentación Individual de Evento (Dumb/Presentational Component).
 * 
 * Se encarga estrictamente de renderizar de forma atractiva la información visual
 * de un solo evento. Si faltan datos como 'rating' o 'category', 
 * utiliza lógica determinista (hash de nombre) para proveer fallbacks consistentes 
 * pero estáticos (evitando así rerenders indeseados).
 * 
 * @param {Object} props
 * @param {Object} props.event - Objeto del evento con todas sus propiedades (id, name, location, etc.).
 * @param {Function} props.onDelete - Handler prop-drilleado para detonar la alerta de eliminación.
 * @returns {JSX.Element} Tarjeta visual con acciones e información condensada.
 */
const EventCard = ({ event, onDelete }) => {
  const { t } = useLanguage();
  // Deterministic fallback visual data without impure Math.random
  const hash = (event.name || "A").length;
  const rating = event.rating || (4.5 + (hash % 5) * 0.1).toFixed(1);
  const category = event.category || "General";

  return (
    <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-500 group flex flex-col h-full active:scale-[0.98]">
      {/* Image Section */}
      <div className="relative h-72 overflow-hidden bg-slate-100">
        {event.image && (
          <img 
            src={event.image} 
            alt={event.name || 'Event image'}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        )}
        
        {/* Badges Over Image */}
        <div className="absolute top-5 left-5 flex gap-2">
          <span className="bg-white/30 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-2 rounded-full border border-white/20">
            {category}
          </span>
          {rating > 4.8 && (
            <span className="bg-white text-slate-900 text-[12px] font-bold px-4 py-2 rounded-full shadow-sm">
              Top rated
            </span>
          )}
        </div>



        {/* Floating Actions on Hover (Always visible on mobile) */}
        <div className="absolute top-5 right-5 flex flex-col gap-2 opacity-100 translate-x-0 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 md:translate-x-4 md:group-hover:translate-x-0">
          <Link 
            to={`/edit/${event.id}`}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-600 hover:text-brand-600 shadow-xl border border-slate-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </Link>
          <button 
            onClick={() => onDelete(event.id)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-600 hover:text-red-600 shadow-xl border border-slate-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-[22px] font-bold text-slate-900 mb-1 leading-tight group-hover:text-brand-600 transition-colors line-clamp-1">
          {event.name || t('card_unnamed')}
        </h3>
        
        <div className="flex items-center gap-2 text-slate-400 text-sm mb-4 font-medium">
          {event.date && (
            <>
              <span>{new Date(event.date + 'T00:00:00').toLocaleDateString()}</span>
              <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
            </>
          )}
          <span>{event.location || t('card_local')}</span>
        </div>

        <p className="text-slate-500 text-[15px] leading-relaxed line-clamp-2 mb-8 flex-grow">
          {event.description}
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-auto">
          <div className="flex items-center gap-2 text-slate-500">
            <svg className="w-5 h-5 bg-brand-50 text-brand-600 rounded-full p-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="text-[18px] font-bold text-slate-900">
              {event.attendees || 0}
            </span>
            <span className="text-slate-400 font-medium text-sm">{t('card_enrolled')}</span>
          </div>

          <Link 
            to={`/event/${event.id}`}
            className="w-full sm:w-auto bg-black text-white px-6 py-3 rounded-full flex justify-center items-center gap-3 font-bold text-sm tracking-wide hover:bg-slate-800 transition-all shadow-lg active:scale-95 group/btn"
          >
            {t('card_view')}
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-black group-hover/btn:rotate-45 transition-transform duration-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
