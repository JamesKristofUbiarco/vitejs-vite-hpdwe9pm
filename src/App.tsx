import React, { useState, useEffect } from 'react';
import { 
  Map, 
  CreditCard, 
  User, 
  Bus, 
  Navigation, 
  Menu, 
  Search, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Wifi,
  Battery,
  Signal,
  Settings,
  History,
  HelpCircle,
  LogOut,
  ChevronRight,
  Bell,
  Shield,
  Star,
  Edit2,
  Leaf,
  Car
} from 'lucide-react';

// --- Datos Simulados ---

const INITIAL_BUSES = [
  { id: 1, route: 'Ruta 604', color: 'bg-red-500', x: 20, y: 30, direction: 'Norte', status: 'A tiempo', crowd: 'Bajo' },
  { id: 2, route: 'Ruta 25', color: 'bg-blue-500', x: 60, y: 55, direction: 'Centro', status: 'Retraso 2m', crowd: 'Alto' },
  { id: 3, route: 'Express A', color: 'bg-green-500', x: 40, y: 80, direction: 'Sur', status: 'A tiempo', crowd: 'Medio' },
];

const STANDARD_PRICE = 699; // MXN
const DRIVER_PRICE = 499; // MXN (Subsidio)

// --- Componentes Auxiliares ---

const StatusBar = () => (
  <div className="flex justify-between items-center px-4 py-2 bg-slate-900 text-white text-xs">
    <span>12:34</span>
    <div className="flex gap-2 items-center">
      <Signal size={12} />
      <Wifi size={12} />
      <Battery size={12} />
    </div>
  </div>
);

const Notification = ({ message, type, onClose }) => {
  if (!message) return null;
  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-blue-600';
  
  return (
    <div className={`fixed top-4 left-4 right-4 p-4 rounded-xl shadow-lg text-white ${bgColor} transition-all transform duration-500 z-50 flex items-center gap-3`}>
      <CheckCircle size={24} />
      <span className="font-medium">{message}</span>
    </div>
  );
};

// --- Vistas Principales ---

const MapView = ({ onBusClick }) => {
  const [buses, setBuses] = useState(INITIAL_BUSES);

  // Simulación de movimiento de camiones
  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prev => prev.map(bus => ({
        ...bus,
        x: Math.max(5, Math.min(95, bus.x + (Math.random() - 0.5) * 5)),
        y: Math.max(5, Math.min(95, bus.y + (Math.random() - 0.5) * 5)),
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full bg-slate-100 overflow-hidden">
      {/* Mapa Simulado (Fondo) */}
      <div className="absolute inset-0 bg-slate-200 opacity-50">
        <div className="absolute top-0 bottom-0 left-1/4 w-4 bg-white/50"></div>
        <div className="absolute top-0 bottom-0 right-1/3 w-8 bg-white/50"></div>
        <div className="absolute left-0 right-0 top-1/3 h-6 bg-white/50"></div>
        <div className="absolute left-0 right-0 bottom-1/4 h-4 bg-white/50"></div>
        
        {/* Paradas */}
        <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-slate-400 rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-slate-400 rounded-full"></div>
      </div>

      {/* Buscador */}
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className="bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
          <Menu className="text-slate-400" />
          <input 
            type="text" 
            placeholder="¿A dónde vas hoy?" 
            className="flex-1 outline-none text-slate-700"
          />
          <Search className="text-blue-600" />
        </div>
      </div>

      {/* Pines de Camiones */}
      {buses.map(bus => (
        <button
          key={bus.id}
          onClick={() => onBusClick(bus)}
          className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-linear flex flex-col items-center group`}
          style={{ left: `${bus.x}%`, top: `${bus.y}%` }}
        >
          <div className={`${bus.color} text-white p-2 rounded-full shadow-lg border-2 border-white group-hover:scale-110 transition-transform`}>
            <Bus size={20} />
          </div>
          <span className="bg-white/90 text-xs font-bold px-2 py-0.5 rounded-md mt-1 shadow-sm whitespace-nowrap">
            {bus.route}
          </span>
        </button>
      ))}

      {/* Botón de "Mi Ubicación" */}
      <div className="absolute bottom-6 right-4">
        <button className="bg-white p-3 rounded-full shadow-lg text-blue-600 hover:bg-blue-50">
          <Navigation size={24} />
        </button>
      </div>
    </div>
  );
};

const WalletView = ({ balance, setBalance, subscription, setSubscription, showNotify }) => {
  const [activeTab, setActiveTab] = useState('card'); // 'card' or 'sub'
  const [rechargeAmount, setRechargeAmount] = useState(50);
  const [processing, setProcessing] = useState(false);

  const handleRecharge = () => {
    setProcessing(true);
    setTimeout(() => {
      setBalance(prev => prev + rechargeAmount);
      setProcessing(false);
      showNotify(`¡Recarga de $${rechargeAmount} exitosa!`, 'success');
    }, 1500);
  };

  const handleSubscribe = (type) => {
    const price = type === 'standard' ? STANDARD_PRICE : DRIVER_PRICE;
    const name = type === 'standard' ? 'Yo Jalisco Pass' : 'Plan Movilidad Sostenible';
    
    if (balance < price) {
      showNotify("Saldo insuficiente. Por favor recarga.", "error");
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setBalance(prev => prev - price);
      setSubscription({ active: true, type: name, renewal: '22 Dic 2025' });
      setProcessing(false);
      showNotify(`¡${name} activado!`, 'success');
    }, 1500);
  };

  return (
    <div className="w-full h-full bg-slate-50 overflow-y-auto pb-20">
      <div className="bg-slate-900 text-white p-6 pb-24 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <Bus size={200} />
        </div>
        <h2 className="text-2xl font-bold mb-6">Mi Billetera</h2>
        
        {/* Tarjeta Virtual */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6 shadow-2xl relative overflow-hidden border border-white/10 z-10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
          <div className="flex justify-between items-start mb-8">
            <span className="font-mono text-white/80 tracking-widest uppercase text-sm">TARJETA YO JALISCO</span>
            <Wifi className="rotate-90 text-white/50" />
          </div>
          <div className="mb-2 text-sm text-blue-100">Saldo actual</div>
          <div className="text-4xl font-bold mb-6 tracking-tight">
            ${balance.toFixed(2)}
          </div>
          <div className="flex justify-between items-end text-sm text-blue-100/80">
            <span>**** 8842</span>
            <span>Exp 12/28</span>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-xl shadow-md p-2 flex mb-6">
          <button 
            onClick={() => setActiveTab('card')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'card' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Recargar
          </button>
          <button 
            onClick={() => setActiveTab('sub')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'sub' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            Suscripciones
          </button>
        </div>

        {activeTab === 'card' ? (
          <div className="animate-fade-in space-y-4">
            <h3 className="font-bold text-slate-800">Monto a recargar</h3>
            <div className="grid grid-cols-3 gap-3">
              {[20, 50, 100, 200, 500].map(amt => (
                <button
                  key={amt}
                  onClick={() => setRechargeAmount(amt)}
                  className={`py-3 rounded-xl border-2 font-bold transition-all ${rechargeAmount === amt ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}
                >
                  ${amt}
                </button>
              ))}
            </div>
            
            <button 
              onClick={handleRecharge}
              disabled={processing}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-slate-800 active:scale-95 transition-all mt-4 flex justify-center items-center gap-2"
            >
              {processing ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Recargar Tarjeta</>
              )}
            </button>
          </div>
        ) : (
          <div className="animate-fade-in space-y-6">
            {subscription.active ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-2">Suscripción Activa</h3>
                <p className="text-green-600 mb-4">Tienes viajes ilimitados hasta el {subscription.renewal}.</p>
                <div className="text-sm text-green-700/60 font-medium bg-green-100/50 py-2 rounded-lg">
                  {subscription.type}
                </div>
              </div>
            ) : (
              <>
                {/* Opción 1: Pase Estándar */}
                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl p-6 text-white relative overflow-hidden shadow-lg">
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-1">Yo Jalisco Transporte Pass</h3>
                    <p className="text-indigo-100 text-xs mb-4">La opción completa para el viajero frecuente</p>
                    <ul className="space-y-2 mb-6 text-xs font-medium">
                      <li className="flex gap-2 items-center"><CheckCircle size={14} /> Acceso ilimitado Metro/Bus</li>
                      <li className="flex gap-2 items-center"><CheckCircle size={14} /> Prioridad en filas</li>
                    </ul>
                    <div className="flex items-center justify-between mt-4">
                        <div className="flex items-end gap-1">
                        <span className="text-3xl font-bold">${STANDARD_PRICE}</span>
                        <span className="text-indigo-200 text-xs mb-1">/mes</span>
                        </div>
                        <button 
                        onClick={() => handleSubscribe('standard')}
                        disabled={processing}
                        className="bg-white text-indigo-700 py-2 px-4 rounded-lg font-bold text-sm shadow hover:bg-indigo-50 active:scale-95 transition-all"
                        >
                        Activar
                        </button>
                    </div>
                  </div>
                </div>

                {/* Opción 2: Subsidio Automovilista */}
                <div className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl p-6 text-white relative overflow-hidden shadow-lg">
                  <div className="absolute -right-4 -top-4 opacity-20 transform rotate-12">
                     <Car size={100} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-xl font-bold mb-1">Plan Movilidad Sostenible</h3>
                            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Subsidio Estatal</span>
                        </div>
                    </div>
                    
                    <p className="text-teal-50 text-xs mt-2 mb-4 pr-10">
                        ¿Tienes auto? Déjalo en casa y ahorra. Únete al cambio verde.
                    </p>
                    
                    <ul className="space-y-2 mb-6 text-xs font-medium">
                      <li className="flex gap-2 items-center"><CheckCircle size={14} /> Precio preferencial</li>
                      <li className="flex gap-2 items-center"><Leaf size={14} /> Reporte de huella de carbono</li>
                    </ul>

                    <div className="flex items-center justify-between mt-4">
                        <div className="flex items-end gap-1">
                            <span className="text-3xl font-bold">${DRIVER_PRICE}</span>
                            <span className="text-teal-100 text-xs mb-1">/mes</span>
                        </div>
                        <button 
                            onClick={() => handleSubscribe('driver')}
                            disabled={processing}
                            className="bg-white text-teal-700 py-2 px-4 rounded-lg font-bold text-sm shadow hover:bg-teal-50 active:scale-95 transition-all"
                        >
                            Solicitar
                        </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ProfileView = () => {
  const menuItems = [
    { icon: <User size={20} />, label: "Información Personal" },
    { icon: <CreditCard size={20} />, label: "Métodos de Pago" },
    { icon: <History size={20} />, label: "Historial de Viajes", badge: "Nuevo" },
    { icon: <Bell size={20} />, label: "Notificaciones" },
    { icon: <Shield size={20} />, label: "Privacidad y Seguridad" },
    { icon: <HelpCircle size={20} />, label: "Ayuda y Soporte" },
  ];

  return (
    <div className="w-full h-full bg-slate-50 overflow-y-auto pb-20">
      {/* Header del Perfil */}
      <div className="bg-slate-900 text-white p-6 pb-20 rounded-b-3xl relative">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold">Mi Perfil</h2>
          <button className="bg-white/10 p-2 rounded-full hover:bg-white/20">
            <Edit2 size={18} />
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-3xl font-bold shadow-lg border-4 border-slate-800">
            AM
          </div>
          <div>
            <h3 className="text-xl font-bold">Alex Morgan</h3>
            <p className="text-slate-400 text-sm">alex.morgan@email.com</p>
            <div className="mt-2 flex items-center gap-1 bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-md text-xs font-bold w-fit">
              <Star size={12} fill="currentColor" />
              <span>Miembro Gold</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tarjeta de Estadísticas (superpuesta) */}
      <div className="px-6 -mt-12 relative z-10 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-4 flex justify-between divide-x divide-slate-100">
          <div className="flex-1 text-center px-2">
            <div className="text-2xl font-bold text-slate-800">42</div>
            <div className="text-xs text-slate-500 uppercase font-bold tracking-wide mt-1">Viajes Mes</div>
          </div>
          <div className="flex-1 text-center px-2">
            <div className="text-2xl font-bold text-green-600 flex items-center justify-center gap-1">
              <Leaf size={16} /> 12kg
            </div>
            <div className="text-xs text-slate-500 uppercase font-bold tracking-wide mt-1">CO2 Ahorrado</div>
          </div>
        </div>
      </div>

      {/* Lista de Menú */}
      <div className="px-6 space-y-3 pb-8">
        {menuItems.map((item, idx) => (
          <button 
            key={idx}
            className="w-full bg-white p-4 rounded-xl shadow-sm flex items-center justify-between group active:scale-98 transition-all hover:bg-slate-50"
          >
            <div className="flex items-center gap-4 text-slate-600 group-hover:text-blue-600 transition-colors">
              <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
                {item.icon}
              </div>
              <span className="font-medium text-slate-700">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              {item.badge && (
                <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
              <ChevronRight size={16} className="text-slate-300" />
            </div>
          </button>
        ))}

        <button className="w-full mt-6 p-4 rounded-xl border border-slate-200 text-red-500 font-medium flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
          <LogOut size={20} />
          Cerrar Sesión
        </button>
        
        <div className="text-center mt-6 text-xs text-slate-400">
          Versión 2.5.0 (Build 2025)
        </div>
      </div>
    </div>
  );
};

// --- Componente Modal de Detalle de Bus ---

const BusDetailSheet = ({ bus, onClose }) => {
  if (!bus) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.1)] p-6 z-20 animate-slide-up">
      <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6"></div>
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">{bus.route}</h3>
          <p className="text-slate-500">Dirección: {bus.direction}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${bus.status.includes('Retraso') ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
          {bus.status}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-50 p-3 rounded-xl text-center">
          <Clock className="w-6 h-6 mx-auto mb-1 text-blue-600" />
          <div className="text-xs text-slate-500">Llegada</div>
          <div className="font-bold text-slate-800">5 min</div>
        </div>
        <div className="bg-slate-50 p-3 rounded-xl text-center">
          <MapPin className="w-6 h-6 mx-auto mb-1 text-blue-600" />
          <div className="text-xs text-slate-500">Distancia</div>
          <div className="font-bold text-slate-800">1.2 km</div>
        </div>
        <div className="bg-slate-50 p-3 rounded-xl text-center">
          <User className="w-6 h-6 mx-auto mb-1 text-blue-600" />
          <div className="text-xs text-slate-500">Ocupación</div>
          <div className="font-bold text-slate-800">{bus.crowd}</div>
        </div>
      </div>

      <button 
        onClick={onClose}
        className="w-full bg-slate-100 text-slate-600 font-bold py-3 rounded-xl hover:bg-slate-200"
      >
        Cerrar
      </button>
    </div>
  );
};

// --- App Principal ---

export default function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [selectedBus, setSelectedBus] = useState(null);
  
  // Estado de usuario simulado
  const [balance, setBalance] = useState(85.50);
  const [subscription, setSubscription] = useState({ active: false, type: null, renewal: null });
  
  // Notificaciones
  const [notification, setNotification] = useState(null);

  const handleShowNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="w-full h-screen bg-slate-900 flex justify-center items-center font-sans">
      {/* Marco de Dispositivo Móvil */}
      <div className="w-full max-w-md h-full md:h-[90vh] bg-white md:rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col">
        
        {/* Barra de Estado */}
        <StatusBar />

        {/* Área de Contenido */}
        <div className="flex-1 relative overflow-hidden">
          {activeTab === 'map' && (
            <MapView onBusClick={setSelectedBus} />
          )}
          
          {activeTab === 'wallet' && (
            <WalletView 
              balance={balance} 
              setBalance={setBalance} 
              subscription={subscription}
              setSubscription={setSubscription}
              showNotify={handleShowNotification}
            />
          )}

          {activeTab === 'profile' && (
             <ProfileView />
          )}

          {/* Modal del Bus (Overlay) */}
          {selectedBus && activeTab === 'map' && (
            <div className="absolute inset-0 bg-black/20 z-20" onClick={() => setSelectedBus(null)}>
               <div onClick={e => e.stopPropagation()}>
                 <BusDetailSheet bus={selectedBus} onClose={() => setSelectedBus(null)} />
               </div>
            </div>
          )}
          
          {/* Notificaciones */}
          <Notification message={notification?.msg} type={notification?.type} />
        </div>

        {/* Barra de Navegación Inferior */}
        <div className="bg-white border-t border-slate-100 px-6 py-4 pb-8 md:pb-6 flex justify-between items-center z-30">
          <button 
            onClick={() => setActiveTab('map')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'map' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <Map size={24} strokeWidth={activeTab === 'map' ? 2.5 : 2} />
            <span className="text-[10px] font-bold">Mapa</span>
          </button>

          <button 
            onClick={() => setActiveTab('wallet')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'wallet' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <CreditCard size={24} strokeWidth={activeTab === 'wallet' ? 2.5 : 2} />
            <span className="text-[10px] font-bold">Tarjeta</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <User size={24} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />
            <span className="text-[10px] font-bold">Perfil</span>
          </button>
        </div>

      </div>
    </div>
  );
}