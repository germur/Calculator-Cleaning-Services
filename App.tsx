import React from 'react';
import BookingWizard from './components/BookingWizard';
import { MapPin, Phone } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-teal-200 shadow-lg">
              CP
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight leading-none">Florida CleanPro</h1>
              <p className="text-xs text-gray-500 font-medium">Servicios Premium de Limpieza</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600 font-medium">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-teal-500" />
              <span>Miami • Orlando • Tampa</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4 text-teal-500" />
              <span>(305) 555-0123</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative bg-teal-900 text-white py-16 px-4 mb-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://picsum.photos/1200/400')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Tu Hogar Brillante, Sin Esfuerzo.</h2>
          <p className="text-teal-100 text-lg md:text-xl max-w-2xl mx-auto">
            Reserva servicios de limpieza profesionales en menos de 60 segundos. 
            Calidad garantizada para tu hogar o negocio en Florida.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <BookingWizard />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Florida CleanPro Services. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;