"use client";

import { Phone, MapPin, Clock, Star, ThumbsUp, Sparkles, ChefHat, Wine, Utensils } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } },
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Navbar */}
      <nav className="bg-black/80 backdrop-blur border-b border-amber-900/30 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-light tracking-[0.3em] uppercase text-amber-400"
          >
            El Cubano
          </motion.h1>
          <div className="hidden md:flex gap-8 text-sm tracking-widest uppercase text-gray-400">
            <a href="#inicio" className="hover:text-amber-400 transition">Inicio</a>
            <a href="#populares" className="hover:text-amber-400 transition">Destacados</a>
            <a href="#menu" className="hover:text-amber-400 transition">Carta</a>
            <a href="#resenas" className="hover:text-amber-400 transition">Reseñas</a>
            <a href="#contacto" className="hover:text-amber-400 transition">Reservar</a>
          </div>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/5356956051"
            className="bg-amber-500 hover:bg-amber-400 text-black px-6 py-2 text-xs tracking-widest uppercase font-bold transition hidden md:block"
          >
            Reservar Mesa
          </motion.a>
        </div>
      </nav>

      {/* Hero */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center text-center px-4 bg-gradient-to-b from-black via-[#0d0d0d] to-[#1a1a1a]">
        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-8"
          >
            <div className="border border-amber-500/30 rounded-full p-1">
              <div className="bg-gradient-to-br from-amber-400 to-amber-600 w-24 h-24 rounded-full flex items-center justify-center overflow-hidden">
                <img src="/fotos/hero.jpg" alt="Plato cubano" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-amber-400 tracking-[0.5em] uppercase text-sm mb-4"
          >
            Restaurante · Desde 1998
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-6xl md:text-8xl font-light tracking-tight mb-8 leading-none"
          >
            El Cubano
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8 }}
            className="w-32 h-[1px] bg-amber-500 mx-auto mb-8"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-xl md:text-2xl text-gray-400 font-light mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Alta cocina cubana. Tradición, fuego y sabor en cada plato.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a href="#populares" className="border border-amber-500 text-amber-400 px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-amber-500 hover:text-black transition-all duration-500 font-bold">
              Descubrir Carta
            </a>
            <a href="https://wa.me/5356956051" className="bg-amber-500 text-black px-10 py-4 text-sm tracking-[0.2em] uppercase font-bold hover:bg-amber-400 transition">
              Reservar
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-amber-500/30 text-sm tracking-[0.3em] uppercase"
        >
          Desliza ↓
        </motion.div>
      </section>

      {/* Info bar */}
      <section className="border-y border-amber-900/20 bg-[#111]">
        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: Clock, title: "Horario", line1: "Lun - Sáb · 12pm - 10pm", line2: "Dom · 1pm - 8pm" },
            { icon: MapPin, title: "Ubicación", line1: "Calle Principal #123", line2: "La Habana, Cuba" },
            { icon: Sparkles, title: "Calificación", line1: "4.9", line2: "+200 reseñas", big: true },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-col items-center gap-3"
            >
              <item.icon size={28} className="text-amber-500" />
              <p className="text-xs tracking-[0.2em] uppercase text-gray-500">{item.title}</p>
              <p className={`${item.big ? "text-3xl font-light text-amber-400" : "text-gray-300 font-light"}`}>{item.line1}</p>
              <p className="text-gray-500 text-sm">{item.line2}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section id="populares" className="py-24 px-4 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center"
        >
          <p className="text-amber-500 tracking-[0.3em] uppercase text-sm mb-4">Lo más pedido</p>
          <h2 className="text-4xl md:text-5xl font-light mb-4 tracking-tight">Platos Emblemáticos</h2>
          <div className="w-16 h-[1px] bg-amber-500 mx-auto mb-16"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { img: "/fotos/cerdo.jpg", nombre: "Lechón Asado 8H", desc: "Cerdo confitado con mojo criollo, yuca al carbón y reducción de cítricos", precio: "$28", tag: "Signature" },
            { img: "/fotos/ropa-vieja.jpg", nombre: "Ropa Vieja de la Casa", desc: "Carne deshebrada en su jugo, arroz cremoso y plátano maduro caramelizado", precio: "$24", tag: "Clásico" },
            { img: "/fotos/langosta.jpg", nombre: "Langosta al Grill", desc: "Langosta cubana con mantequilla de ajo, vegetales asados y mojo verde", precio: "$38", tag: "Premium" },
          ].map((plato, i) => (
            <motion.div
              key={plato.nombre}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="group bg-[#111] border border-amber-900/20 hover:border-amber-500/50 transition-all duration-700 overflow-hidden"
            >
              <div className="h-48 overflow-hidden">
                <img src={plato.img} alt={plato.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-light tracking-wide">{plato.nombre}</h3>
                  <span className="text-xs tracking-[0.15em] uppercase text-amber-500 border border-amber-500/30 px-2 py-0.5">{plato.tag}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 font-light">{plato.desc}</p>
                <p className="text-2xl font-light text-amber-400">{plato.precio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Menú */}
      <section id="menu" className="py-24 px-4 max-w-5xl mx-auto bg-[#0d0d0d]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center"
        >
          <p className="text-amber-500 tracking-[0.3em] uppercase text-sm mb-4">Nuestra Carta</p>
          <h2 className="text-4xl md:text-5xl font-light mb-4 tracking-tight">Gastronomía Cubana</h2>
          <div className="w-16 h-[1px] bg-amber-500 mx-auto mb-16"></div>
        </motion.div>

        {/* Entradas */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Utensils size={20} className="text-amber-500" />
            <h3 className="text-2xl font-light tracking-wide">Entradas</h3>
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
            {[
              { nombre: "Tostones Rellenos de Ropa Vieja", desc: "Plátano verde crujiente con carne deshebrada y crema de ajo", precio: "$12" },
              { nombre: "Croquetas de Jamón Ibérico", desc: "6 unidades cremosas con alioli de mojo", precio: "$10" },
              { nombre: "Ceviche de Mango y Camarón", desc: "Camarones marinados en cítricos con mango cubano", precio: "$14" },
              { nombre: "Tartaleta de Malanga", desc: "Malanga frita con ropa vieja y microgreens", precio: "$11" },
            ].map((plato) => (
              <motion.div
                key={plato.nombre}
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                whileHover={{ x: 10 }}
                className="flex justify-between items-center border-b border-amber-900/10 pb-4 hover:bg-white/5 p-3 transition"
              >
                <div>
                  <h4 className="text-gray-200 font-light tracking-wide">{plato.nombre}</h4>
                  <p className="text-gray-600 text-sm font-light">{plato.desc}</p>
                </div>
                <span className="text-amber-400 font-light text-lg ml-4">{plato.precio}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Platos Fuertes */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <ChefHat size={20} className="text-amber-500" />
            <h3 className="text-2xl font-light tracking-wide">Platos Fuertes</h3>
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
            {[
              { nombre: "Lechón Asado 8 Horas", desc: "Cerdo confitado, yuca al carbón, mojo criollo y ensalada de aguacate", precio: "$28" },
              { nombre: "Ropa Vieja de la Abuela", desc: "Carne deshebrada en salsa criolla con arroz cremoso y maduros", precio: "$24" },
              { nombre: "Langosta al Grill", desc: "Langosta cubana, mantequilla de ajo, vegetales asados", precio: "$38" },
              { nombre: "Arroz con Pollo al Carbón", desc: "Arroz meloso con pollo ahumado, cerveza y especias", precio: "$18" },
              { nombre: "Vaca Frita Premium", desc: "Carne de res frita con cebolla caramelizada y mojo", precio: "$22" },
              { nombre: "Pescado del Día", desc: "Pescado fresco a la parrilla con mojo verde y tostones", precio: "$26" },
            ].map((plato) => (
              <motion.div
                key={plato.nombre}
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                whileHover={{ x: 10 }}
                className="flex justify-between items-center border-b border-amber-900/10 pb-4 hover:bg-white/5 p-3 transition"
              >
                <div>
                  <h4 className="text-gray-200 font-light tracking-wide">{plato.nombre}</h4>
                  <p className="text-gray-600 text-sm font-light">{plato.desc}</p>
                </div>
                <span className="text-amber-400 font-light text-lg ml-4">{plato.precio}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Postres */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Sparkles size={20} className="text-amber-500" />
            <h3 className="text-2xl font-light tracking-wide">Postres</h3>
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
            {[
              { nombre: "Flan de Caramelo Artesanal", desc: "Flan cremoso con caramelo quemado y crema batida", precio: "$9" },
              { nombre: "Tres Leches de Coco", desc: "Pastel bañado en tres leches con coco tostado y merengue", precio: "$11" },
              { nombre: "Dulce de Guayaba con Queso Brie", desc: "Guayaba en barra gratinada con queso brie y miel", precio: "$12" },
            ].map((plato) => (
              <motion.div
                key={plato.nombre}
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                whileHover={{ x: 10 }}
                className="flex justify-between items-center border-b border-amber-900/10 pb-4 hover:bg-white/5 p-3 transition"
              >
                <div>
                  <h4 className="text-gray-200 font-light tracking-wide">{plato.nombre}</h4>
                  <p className="text-gray-600 text-sm font-light">{plato.desc}</p>
                </div>
                <span className="text-amber-400 font-light text-lg ml-4">{plato.precio}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bebidas */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <div className="flex items-center gap-3 mb-8">
            <Wine size={20} className="text-amber-500" />
            <h3 className="text-2xl font-light tracking-wide">Bebidas & Cócteles</h3>
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
            {[
              { nombre: "Mojito de la Casa", desc: "Ron añejo, hierbabuena fresca, limón, azúcar de caña y soda", precio: "$12" },
              { nombre: "Café Cubano Doble", desc: "Espresso dulce al estilo cubano, preparado al momento", precio: "$5" },
              { nombre: "Jugo de Mango Natural", desc: "Mango de temporada licuado con hielo y toque de limón", precio: "$6" },
              { nombre: "Cerveza Artesanal Cubana", desc: "Selección de cervezas artesanales locales", precio: "$7" },
            ].map((plato) => (
              <motion.div
                key={plato.nombre}
                variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                whileHover={{ x: 10 }}
                className="flex justify-between items-center border-b border-amber-900/10 pb-4 hover:bg-white/5 p-3 transition"
              >
                <div>
                  <h4 className="text-gray-200 font-light tracking-wide">{plato.nombre}</h4>
                  <p className="text-gray-600 text-sm font-light">{plato.desc}</p>
                </div>
                <span className="text-amber-400 font-light text-lg ml-4">{plato.precio}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Reseñas */}
      <section id="resenas" className="py-24 px-4 max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center"
        >
          <p className="text-amber-500 tracking-[0.3em] uppercase text-sm mb-4">Reseñas</p>
          <h2 className="text-4xl md:text-5xl font-light mb-4 tracking-tight">Lo Que Dicen</h2>
          <div className="w-16 h-[1px] bg-amber-500 mx-auto mb-16"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { nombre: "María L.", texto: "Una experiencia gastronómica sublime. La ropa vieja es poesía en el paladar.", estrellas: 5 },
            { nombre: "Alejandro G.", texto: "El lechón asado de 8 horas es el mejor plato que he probado. Ambiente impecable.", estrellas: 5 },
            { nombre: "Sofía R.", texto: "Cada detalle está cuidado. El mojito de la casa es perfecto. Volveré siempre.", estrellas: 5 },
          ].map((resena, i) => (
            <motion.div
              key={resena.nombre}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-[#111] border border-amber-900/20 p-8 hover:border-amber-500/30 transition-all duration-500"
            >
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
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-24 px-4 bg-[#0d0d0d] border-t border-amber-900/20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-amber-500 tracking-[0.3em] uppercase text-sm mb-4">Reservar</p>
          <h2 className="text-4xl md:text-5xl font-light mb-4 tracking-tight">Su Mesa Le Espera</h2>
          <p className="text-gray-500 font-light mb-12">Reserve por teléfono o WhatsApp. Le confirmamos al instante.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+5356956051"
              className="border border-gray-700 text-gray-300 px-10 py-4 text-sm tracking-[0.2em] uppercase hover:border-amber-500 hover:text-amber-400 transition-all duration-500 font-bold"
            >
              Llamar
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/5356956051"
              className="bg-amber-500 text-black px-10 py-4 text-sm tracking-[0.2em] uppercase font-bold hover:bg-amber-400 transition"
            >
              WhatsApp
            </motion.a>
          </div>
        </motion.div>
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