import { useState, useEffect } from 'react';
import { eventSchema } from '../../schemas/eventSchema';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Formulario Central para creación y edición de Eventos.
 * 
 * Integra react-hook-form con el schema Zod para validación rigurosa en cliente
 * sin forzar re-rendereos a cada pulsación de tecla y proveyendo mensajes de error limpios.
 * 
 * @param {Object} props
 * @param {Function} props.onSubmit - Callback que se ejecuta únicamente si la validación Zod es exitosa.
 * @param {Object|null} props.initialData - Datos del evento si estamos en modo Edición (Precarga).
 * @param {boolean} props.isSubmitting - Bandera controlada por la página asíncrona padre para deshabilitar clicks dobles.
 * @returns {JSX.Element} UI del formulario estructurado.
 */
const EventForm = ({ onSubmit, initialData = null, isSubmitting = false }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(t('form_tab_details'));
  const [isUploading, setIsUploading] = useState(false);

  // ==========================================
  // INICIALIZACIÓN DE REACT HOOK FORM (RHF)
  // ==========================================
  const {
    register,     // Función mágica para conectar inputs al estado de RHF (ej: {...register('name')})
    handleSubmit, // Wrapper que intercepta el Submit, ejecuta la validación Zod, y si todo bien, llama a tu función
    setValue,     // Permite inyectar valores programáticamente (útil para la foto simulada sin un input[type="file" valid])
    watch,        // Observa cambios en tiempo real en un campo específico sin re-renderizar todo
    reset,        // Reinicia todo el formulario a sus valores por defecto (útil al cambiar de Crear a Editar de golpe)
    formState: { errors } // Objeto donde Zod inyecta sus quejas si algo no cumple el schema
  } = useForm({
    resolver: zodResolver(eventSchema), // Conexión puente entre la validación de Hook Form y nuestro EventSchema de Zod
    defaultValues: {
      name: '',
      description: '',
      date: '',
      location: '',
      image: '',
      category: '',
    }
  });

  const watchImage = watch('image');

  /**
   * PRECARGA DE DATOS PARA EDICIÓN
   * Este useEffect detecta si desde arriba (EventFormPage) nos mandaron 'initialData' 
   * (porque la web detectó una ID en la URL y consultó a la API).
   * Si llegan esos datos, usamos reset() de RHF para sobreescribir los defaultValues en blanco con los de la DB.
   */
  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || '',
        description: initialData.description || '',
        date: initialData.date || '',
        location: initialData.location || '',
        image: initialData.image || '',
        category: initialData.category || '',
      });
    }
  }, [initialData, reset]);

  const handleFakeUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setIsUploading(true);
    // Simulate server upload delay
    setTimeout(() => {
      setValue('image', `https://loremflickr.com/800/600/events?lock=${Date.now()}`, { shouldValidate: true });
      setIsUploading(false);
    }, 1500);
  };

  const onValidSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 flex items-center justify-center">
      <div className="bg-white p-6 sm:p-8 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 w-full max-w-[500px] animate-in slide-in-from-bottom-4 duration-500">
        
        {/* Header Options */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 bg-black rounded-xl text-white flex items-center justify-center">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
               </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                {initialData ? t('form_edit_title') : t('form_create_title')}
              </h2>
              <p className="text-[13px] text-slate-500 leading-snug mt-1">
                {t('form_desc')}
              </p>
            </div>
          </div>
          <button 
            type="button" 
            onClick={() => navigate('/')}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Tabs style mockup */}
        <div className="flex p-1 bg-slate-50 rounded-lg mb-6 gap-1">
          {[t('form_tab_details'), t('form_tab_media'), t('form_tab_settings')].map(tab => (
            <button 
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-1.5 text-[13px] font-medium rounded-md transition-all ${activeTab === tab ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onValidSubmit)} className="space-y-4">
          
          {/* Image Upload Area Mock */}
          <div className="border border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-center bg-slate-50/50 hover:bg-slate-50 transition-colors mb-6 group relative overflow-hidden">
             
             {watchImage ? (
               <div className="w-full flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200">
                 <div className="flex items-center gap-3">
                   <div className="w-12 h-12 rounded bg-slate-100 overflow-hidden border border-slate-100">
                     <img src={watchImage} alt="Preview" className="w-full h-full object-cover" />
                   </div>
                   <div className="text-left">
                     <p className="text-[13px] font-bold text-slate-800">imagen_evento.jpg</p>
                     <p className="text-[11px] text-slate-400 font-medium">Carga completa</p>
                   </div>
                 </div>
                 <button 
                  type="button"
                  onClick={() => setValue('image', '', { shouldValidate: true })}
                  className="text-slate-400 hover:text-red-500 bg-slate-50 p-2 rounded-lg"
                 >
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                 </button>
               </div>
             ) : (
               <>
                 <div className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center border border-slate-100 mb-3 group-hover:scale-105 transition-transform">
                   {isUploading ? (
                     <div className="w-5 h-5 border-2 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
                   ) : (
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-slate-600">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                     </svg>
                   )}
                 </div>
                 <p className="text-[14px] font-bold text-slate-800 mb-1">{t('form_upload_title')}</p>
                 <p className="text-[12px] text-slate-500 mb-4 px-4">{t('form_upload_desc')}</p>
                 
                 <label className="cursor-pointer bg-white border border-slate-200 text-slate-700 text-[12px] font-semibold px-4 py-1.5 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                   {t('form_upload_btn')}
                   <input type="file" className="hidden" accept="image/*" onChange={handleFakeUpload} disabled={isUploading} />
                 </label>
                 
                 {errors.image && <span className="text-[11px] text-red-500 mt-2 font-medium">{errors.image.message}</span>}
               </>
             )}
          </div>

          <div className="space-y-1">
            <label className="text-[13px] font-bold text-slate-800">{t('form_name')}</label>
            <input
              type="text"
              placeholder={t('form_name_ph')}
              {...register('name')}
              className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm font-medium text-slate-900 outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-all ${errors.name ? 'border-red-500' : 'border-slate-200'}`}
            />
            {errors.name && <p className="text-[11px] text-red-500 font-medium">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[13px] font-bold text-slate-800">{t('form_category')}</label>
              <input
                type="text"
                placeholder={t('form_category_ph')}
                {...register('category')}
                className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm font-medium text-slate-900 outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-all ${errors.category ? 'border-red-500' : 'border-slate-200'}`}
              />
              {errors.category && <p className="text-[11px] text-red-500 font-medium">{errors.category.message}</p>}
            </div>
            <div className="space-y-1 relative">
              <label className="text-[13px] font-bold text-slate-800">{t('form_date')}</label>
              <div className="relative">
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  {...register('date')}
                  className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm font-medium text-slate-900 outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-all custom-date-input ${errors.date ? 'border-red-500' : 'border-slate-200'}`}
                />
              </div>
              {errors.date && <p className="text-[11px] text-red-500 font-medium absolute -bottom-5 left-0">{errors.date.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1 col-span-2">
              <label className="text-[13px] font-bold text-slate-800">{t('form_location')}</label>
              <input
                type="text"
                placeholder={t('form_location_ph')}
                {...register('location')}
                className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm font-medium text-slate-900 outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-all ${errors.location ? 'border-red-500' : 'border-slate-200'}`}
              />
              {errors.location && <p className="text-[11px] text-red-500 font-medium">{errors.location.message}</p>}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[13px] font-bold text-slate-800">{t('form_description')}</label>
            <textarea
              rows="3"
              placeholder={t('form_description_ph')}
              {...register('description')}
              className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm font-medium text-slate-900 outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-all resize-none ${errors.description ? 'border-red-500' : 'border-slate-200'}`}
            ></textarea>
            {errors.description && <p className="text-[11px] text-red-500 font-medium">{errors.description.message}</p>}
          </div>

          <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
            <button
               type="button"
               onClick={() => navigate('/')}
               className="group flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors border border-slate-200 rounded-full hover:bg-slate-50"
            >
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="group-hover:-translate-x-1 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
               </svg>
               {t('form_back')}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-black text-white px-8 py-2.5 rounded-full text-[14px] font-bold hover:bg-slate-800 transition-all active:scale-[0.98] disabled:bg-slate-300 disabled:text-slate-500 shadow-md"
            >
              {isSubmitting ? t('form_saving') : t('form_save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventForm;
