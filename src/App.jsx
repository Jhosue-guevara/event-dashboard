import AppRouter from './router/AppRouter';
import { Toaster } from 'sileo';
import { LanguageProvider } from './context/LanguageContext';

/**
 * Componente Raíz de la Aplicación.
 * 
 * Configura los wrappers y proveedores (Providers) de estado global:
 * 1. `LanguageProvider`: Administra el estado bilingüe de la App (ES/EN).
 * 2. `Toaster`: Configurado (top-center) para interceptar y mostrar notificaciones visuales tipo iOS (Sileo).
 * 3. `AppRouter`: Maneja el ciclo de vida del enrutamiento virtual de React.
 * 
 * @returns {JSX.Element} El árbol principal de React.
 */
function App() {
  return (
    <LanguageProvider>
      <Toaster position="top-center" />
      <AppRouter />
    </LanguageProvider>
  );
}

export default App
