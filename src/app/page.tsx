import { Phone, MapPin, Clock, Star, ThumbsUp, Sparkles, ChefHat, Wine, Utensils } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Navbar */}
      <nav className="bg-black/80 backdrop-blur border-b border-amber-900/30 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-light tracking-[0.3em] uppercase text-amber-400">
            El Cubano
          </h1>
          <div className="hidden md:flex gap-8 text-sm tracking-widest uppercase text-gray-400">
            <a href="#inicio" className="hover:text-amber-400 transition">Inicio</a>
            <a href="#populares" className="hover:text-amber-400 transition">Destacados</a>
            <a href="#menu" className="hover:text-amber-400 transition">Carta</a>
            <a href="#resenas" className="hover:text-amber-400 transition">Reseñas</a>
            <a href="#contacto" className="hover:text-amber-400 transition">Reservar</a>
          </div>
          <a href="https://wa.me/5356956051" className="bg-amber-500 hover:bg-amber-400 text-black px-6 py-2 text-xs tracking-widest uppercase font-bold transition hidden md:block">
            Reservar Mesa
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center text-center px-4 bg-gradient-to-b from-black via-[#0d0d0d] to-[#1a1a1a]">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMSI+PHBhdGggZD0iTTM2IDE4YzAtMS4zLS43LTIuNS0xLjgtMy4yLS4zLS4yLS43LS40LTEuMS0uNS0uNC0uMS0uOC0uMi0xLjItLjJzLS44LjEtMS4yLjJjLS40LjEtLjcuMy0xLjEuNS0xLjEuNy0xLjggMS45LTEuOCAzLjJ2Ni40YzAgMS4zLjcgMi41IDEuOCAzLjIuMy4yLjcuNCAxLjEuNS40LjEuOC4yIDEuMi4yczEuMS0uMSAxLjYtLjNjLjUtLjIuOS0uNSAxLjMtLjl2LjRoMnYtOGgtMnYxLjZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
        <div className="relative z-10 max-w-4xl">
          <div className="flex justify-center mb-8">
            <div className="border border-amber-500/30 rounded-full p-1">
              <div className="bg-gradient-to-br from-amber-400 to-amber-600 w-24 h-24 rounded-full flex items-center justify-center">
                <ChefHat size={40} className="text-black" />
              </div>
            </div>
          </div>
          <p className="text-amber-400 tracking-[0.5em] uppercase text-sm mb-4">Restaurante · Desde 1998</p>
          <h2 className="text-6xl md:text-8xl font-light tracking-tight mb-8 leading-none">
            El Cubano
          </h2>
          <div className="w-32 h-[1px] bg-amber-500 mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-400 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
            Alta cocina cubana. Tradición, fuego y sabor en cada plato.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#populares" className="border border-amber-500 text-amber-400 px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-amber-500 hover:text-black transition-all duration-500 font-bold">
              Descubrir Carta
            </a>
            <a href="https://wa.me/5356956051" className="bg-amber-500 text-black px-10 py-4 text-sm tracking-[0.2em] uppercase font-bold hover:bg-amber-400 transition">
              Reservar
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-amber-500/30 text-sm tracking-[0.3em] uppercase">
          Desliza ↓
        </div>
      </section>

      {/* Info bar */}
      <section className="border-y border-amber-900/20 bg-[#111]">
        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <Clock size={28} className="text-amber-500" />
            <p className="text-xs tracking-[0.2em] uppercase text-gray-500">Horario</p>
            <p className="text-gray-300 font-light">Lun - Sáb · 12pm - 10pm</p>
            <p className="text-gray-500 text-sm">Dom · 1pm - 8pm</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <MapPin size={28} className="text-amber-500" />
            <p className="text-xs tracking-[0.2em] uppercase text-gray-500">Ubicación</p>
            <p className="text-gray-300 font-light">Calle Principal #123</p>
            <p className="text-gray-500 text-sm">La Habana, Cuba</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <Sparkles size={28} className="text-amber-500" />
            <p className="text-xs tracking-[0.2em] uppercase text-gray-500">Calificación</p>
            <p className="text-3xl font-light text-amber-400">4.9</p>
            <p className="text-gray-500 text-sm">+200 reseñas</p>
          </div>
        </div>
      </section>

      {/* Destacados */}
      <section id="populares" className="py-24 px-4 max-w-6xl mx-auto">
        <p className="text-amber-500 tracking-[0.3em] uppercase text-sm text-center mb-4">Lo más pedido</p>
        <h2 className="text-4xl md:text-5xl font-light text-center mb-4 tracking-tight">Platos Emblemáticos</h2>
        <div className="w-16 h-[1px] bg-amber-500 mx-auto mb-16"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { emoji: "🥩", nombre: "Lechón Asado 8H", desc: "Cerdo confitado con mojo criollo, yuca al carbón y reducción de cítricos", precio: "$28", tag: "Signature" },
            { emoji: "🍖", nombre: "Ropa Vieja de la Casa", desc: "Carne deshebrada en su jugo, arroz cremoso y plátano maduro caramelizado", precio: "$24", tag: "Clásico" },
            { emoji: "🦞", nombre: "Langosta al Grill", desc: "Langosta cubana con mantequilla de ajo, vegetales asados y mojo verde", precio: "$38", tag: "Premium" },
          ].map((plato) => (
            <div key={plato.nombre} className="group bg-[#111] border border-amber-900/20 hover:border-amber-500/50 transition-all duration-700 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-amber-900/20 to-black flex items-center justify-center text-7xl group-hover:scale-105 transition-transform duration-700">
                {plato.emoji}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-light tracking-wide">{plato.nombre}</h3>
                  <span className="text-xs tracking-[0.15em] uppercase text-amber-500 border border-amber-500/30 px-2 py-0.5">{plato.tag}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 font-light">{plato.desc}</p>
                <p className="text-2xl font-light text-amber-400">{plato.precio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Menú */}
      <section id="menu" className="py-24 px-4 max-w-5xl mx-auto bg-[#0d0d0d]">
        <p className="text-amber-500 tracking-[0.3em] uppercase text-sm text-center mb-4">Nuestra Carta</p>
        <h2 className="text-4xl md:text-5xl font-light text-center mb-4 tracking-tight">Gastronomía Cubana</h2>
        <div className="w-16 h-[1px] bg-amber-500 mx-auto mb-16"></div>

        {/* Entradas */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Utensils size={20} className="text-amber-500" />
            <h3 className="text-2xl font-light tracking-wide">Entradas</h3>
          </div>
          <div className="space-y-4">
            {[
              { nombre: "Tostones Rellenos de Ropa Vieja", desc: "Plátano verde crujiente con carne deshebrada y crema de ajo", precio: "$12" },
              { nombre: "Croquetas de Jamón Ibérico", desc: "6 unidades cremosas con alioli de mojo", precio: "$10" },
              { nombre: "Ceviche de Mango y Camarón", desc: "Camarones marinados en cítricos con mango cubano", precio: "$14" },
              { nombre: "Tartaleta de Malanga", desc: "Malanga frita con ropa vieja y microgreens", precio: "$11" },
            ].map((plato) => (
              <div key={plato.nombre} className="flex justify-between items-center border-b border-amber-900/10 pb-4 hover:bg-white/5 p-3 transition">
                <div>
                  <h4 className="text-gray-200 font-light tracking-wide">{plato.nombre}</h4>
                  <p className="text-gray-600 text-sm font-light">{plato.desc}</p>
                </div>
                <span className="text-amber-400 font-light text-lg ml-4">{plato.precio}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platos Fuertes */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <ChefHat size={20} className="text-amber-500" />
            <h3 className="text-2xl font-light tracking-wide">Platos Fuertes</h3>
          </div>
          <div className="space-y-4">
            {[
              { nombre: "Lechón Asado 8 Horas", desc: "Cerdo confitado, yuca al carbón, mojo criollo y ensalada de aguacate", precio: "$28" },
              { nombre: "Ropa Vieja de la Abuela", desc: "Carne deshebrada en salsa criolla con arroz cremoso y maduros", precio: "$24" },
              { nombre: "Langosta al Grill", desc: "Langosta cubana, mantequilla de ajo, vegetales asados", precio: "$38" },
              { nombre: "Arroz con Pollo al Carbón", desc: "Arroz meloso con pollo ahumado, cerveza y especias", precio: "$18" },
              { nombre: "Vaca Frita Premium", desc: "Carne de res frita con cebolla caramelizada y mojo", precio: "$22" },
              { nombre: "Pescado del Día", desc: "Pescado fresco a la parrilla con mojo verde y tostones", precio: "$26" },
            ].map((plato) => (
              <div key={plato.nombre} className="flex justify-between items-center border-b border-amber-900/10 pb-4 hover:bg-white/5 p-3 transition">
                <div>
                  <h4 className="text-gray-200 font-light tracking-wide">{plato.nombre}</h4>
                  <p className="text-gray-600 text-sm font-light">{plato.desc}</p>
                </div>
                <span className="text-amber-400 font-light text-lg ml-4">{plato.precio}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Postres */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Sparkles size={20} className="text-amber-500" />
            <h3 className="text-2xl font-light tracking-wide">Postres</h3>
          </div>
          <div className="space-y-4">
            {[
              { nombre: "Flan de Caramelo Artesanal", desc: "Flan cremoso con caramelo quemado y crema batida", precio: "$9" },
              { nombre: "Tres Leches de Coco", desc: "Pastel bañado en tres leches con coco tostado y merengue", precio: "$11" },
              { nombre: "Dulce de Guayaba con Queso Brie", desc: "Guayaba en barra gratinada con queso brie y miel", precio: "$12" },
            ].map((plato) => (
              <div key={plato.nombre} className="flex justify-between items-center border-b border-amber-900/10 pb-4 hover:bg-white/5 p-3 transition">
                <div>
                  <h4 className="text-gray-200 font-light tracking-wide">{plato.nombre}</h4>
                  <p className="text-gray-600 text-sm font-light">{plato.desc}</p>
                </div>
                <span className="text-amber-400 font-light text-lg ml-4">{plato.precio}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bebidas */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Wine size={20} className="text-amber-500" />
            <h3 className="text-2xl font-light tracking-wide">Bebidas & Cócteles</h3>
          </div>
          <div className="space-y-4">
            {[
              { nombre: "Mojito de la Casa", desc: "Ron añejo, hierbabuena fresca, limón, azúcar de caña y soda", precio: "$12" },
              { nombre: "Café Cubano Doble", desc: "Espresso dulce al estilo cubano, preparado al momento", precio: "$5" },
              { nombre: "Jugo de Mango Natural", desc: "Mango de temporada licuado con hielo y toque de limón", precio: "$6" },
              { nombre: "Cerveza Artesanal Cubana", desc: "Selección de cervezas artesanales locales", precio: "$7" },
            ].map((plato) => (
              <div key={plato.nombre} className="flex justify-between items-center border-b border-amber-900/10 pb-4 hover:bg-white/5 p-3 transition">
                <div>
                  <h4 className="text-gray-200 font-light tracking-wide">{plato.nombre}</h4>
                  <p className="text-gray-600 text-sm font-light">{plato.desc}</p>
                </div>
                <span className="text-amber-400 font-light text-lg ml-4">{plato.precio}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reseñas */}
      <section id="resenas" className="py-24 px-4 max-w-4xl mx-auto">
        <p className="text-amber-500 tracking-[0.3em] uppercase text-sm text-center mb-4">Reseñas</p>
        <h2 className="text-4xl md:text-5xl font-light text-center mb-4 tracking-tight">Lo Que Dicen</h2>
        <div className="w-16 h-[1px] bg-amber-500 mx-auto mb-16"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { nombre: "María L.", texto: "Una experiencia gastronómica sublime. La ropa vieja es poesía en el paladar.", estrellas: 5 },
            { nombre: "Alejandro G.", texto: "El lechón asado de 8 horas es el mejor plato que he probado. Ambiente impecable.", estrellas: 5 },
            { nombre: "Sofía R.", texto: "Cada detalle está cuidado. El mojito de la casa es perfecto. Volveré siempre.", estrellas: 5 },
          ].map((resena) => (
            <div key={resena.nombre} className="bg-[#111] border border-amber-900/20 p-8 hover:border-amber-500/30 transition-all duration-500">
              <div className="flex gap-1 mb-6 text-amber-500">
                {[...Array(resena.estrellas)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-400 font-light leading-relaxed mb-6 italic">"{resena.texto}"</p>
              <div className="border-t border-amber-900/20 pt-4">
                <p className="text-gray-200 font-light tracking-wide">{resena.nombre}</p>
                <p className="text-gray-600 text-xs flex items-center gap-1 mt-1"><ThumbsUp size={12} /> Cliente verificado</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-24 px-4 bg-[#0d0d0d] border-t border-amber-900/20">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-amber-500 tracking-[0.3em] uppercase text-sm mb-4">Reservar</p>
          <h2 className="text-4xl md:text-5xl font-light mb-4 tracking-tight">Su Mesa Le Espera</h2>
          <p className="text-gray-500 font-light mb-12">Reserve por teléfono o WhatsApp. Le confirmamos al instante.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:+5356956051" className="border border-gray-700 text-gray-300 px-10 py-4 text-sm tracking-[0.2em] uppercase hover:border-amber-500 hover:text-amber-400 transition-all duration-500 font-bold">
              Llamar
            </a>
            <a href="https://wa.me/5356956051" className="bg-amber-500 text-black px-10 py-4 text-sm tracking-[0.2em] uppercase font-bold hover:bg-amber-400 transition">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-amber-900/20 text-center py-10 px-4">
        <h3 className="text-2xl font-light tracking-[0.3em] uppercase text-amber-400 mb-4">El Cubano</h3>
        <p className="text-gray-600 text-sm font-light">Calle Principal #123, La Habana, Cuba</p>
        <p className="text-gray-700 text-xs mt-6">© 2026 · Todos los derechos reservados</p>
      </footer>
    </main>
  );
}