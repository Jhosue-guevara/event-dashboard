import { createContext, useContext, useState } from 'react';

const translations = {
  es: {
    nav_dashboard: "Dashboard de Eventos",
    nav_events: "Eventos",
    nav_create: "Crear Evento",
    list_title: "Listado de Eventos",
    list_search: "Buscar eventos...",
    list_empty: "No se encontraron eventos.",
    list_showing: "Mostrando",
    list_to: "a",
    list_of: "de",
    list_events: "eventos",
    list_prev: "Anterior",
    list_next: "Siguiente",
    list_all: "Todas",
    card_unnamed: "Evento sin nombre",
    card_local: "Local host",
    card_enrolled: "inscritos",
    card_view: "Ver Evento",
    form_create_title: "Crear Nuevo Evento",
    form_edit_title: "Editar Evento",
    form_desc: "Completa los detalles de tu evento. Se publicará instantáneamente en el dashboard.",
    form_tab_details: "Detalles",
    form_tab_media: "Multimedia",
    form_tab_settings: "Configuración",
    form_upload_title: "Subir imagen del evento",
    form_upload_desc: "Soporte para archivos JPG, PNG hasta 10MB",
    form_upload_btn: "Buscar Achivos",
    form_name: "Nombre del Evento",
    form_name_ph: "Ej: Developer Conference 2026",
    form_category: "Categoría",
    form_category_ph: "ej: Tecnología",
    form_date: "Fecha del Evento",
    form_location: "Ubicación",
    form_location_ph: "Ciudad de México, Centro de Convenciones",
    form_description: "Descripción detallada",
    form_description_ph: "Habla sobre los objetivos del evento, ponentes...",
    form_back: "Volver",
    form_save: "Guardar",
    form_saving: "Guardando...",
  },
  en: {
    nav_dashboard: "Events Dashboard",
    nav_events: "Events",
    nav_create: "Create Event",
    list_title: "Event List",
    list_search: "Search events...",
    list_empty: "No events found.",
    list_showing: "Showing",
    list_to: "to",
    list_of: "of",
    list_events: "events",
    list_prev: "Previous",
    list_next: "Next",
    list_all: "All",
    card_unnamed: "Unnamed event",
    card_local: "Local host",
    card_enrolled: "enrolled",
    card_view: "View Event",
    form_create_title: "Create New Event",
    form_edit_title: "Edit Event",
    form_desc: "Fill in your event details. It will be published instantly on the dashboard.",
    form_tab_details: "Details",
    form_tab_media: "Media",
    form_tab_settings: "Settings",
    form_upload_title: "Upload Event Image",
    form_upload_desc: "Support for JPG, PNG files up to 10MB",
    form_upload_btn: "Browse Files",
    form_name: "Event Name",
    form_name_ph: "Ex: Developer Conference 2026",
    form_category: "Category",
    form_category_ph: "ex: Technology",
    form_date: "Event Date",
    form_location: "Location",
    form_location_ph: "New York City, Convention Center",
    form_description: "Detailed description",
    form_description_ph: "Talk about event goals, speakers...",
    form_back: "Back",
    form_save: "Save",
    form_saving: "Saving...",
  }
};

/**
 * Contexto global para la Internacionalización (i18n) de la aplicación.
 * Permite cambiar el idioma y provee una función `t` para buscar traducciones.
 */
const LanguageContext = createContext();

/**
 * Proveedor del Contexto de Idioma.
 * Envuelve la aplicación para inyectar el estado bilingüe.
 * 
 * @param {Object} props - Propiedades del componente React.
 * @param {React.ReactNode} props.children - Componentes hijos a renderizar.
 */
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('es'); // Default is Spanish

  /**
   * Cambia el idioma actual entre Español (es) e Inglés (en).
   */
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  /**
   * Función traductora principal.
   * Busca en el diccionario de traducciones la llave indicada.
   * Si no encuentra una traducción, devuelve la misma llave.
   * 
   * @param {string} key - La clave de traducción (ej: 'nav_dashboard').
   * @returns {string} El texto traducido al idioma actual.
   */
  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

/**
 * Hook personalizado para acceder de forma sencilla al Contexto de Idioma.
 * Debe utilizarse dentro de un <LanguageProvider>.
 * 
 * @returns {{
 *  language: string,
 *  toggleLanguage: function(): void,
 *  t: function(string): string
 * }} Funciones y estado de internacionalización.
 */
export const useLanguage = () => useContext(LanguageContext);
