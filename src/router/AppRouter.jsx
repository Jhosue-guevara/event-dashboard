import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import EventsPage from '../pages/EventsPage';
import EventDetail from '../pages/EventDetail';
import EventFormPage from '../pages/EventFormPage';
import { useLanguage } from '../context/LanguageContext';

/**
 * Enrutador Principal de la Aplicación.
 * 
 * Implementa `react-router-dom` para manejar la navegación Single Page Application (SPA).
 * Este componente no solo define las rutas (<Routes>), sino que también actúa como Layout (Plantilla) Maestro,
 * inyectando en la parte superior el Navigation Bar (Navbar) que es persistente en todas las vistas.
 * 
 * @returns {JSX.Element} Router DOM Tree configurado con rutas y layouts.
 */
const AppRouter = () => {
  const { t, language, toggleLanguage } = useLanguage();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans w-full overflow-x-hidden">
        <nav className="bg-white border-b border-slate-100 sticky top-0 z-40 bg-white/80 backdrop-blur-md">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 w-full">
            <div className="flex justify-between items-center h-16 sm:h-20">
              
              {/* Logo / Brand */}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2-1m2 1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                  </svg>
                </div>
                <NavLink to="/" className="text-[16px] sm:text-[18px] font-black tracking-tight text-slate-900 hover:opacity-80 transition-opacity ml-2 shrink-0">
                  <span className="hidden sm:inline">{t('nav_dashboard').replace('Eventos', '').replace('Events', '').trim()} </span><span className="text-brand-600">{language === 'es' ? 'Eventos' : 'Events'}</span>
                </NavLink>
              </div>

              {/* Navigation Links */}
              <div className="hidden md:flex items-center gap-8 ml-10">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => 
                    `text-sm font-bold transition-all ${isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'}`
                  }
                >
                  {t('nav_dashboard').split(' ')[0]}
                </NavLink>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 ml-auto">
                <button 
                  onClick={toggleLanguage}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors border border-slate-200 uppercase"
                >
                  {language}
                </button>
                <NavLink 
                  to="/add"
                  className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                  <span className="hidden sm:inline">{t('nav_create')}</span>
                </NavLink>
              </div>

            </div>
          </div>
        </nav>

        <main className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <Routes>
            <Route path="/" element={<EventsPage />} />
            <Route path="/add" element={<EventFormPage />} />
            <Route path="/edit/:id" element={<EventFormPage />} />
            <Route path="/event/:id" element={<EventDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default AppRouter;
