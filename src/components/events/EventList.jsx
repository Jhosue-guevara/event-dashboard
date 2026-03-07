import { useState, useMemo } from 'react';
import EventCard from './EventCard';
import SkeletonCard from './SkeletonCard';
import { useLanguage } from '../../context/LanguageContext';

const ITEMS_PER_PAGE = 6;

/**
 * Componente Presentacional "Inteligente" para renderizar la lista de eventos.
 * 
 * Se encarga de la lógica pesada de la vista de cara al usuario final:
 * 1. Muestra Loading Skeletons si la data aún no cruza el puente.
 * 2. Paginación Local: Matemática para separar la data en páginas de N tamaños.
 * 3. Filtrado reactivo (Search Input y Categorías) utilizando `useMemo` para evitar 
 * cálculos pesados en cada Render.
 * 
 * @param {Object} props
 * @param {Array} props.events - Array de Objetos de Evento a renderizar.
 * @param {boolean} props.loading - Define si se debe mostrar el estado cargando.
 * @param {Function} props.onDelete - Callback hacia el padre (EventsPage) para detonar confirmación.
 * @returns {JSX.Element} Cuadrícula interactiva y paginada de EventCards.
 */
const EventList = ({ events, loading, onDelete }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(t('list_all'));
  const [currentPage, setCurrentPage] = useState(1);

  /**
   * MEMOIZACIÓN DE CATEGORÍAS
   * useMemo cachea el resultado. Solo recalcula si el array de 'events' o la función 't' cambian.
   * Complejidad: O(n) donde n es el número de eventos.
   */
  const categories = useMemo(() => {
    // 1. Extraemos solo los strings de categorías de cada evento.
    // 2. Set() es una estructura de datos nativa en JS que NO permite valores duplicados.
    const uniqueCategories = new Set(events.map(e => e.category || 'General'));
    // 3. Convertimos el Set de vuelta a un Array y le pegamos "Todas" (o su traducción) al inicio.
    return [t('list_all'), ...Array.from(uniqueCategories)];
  }, [events, t]);

  /**
   * MOTOR DE BÚSQUEDA Y FILTRADO
   * También cacheado por useMemo. Se dispara solo si events, searchTerm o selectedCategory cambian.
   * Evita procesar toda la lista de eventos en cada re-render del componente (ej: al abrir un tooltip).
   */
  const filteredEvents = useMemo(() => {
    // filter() iterará cada evento. Si la condición matemática retorna 'true', el evento sobrevive.
    return events.filter(event => {
      // Normalizamos todo a minúsculas (.toLowerCase) para evitar que búsquedas de "Java" no empaten con "JAVA".
      const name = event.name || '';
      const description = event.description || '';
      const category = event.category || 'General';
      const search = searchTerm.toLowerCase();

      // La búsqueda de texto es tolerante: busca tanto en el Título como en la Descripción.
      const matchesSearch = name.toLowerCase().includes(search) ||
        description.toLowerCase().includes(search);
      // Evaluamos la selección del chip superior. Si dice "Todas", pasa automático. Si no, debe ser exacto.
      const matchesCategory = selectedCategory === t('list_all') || category === selectedCategory;

      // El evento debe cumplir obligatoriamente AMBAS pruebas para renderizarse.
      return matchesSearch && matchesCategory;
    });
  }, [events, searchTerm, selectedCategory, t]);

  // ==========================================
  // Matemática de Paginación Local (Client-Side)
  // ==========================================

  // Math.ceil() redondea hacia arriba. Si tenemos 7 eventos y el límite es 6, 7/6 = 1.1 -> Redondea a 2 páginas.
  // El fallback "|| 1" existe por si el archivo está vacío (0/6 = 0).
  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE) || 1;

  // (Página Actual - 1) * Límite. En página 2: (2-1)*6 = Índice 6 (el 7mo elemento del array).
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  // .slice(start, end) corta el array sin modificar el original, entregando solo los 6 nodos correspondientes.
  const paginatedEvents = filteredEvents.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // If search changes, reset to page 1
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  if (loading && events.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-slate-200">
          <h2 className="text-xl font-bold">{t('list_title')}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {Array.from({ length: 9 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 bg-white p-4 rounded-xl border border-slate-200 overflow-hidden w-full relative">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center w-full">
          <h2 className="text-xl font-bold">{t('list_title')}</h2>
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder={t('list_search')}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium text-slate-800"
              value={searchTerm}
              onChange={(e) => {
                // Validación básica: máximo 50 caracteres y sin etiquetas HTML raras
                const val = e.target.value.slice(0, 50).replace(/[<>]/g, '');
                setSearchTerm(val);
                setCurrentPage(1);
              }}
              maxLength={50}
            />
            <span className="absolute left-3 top-2.5 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
          </div>
        </div>

        {/* Categories Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 w-full mt-2 scrollbar-hide">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-5 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-all ${selectedCategory === category
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedEvents.map(event => (
          <EventCard key={event.id} event={event} onDelete={onDelete} />
        ))}
        {paginatedEvents.length === 0 && !loading && (
          <div className="col-span-full py-20 text-center bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <p className="text-slate-500">{t('list_empty')}</p>
          </div>
        )}
      </div>

      {/* Pagination UI */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200 pt-6 mt-6 gap-6">
          <p className="text-sm text-slate-500 font-medium text-center sm:text-left">
            {t('list_showing')} <span className="text-slate-900 font-bold">{startIndex + 1}</span> {t('list_to')} <span className="text-slate-900 font-bold">{Math.min(startIndex + ITEMS_PER_PAGE, filteredEvents.length)}</span> {t('list_of')} <span className="text-slate-900 font-bold">{filteredEvents.length}</span> {t('list_events')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 border rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${currentPage === 1 ? 'border-slate-100 text-slate-300 bg-slate-50 cursor-not-allowed' : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50 shadow-sm active:scale-95'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              {t('list_prev')}
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx + 1)}
                  className={`min-w-[40px] h-10 px-2 rounded-xl flex items-center justify-center font-bold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-1 ${currentPage === idx + 1 ? 'bg-brand-600 text-white shadow-md' : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 border rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${currentPage === totalPages ? 'border-slate-100 text-slate-300 bg-slate-50 cursor-not-allowed' : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50 shadow-sm active:scale-95'}`}
            >
              {t('list_next')}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventList;
