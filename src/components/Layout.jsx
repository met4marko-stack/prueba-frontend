import { Outlet, useLocation } from 'react-router-dom';

const Layout = () => {
  const location = useLocation();
  const isDetailView = location.pathname.includes('/detail/');

  return (
    <div className="min-h-screen lg:h-screen w-screen bg-gray-50 text-gray-800 font-sans flex flex-col lg:overflow-hidden">
      
      {/* Header fijo */}
      <header className="bg-indigo-600 text-white shadow-md z-50 shrink-0">
        <div className={`mx-auto px-4 py-4 transition-all duration-300 ${
            isDetailView ? 'max-w-[98%]' : 'max-w-6xl'
          }`}
        >
          <h1 className="text-2xl font-bold text-center">Prueba Técnica Frontend</h1>
          <p className="text-indigo-100 text-sm text-center">React + Zod + Tailwind</p>
        </div>
      </header>

      {/* Contenedor Principal */}
      <main className={`flex-1 w-full mx-auto px-4 py-6 transition-all duration-500 ease-in-out flex flex-col min-h-0 ${
          isDetailView ? 'max-w-[98%]' : 'max-w-6xl'
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;