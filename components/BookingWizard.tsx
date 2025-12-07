import React, { useState } from 'react';
import { BookingData, ServiceCategory, ServiceType, FLORIDA_CITIES, QuoteEstimate } from '../types';
import Calendar from './Calendar';
import { getSmartQuote } from '../services/geminiService';
import { 
  Home, Building2, MapPin, Sparkles, CheckCircle, 
  ArrowRight, ArrowLeft, Loader2, Info, DollarSign, Clock 
} from 'lucide-react';

const BookingWizard: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [aiQuote, setAiQuote] = useState<QuoteEstimate | null>(null);
  const [customRequest, setCustomRequest] = useState("");
  
  const [booking, setBooking] = useState<BookingData>({
    category: ServiceCategory.RESIDENTIAL,
    serviceType: ServiceType.STANDARD,
    bedrooms: 2,
    bathrooms: 2,
    squareFootage: 1000,
    date: null,
    timeSlot: null,
    userDetails: {
      firstName: '', lastName: '', email: '', phone: '',
      address: '', city: 'Miami', zip: '', notes: ''
    }
  });

  const handleSmartQuote = async () => {
    if (!customRequest.trim()) return;
    setLoadingQuote(true);
    try {
      const quote = await getSmartQuote(customRequest, booking.category);
      setAiQuote(quote);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingQuote(false);
    }
  };

  const updateBooking = (field: keyof BookingData, value: any) => {
    setBooking(prev => ({ ...prev, [field]: value }));
  };

  const updateUserDetails = (field: keyof BookingData['userDetails'], value: string) => {
    setBooking(prev => ({
      ...prev,
      userDetails: { ...prev.userDetails, [field]: value }
    }));
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  // --- Step Components ---

  const Step1Service = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-center gap-4">
        <button
          onClick={() => updateBooking('category', ServiceCategory.RESIDENTIAL)}
          className={`flex-1 p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
            booking.category === ServiceCategory.RESIDENTIAL
              ? 'border-teal-500 bg-teal-50 text-teal-800'
              : 'border-gray-200 hover:border-teal-200 hover:bg-gray-50 text-gray-600'
          }`}
        >
          <Home className={`w-8 h-8 ${booking.category === ServiceCategory.RESIDENTIAL ? 'fill-teal-500/20' : ''}`} />
          <span className="font-semibold text-lg">Residencial</span>
        </button>
        <button
          onClick={() => updateBooking('category', ServiceCategory.COMMERCIAL)}
          className={`flex-1 p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
            booking.category === ServiceCategory.COMMERCIAL
              ? 'border-teal-500 bg-teal-50 text-teal-800'
              : 'border-gray-200 hover:border-teal-200 hover:bg-gray-50 text-gray-600'
          }`}
        >
          <Building2 className={`w-8 h-8 ${booking.category === ServiceCategory.COMMERCIAL ? 'fill-teal-500/20' : ''}`} />
          <span className="font-semibold text-lg">Comercial</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Detalles del Servicio</h3>
        
        {booking.category === ServiceCategory.RESIDENTIAL ? (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Habitaciones</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(num => (
                  <button
                    key={num}
                    onClick={() => updateBooking('bedrooms', num)}
                    className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                      booking.bedrooms === num ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {num}{num === 5 ? '+' : ''}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Baños</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(num => (
                  <button
                    key={num}
                    onClick={() => updateBooking('bathrooms', num)}
                    className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                      booking.bathrooms === num ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {num}{num === 5 ? '+' : ''}
                  </button>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Limpieza</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Object.values(ServiceType).map((type) => (
                  <button
                    key={type}
                    onClick={() => updateBooking('serviceType', type)}
                    className={`px-4 py-3 rounded-lg text-left text-sm font-medium border transition-all ${
                      booking.serviceType === type 
                        ? 'border-teal-500 bg-teal-50 text-teal-800 ring-1 ring-teal-500' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                     {type === 'STANDARD' && '✨ Estándar'}
                     {type === 'DEEP' && '🧼 Profunda'}
                     {type === 'MOVE_IN_OUT' && '📦 Mudanza'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Area Estimada (Pies Cuadrados)</label>
            <input 
              type="range" 
              min="500" max="10000" step="100"
              value={booking.squareFootage}
              onChange={(e) => updateBooking('squareFootage', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
            <div className="text-right font-semibold text-teal-700 mt-2">{booking.squareFootage} sq ft</div>
          </div>
        )}
      </div>

      {/* AI Estimator Widget */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-indigo-500 mt-1 flex-shrink-0" />
          <div className="w-full">
            <h4 className="text-indigo-900 font-semibold mb-1">¿No estás seguro? Pregúntale a nuestra IA</h4>
            <p className="text-sm text-indigo-700 mb-3">Describe tu espacio y necesidades especiales para un estimado rápido.</p>
            
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Ej: Casa de 3 cuartos, tengo 2 perros, limpieza profunda..." 
                className="flex-1 px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 text-sm"
                value={customRequest}
                onChange={(e) => setCustomRequest(e.target.value)}
              />
              <button 
                onClick={handleSmartQuote}
                disabled={loadingQuote || !customRequest}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center gap-2"
              >
                {loadingQuote ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Analizar'}
              </button>
            </div>

            {aiQuote && (
              <div className="mt-4 bg-white p-4 rounded-lg border border-indigo-100 shadow-sm animate-in fade-in zoom-in-95">
                <div className="flex gap-6 mb-2">
                   <div className="flex items-center gap-2 text-green-600 font-bold">
                      <DollarSign className="w-4 h-4" />
                      ${aiQuote.estimatedPrice}
                   </div>
                   <div className="flex items-center gap-2 text-blue-600 font-bold">
                      <Clock className="w-4 h-4" />
                      {aiQuote.estimatedHours} horas aprox.
                   </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{aiQuote.recommendation}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const Step2Schedule = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      <Calendar 
        selectedDate={booking.date}
        selectedTime={booking.timeSlot}
        onDateSelect={(d) => updateBooking('date', d)}
        onTimeSelect={(t) => updateBooking('timeSlot', t)}
      />
      <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-100 flex gap-3 text-sm text-yellow-800">
        <Info className="w-5 h-5 flex-shrink-0" />
        <p>Los horarios están sujetos a confirmación final. Te contactaremos si hay algún conflicto con la disponibilidad.</p>
      </div>
    </div>
  );

  const Step3Details = () => (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-right-4 duration-500">
      <h3 className="text-xl font-semibold mb-6">Tus Datos de Contacto</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            value={booking.userDetails.firstName}
            onChange={(e) => updateUserDetails('firstName', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            value={booking.userDetails.lastName}
            onChange={(e) => updateUserDetails('lastName', e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input 
            type="email" 
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            value={booking.userDetails.email}
            onChange={(e) => updateUserDetails('email', e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
          <input 
            type="text" 
            placeholder="Calle y Número"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            value={booking.userDetails.address}
            onChange={(e) => updateUserDetails('address', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad (Florida)</label>
          <select 
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            value={booking.userDetails.city}
            onChange={(e) => updateUserDetails('city', e.target.value)}
          >
            {FLORIDA_CITIES.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Código Postal</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
            value={booking.userDetails.zip}
            onChange={(e) => updateUserDetails('zip', e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
           <label className="block text-sm font-medium text-gray-700 mb-1">Notas Adicionales</label>
           <textarea 
             rows={3}
             className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
             value={booking.userDetails.notes}
             onChange={(e) => updateUserDetails('notes', e.target.value)}
             placeholder="Código de puerta, instrucciones de estacionamiento, etc."
           />
        </div>
      </div>
    </div>
  );

  const Step4Summary = () => (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-right-4 duration-500 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Casi listo!</h2>
      <p className="text-gray-600 mb-8">Por favor revisa los detalles de tu reserva.</p>
      
      <div className="bg-gray-50 rounded-xl p-6 text-left max-w-md mx-auto space-y-4">
        <div className="flex justify-between border-b border-gray-200 pb-3">
          <span className="text-gray-500">Servicio</span>
          <span className="font-medium text-gray-900">{booking.category === 'RESIDENTIAL' ? 'Residencial' : 'Comercial'} - {booking.serviceType}</span>
        </div>
        {booking.category === 'RESIDENTIAL' && (
           <div className="flex justify-between border-b border-gray-200 pb-3">
            <span className="text-gray-500">Tamaño</span>
            <span className="font-medium text-gray-900">{booking.bedrooms} Hab • {booking.bathrooms} Baños</span>
          </div>
        )}
        <div className="flex justify-between border-b border-gray-200 pb-3">
          <span className="text-gray-500">Fecha</span>
          <span className="font-medium text-gray-900">{booking.date?.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 pb-3">
          <span className="text-gray-500">Hora</span>
          <span className="font-medium text-gray-900">{booking.timeSlot}</span>
        </div>
        <div className="flex justify-between pt-2">
          <span className="text-gray-500">Ubicación</span>
          <span className="font-medium text-gray-900 text-right">{booking.userDetails.address}, {booking.userDetails.city}</span>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-sm text-gray-500 mb-4">Al confirmar, recibirás un correo con el presupuesto final y link de pago.</p>
        <button 
          onClick={() => alert("¡Reserva enviada! (Simulación)")}
          className="w-full max-w-md bg-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-teal-700 shadow-lg hover:shadow-xl transition-all"
        >
          Confirmar Reserva
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2 px-2">
          <span className={`text-xs font-semibold uppercase tracking-wider ${step >= 1 ? 'text-teal-600' : 'text-gray-400'}`}>Servicio</span>
          <span className={`text-xs font-semibold uppercase tracking-wider ${step >= 2 ? 'text-teal-600' : 'text-gray-400'}`}>Fecha</span>
          <span className={`text-xs font-semibold uppercase tracking-wider ${step >= 3 ? 'text-teal-600' : 'text-gray-400'}`}>Detalles</span>
          <span className={`text-xs font-semibold uppercase tracking-wider ${step >= 4 ? 'text-teal-600' : 'text-gray-400'}`}>Confirmar</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-teal-500 transition-all duration-500 ease-in-out"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {step === 1 && <Step1Service />}
        {step === 2 && <Step2Schedule />}
        {step === 3 && <Step3Details />}
        {step === 4 && <Step4Summary />}
      </div>

      {/* Navigation */}
      {step < 4 && (
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-colors ${
              step === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> Atrás
          </button>
          
          <button
            onClick={nextStep}
            disabled={(step === 2 && (!booking.date || !booking.timeSlot))}
            className="flex items-center gap-2 px-8 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all"
          >
            Siguiente <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingWizard;