/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import logoMaskUrl from './assets/images/óticas-silvia-logo-mask.png';
import heroOpticsStore from './assets/images/hero_optics_store_1791464656175.jpg';
import prescriptionGlasses from './assets/images/prescription_glasses_detail_1791464665460.jpg';
import sunglassesLifestyle from './assets/images/sunglasses_lifestyle_1791464675453.jpg';
import contactLensesCare from './assets/images/contact_lenses_care_1791464692378.jpg';
import eyeExamRoom from './assets/images/eye_exam_room_1791464683692.jpg';
import customer1 from './assets/images/customer_showcase_1_1791465843140.jpg';
import customer2 from './assets/images/customer_showcase_2_1791465852524.jpg';
import customer3 from './assets/images/customer_showcase_3_1791465863215.jpg';
import customer4 from './assets/images/customer_showcase_4_1791465871728.jpg';
import {
  Instagram,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  CheckCircle2,
  Search,
  Menu,
  X,
  ChevronRight,
  Eye,
  Settings,
  ShieldCheck,
  Truck,
  Wrench
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

// --- Constants ---
const WHATSAPP_NUMBER = "5514998499841";
const INSTAGRAM_URL = "https://www.instagram.com/oticassilvia.ibirarema/";
const ADDRESS = "Av. Ministro Salgado Filho, 88 — Centro — Ibirarema/SP";
const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Oticas+Silvia+Ibirarema+Salgado+Filho+88";

const NAVIGATION_LINKS = [
  { name: 'A ÓTICA', href: '#sobre' },
  { name: 'NOSSA COLEÇÃO', href: '#produtos' },
  { name: 'NOSSOS CLIENTES', href: '#clientes' },
  { name: 'OFERTAS', href: '#ofertas' },
  { name: 'FALE CONOSCO', href: '#contato' },
];

const SERVICES = [
  { name: 'Lentes de contato' },
  { name: 'Lentes multifocais' },
  { name: 'Lentes antirreflexo' },
  { name: 'Exame de vista' },
  { name: 'Conserto' },
  { name: 'Ajuste de armações' },
  { name: 'Garantia' },
  { name: 'Entrega' },
  { name: 'Montagem própria' },
];

const OFFERS = [
  {
    id: 1,
    title: "Promoção de Verão",
    description: "20% de desconto em óculos de sol selecionados.",
    active: true,
  },
  {
    id: 2,
    title: "Lente em Dobro",
    description: "Na compra de um óculos completo, a segunda lente é por nossa conta.",
    active: true,
  }
];

const BRANDS = ["Ray-Ban", "Oakley", "Vogue", "Ana Hickmann", "Grazi", "Emporio Armani"];

const CUSTOMER_PHOTOS = [customer1, customer2, customer3, customer4];

// --- Components ---

const Logo = ({ className = "h-12", light = false }: { className?: string; light?: boolean }) => (
  <div className={`flex items-center gap-3 ${light ? 'text-white' : 'text-[#0038A8]'} ${className}`}>
    <span
      role="img"
      aria-label="Símbolo Óticas Silvia"
      className="block h-full w-auto aspect-[256/148] shrink-0 bg-current"
      style={{
        WebkitMaskImage: `url(${logoMaskUrl})`,
        maskImage: `url(${logoMaskUrl})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
    <div className="flex flex-col">
      <span className="text-2xl font-black leading-none uppercase tracking-tighter">Óticas Silvia</span>
      <span className="text-[10px] font-medium italic tracking-widest leading-none mt-1 uppercase opacity-80">A visão do futuro</span>
    </div>
  </div>
);

const WhatsAppButton = () => (
  <motion.a
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Encontrei vocês pelo site e gostaria de saber mais sobre os óculos disponíveis.`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar no WhatsApp"
    title="Falar no WhatsApp"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ y: -5 }}
  >
    <MessageCircle size={28} />
  </motion.a>
);

const SectionHeading = ({ title, subtitle, light = false }: { title: string; subtitle?: string; light?: boolean }) => (
  <motion.div
    className="mb-16 text-center"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
    {subtitle && <p className={`max-w-2xl mx-auto text-lg ${light ? 'text-blue-100' : 'text-slate-600'}`}>{subtitle}</p>}
    <div className={`w-24 h-1.5 mx-auto mt-8 rounded-full ${light ? 'bg-white/30' : 'bg-blue-600'}`} />
  </motion.div>
);

const ParallaxSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className="relative h-[60vh] flex items-center justify-center overflow-hidden my-24">
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <img
          src={customer3}
          alt="Visão de Futuro"
          className="w-full h-[140%] object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="container mx-auto px-6 relative z-10 text-center text-white">
        <motion.h2
          className="text-4xl md:text-7xl font-black mb-6 tracking-tighter uppercase leading-none"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Enxergue o mundo<br />com <span className="text-blue-400 italic">mais nitidez.</span>
        </motion.h2>
        <motion.p
          className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Tecnologia e estilo para transformar sua maneira de ver e ser visto.
        </motion.p>
      </div>
    </section>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setFormSubmitted(true);
  };

  const whatsappContactUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá! Meu nome é ${formData.name || 'Visitante'} (${formData.phone || ''}). ${formData.message || 'Gostaria de mais informações.'}`
  )}`;

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-slate-900 font-sans selection:bg-blue-100">
      <WhatsAppButton />

      {/* --- Navigation --- */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'bg-white shadow-xl py-4' : 'bg-transparent py-8'
          }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" aria-label="Óticas Silvia - Início" className="shrink-0">
            <Logo className="h-10 md:h-12" />
          </a>

          <nav className="hidden xl:flex items-center gap-8">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-bold tracking-widest text-slate-500 hover:text-blue-600 transition-all uppercase whitespace-nowrap shrink-0"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-[#0038A8] text-white px-7 py-3 rounded-full text-xs font-black tracking-widest hover:bg-blue-800 transition-all shadow-xl shadow-blue-200"
            >
              <MessageCircle size={18} />
              CONTATO
            </a>
            <button
              className="xl:hidden p-2 text-slate-900"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-white xl:hidden"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
          >
            <div className="p-8 flex flex-col h-full">
              <div className="flex items-center justify-between mb-16">
                <Logo className="h-10" />
                <button onClick={() => setIsMenuOpen(false)} className="p-2">
                  <X size={32} />
                </button>
              </div>
              <nav className="flex flex-col gap-8 text-2xl font-black uppercase tracking-tighter">
                {NAVIGATION_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between group"
                  >
                    {link.name}
                    <ChevronRight className="text-blue-600 group-hover:translate-x-2 transition-transform" />
                  </a>
                ))}
              </nav>
              <div className="mt-auto pt-12">
                <div className="p-6 bg-slate-50 rounded-3xl">
                  <p className="font-bold text-slate-900 mb-2">Ibirarema/SP</p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{ADDRESS}</p>
                  <a href={INSTAGRAM_URL} className="flex items-center gap-3 text-blue-600 font-bold">
                    <Instagram size={20} /> @oticassilvia.ibirarema_
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Hero Section --- */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-px w-12 bg-blue-600" />
              <span className="text-blue-600 font-black tracking-[0.2em] text-xs uppercase">Estilo & Saúde Visual</span>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.95] mb-10 tracking-tighter"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Sua visão<br />
              merece <span className="text-blue-600 italic">cuidado</span>.
            </motion.h1>

            <motion.p
              className="text-xl text-slate-600 mb-12 leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Soluções modernas para quem busca o equilíbrio perfeito entre proteção visual e design contemporâneo.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-10 py-5 rounded-full text-[15px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center gap-3"
              >
                Falar pelo WhatsApp
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-slate-100 text-slate-900 px-10 py-5 rounded-full text-[15px] font-black uppercase tracking-widest hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-100"
              >
                <MapPin size={20} />
                Como chegar
              </a>
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl z-10 border-[12px] border-white">
              <img
                src={heroOpticsStore}
                alt="Óticas Silvia Interior"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -z-0" />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-yellow-400 rounded-full blur-[100px] opacity-20 -z-0" />
          </motion.div>
        </div>
      </section>

      {/* --- Prescription CTA --- */}
      <motion.section
        className="py-24"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6">
          <div className="bg-slate-900 rounded-[50px] overflow-hidden shadow-3xl">
            <div className="flex flex-col lg:flex-row">
              <div className="flex-1 p-12 md:p-20 flex flex-col justify-center">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-none">
                  Está com sua<br />
                  <span className="text-blue-500">receita?</span>
                </h2>
                <p className="text-slate-400 text-xl mb-12 leading-relaxed">
                  Não deixe para depois. Traga sua receita e conte com nossa consultoria especializada para escolher as lentes ideais para seu dia a dia.
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Estou com minha receita e gostaria de fazer um orçamento.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-10 py-5 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-all w-fit"
                >
                  <MessageCircle size={24} />
                  Enviar receita agora
                </a>
              </div>
              <motion.div
                className="flex-1 min-h-[400px]"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={prescriptionGlasses}
                  alt="Óculos de Grau Premium"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* --- Sobre / Nossa História Section --- */}
      <section id="sobre" className="py-28 bg-white scroll-mt-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl border-8 border-slate-50">
                <img
                  src={heroOpticsStore}
                  alt="Interior da Óticas Silvia em Ibirarema"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300 mb-1">Ibirarema / SP</p>
                  <p className="text-xl font-black tracking-tight">Atendimento humano e tradição no cuidado visual.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-7 lg:pl-6"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-blue-600" />
                <span className="text-blue-600 font-black tracking-[0.2em] text-xs uppercase">Sobre a Óticas Silvia</span>
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.02]">
                Nossa história é cuidar do seu <span className="italic text-blue-600">olhar</span>.
              </h2>

              <div className="space-y-5 text-slate-600 text-lg leading-relaxed mb-10">
                <p>
                  A <strong className="text-slate-900">Óticas Silvia</strong> nasceu em Ibirarema com o propósito de oferecer às famílias da nossa cidade um atendimento próximo, acolhedor e verdadeiramente comprometido com a saúde dos olhos.
                </p>
                <p>
                  Acreditamos que enxergar bem transforma o dia a dia. Por isso, unimos exames de vista realizados por <strong className="text-slate-900">optometristas capacitados</strong>, montagem própria e uma seleção cuidadosa de armações e lentes que equilibram conforto, durabilidade e estilo pessoal.
                </p>
                <p>
                  Cada cliente é recebido pelo nome e acompanhado em cada detalhe — desde a leitura da receita até o ajuste final da armação — porque cuidar da sua visão também é cuidar de você.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100 mb-10">
                <div>
                  <h3 className="text-base font-black text-slate-900 uppercase tracking-tight mb-1">Atendimento próximo</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Orientação personalizada para sua necessidade visual e formato de rosto.</p>
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 uppercase tracking-tight mb-1">Variedade e estilo</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Armações modernas e clássicas de marcas selecionadas.</p>
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 uppercase tracking-tight mb-1">Preços competitivos</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Opções completas e acessíveis que cabem no seu orçamento.</p>
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 uppercase tracking-tight mb-1">Cuidado contínuo</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">Garantia, ajustes e manutenção sempre à sua disposição na loja.</p>
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Gostaria de conhecer a Óticas Silvia e agendar uma visita.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#0038A8] text-white px-9 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-blue-800 transition-all shadow-xl shadow-blue-200"
              >
                <MessageCircle size={20} />
                Visite nossa loja
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Products Section --- */}
      <section id="produtos" className="py-32 scroll-mt-24">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Nossas Coleções"
            subtitle="Curadoria exclusiva de armações e lentes de alta performance."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { id: 'grau', title: 'Óculos de Grau', img: prescriptionGlasses, text: 'Design e precisão técnica.' },
              { id: 'sol', title: 'Óculos de Sol', img: sunglassesLifestyle, text: 'Proteção UV com estilo.' },
              { id: 'lentes', title: 'Lentes Premium', img: contactLensesCare, text: 'Tecnologia para sua visão.' },
            ].map((prod, idx) => (
              <motion.div
                key={prod.id}
                id={prod.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.8 }}
                whileHover={{ y: -15 }}
                className="group relative bg-white rounded-[40px] p-4 shadow-xl shadow-slate-100 border border-slate-50 transition-all"
              >
                <div className="aspect-[4/5] rounded-[32px] overflow-hidden mb-8">
                  <img
                    src={prod.img}
                    alt={prod.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="px-6 pb-6 text-center">
                  <h3 className="text-2xl font-black mb-2 uppercase tracking-tighter">{prod.title}</h3>
                  <p className="text-slate-500 mb-8 font-medium">{prod.text}</p>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Gostaria de ver modelos de ${prod.title}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 font-black text-sm uppercase tracking-widest border-b-2 border-blue-600 pb-1"
                  >
                    Ver Coleção <ChevronRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Parallax Section --- */}
      <ParallaxSection />

      {/* --- Customer Showcase Section --- */}
      <section id="clientes" className="py-32 bg-slate-900 text-white overflow-hidden scroll-mt-24">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Nossos Clientes"
            subtitle="Quem usa Óticas Silvia, enxerga o futuro com outros olhos."
            light
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {CUSTOMER_PHOTOS.map((src, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="aspect-square rounded-[30px] md:rounded-[40px] overflow-hidden border-4 border-white/10 group relative"
              >
                <img
                  src={src}
                  alt={`Cliente Silvia ${idx + 1}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-20 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-blue-200 mb-8 max-w-lg mx-auto font-medium">
              Faça como centenas de clientes satisfeitos em Ibirarema. Escolha quem entende de visão.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-all"
            >
              <Instagram size={24} />
              Ver mais no Instagram
            </a>
          </motion.div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl border-4 border-slate-50">
                <img
                  src={eyeExamRoom}
                  alt="Exame de Vista"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl border-4 border-slate-50">
                <img
                  src={heroOpticsStore}
                  alt="Loja Silvia"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            <motion.div
              className="mt-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px w-10 bg-blue-600" />
                <span className="text-blue-600 font-black tracking-[0.2em] text-xs uppercase">Excelência Técnica</span>
                <div className="h-px w-10 bg-blue-600" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-10 tracking-tighter leading-tight">
                Precisão total no seu <span className="italic text-blue-600">olhar</span>.
              </h2>
              <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 mb-8 max-w-2xl mx-auto text-left">
                <p className="text-blue-900 font-black text-sm uppercase tracking-widest mb-3">Atenção</p>
                <p className="text-blue-800 font-medium leading-relaxed">
                  Nossos exames de vista são realizados por <span className="font-black underline">optometristas capacitados</span>, garantindo uma avaliação técnica e precisa da sua saúde visual.
                </p>
              </div>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-2xl mx-auto text-left">
                Utilizamos equipamentos de última geração e processos certificados para garantir que cada par de óculos seja uma obra-prima de conforto.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12 text-left">
                {SERVICES.map((s, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center justify-start gap-3 rounded-2xl bg-slate-50 px-4 py-4 text-left group hover:bg-blue-50 transition-colors"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-300 group-hover:bg-blue-600 transition-colors shrink-0" />
                    <span className="font-bold text-slate-700 text-xs uppercase tracking-widest leading-snug">{s.name}</span>
                  </motion.div>
                ))}
              </div>
              <motion.a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block bg-[#0038A8] text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:bg-blue-800 transition-all shadow-xl shadow-blue-200"
              >
                Agendar Horário
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Offers Section --- */}
      <section id="ofertas" className="py-32 bg-slate-50 relative overflow-hidden scroll-mt-24">
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading title="Oportunidades" subtitle="Condições exclusivas para você renovar seu estilo." />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {OFFERS.filter(o => o.active).map((offer, idx) => (
              <motion.div
                key={offer.id}
                className="bg-white p-12 rounded-[50px] shadow-2xl shadow-slate-200 group hover:bg-blue-600 transition-all duration-500 border border-white"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="p-4 bg-blue-50 rounded-2xl group-hover:bg-blue-500 transition-colors">
                    <CheckCircle2 size={32} className="text-blue-600 group-hover:text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-black mb-4 group-hover:text-white transition-colors uppercase tracking-tighter">{offer.title}</h3>
                <p className="text-slate-500 text-lg mb-10 group-hover:text-blue-100 transition-colors leading-relaxed">{offer.description}</p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Quero aproveitar a oferta: ${offer.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white group-hover:bg-white group-hover:text-blue-600 px-8 py-4 rounded-full font-black uppercase tracking-widest transition-all inline-block shadow-xl"
                >
                  Aproveitar
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contato" className="py-32 bg-white scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter leading-none">Ibirarema<br /><span className="text-blue-600 italic">nosso lar.</span></h2>

              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-400 mb-1">Localização</h4>
                    <p className="text-lg font-bold text-slate-800 leading-tight">{ADDRESS}</p>
                    <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-bold text-xs uppercase tracking-widest mt-2 inline-block border-b-2 border-blue-600">Ver no Google Maps</a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-400 mb-1">Horários</h4>
                    <p className="text-lg font-bold text-slate-800">Seg a Sex: 08:00 – 18:00</p>
                    <p className="text-lg font-bold text-slate-800">Sábado: 08:00 – 12:00</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
                    <MessageCircle size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-400 mb-1">WhatsApp</h4>
                    <p className="text-lg font-bold text-slate-800">(14) 99849-9841</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-16 border-t border-slate-100">
                <h4 className="font-black uppercase tracking-widest text-[10px] text-slate-400 mb-6">Grifes Disponíveis</h4>
                <div className="flex flex-wrap gap-x-8 gap-y-4">
                  {BRANDS.map(b => (
                    <span key={b} className="text-xl font-black text-slate-300 uppercase tracking-tighter hover:text-blue-600 transition-colors cursor-default">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-slate-50 p-12 md:p-16 rounded-[60px] shadow-3xl border border-white">
                <h3 className="text-3xl font-black mb-10 tracking-tighter uppercase">Fale Conosco</h3>
                {formSubmitted ? (
                  <div className="bg-white p-8 rounded-3xl border border-blue-100 text-center space-y-6">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 size={32} />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-900 mb-2">Mensagem pronta!</h4>
                      <p className="text-slate-600">
                        Para atendimento imediato com nossa equipe, clique abaixo para enviar sua mensagem diretamente pelo WhatsApp.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <a
                        href={whatsappContactUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#25D366] text-white py-5 rounded-3xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:brightness-95 transition-all"
                      >
                        <MessageCircle size={20} />
                        Enviar no WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({ name: '', phone: '', message: '' });
                        }}
                        className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-800 py-2"
                      >
                        Enviar outra mensagem
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="space-y-8" onSubmit={handleFormSubmit}>
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-2">Nome</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Seu nome completo"
                        className="w-full bg-white px-6 py-5 rounded-3xl outline-none focus:ring-4 focus:ring-blue-100 transition-all font-bold text-slate-900 border border-slate-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="contact-phone" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-2">Celular</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(14) 99999-9999"
                        className="w-full bg-white px-6 py-5 rounded-3xl outline-none focus:ring-4 focus:ring-blue-100 transition-all font-bold text-slate-900 border border-slate-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="contact-message" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-2">Mensagem</label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Como podemos ajudar você?"
                        className="w-full bg-white px-6 py-5 rounded-3xl outline-none focus:ring-4 focus:ring-blue-100 transition-all font-bold text-slate-900 border border-slate-100 resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#0038A8] text-white py-6 rounded-3xl font-black uppercase tracking-widest shadow-2xl shadow-blue-200 hover:scale-[1.02] transition-all cursor-pointer"
                    >
                      Enviar Mensagem
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-slate-950 py-24 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
            {/* Brand & Social */}
            <div className="lg:col-span-2">
              <Logo className="h-12 mb-8" light />
              <p className="text-slate-400 text-lg leading-relaxed max-w-sm mb-10">
                Sua visão é nossa prioridade. Oferecemos tecnologia, estilo e atendimento humano em Ibirarema.
              </p>
              <div className="flex gap-4">
                <a href={INSTAGRAM_URL} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all border border-white/10 group">
                  <Instagram size={20} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#25D366] transition-all border border-white/10 group">
                  <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-black uppercase tracking-widest text-xs mb-8 text-blue-500">Navegação</h4>
              <nav className="flex flex-col gap-4">
                {NAVIGATION_LINKS.map(link => (
                  <a key={link.name} href={link.href} className="text-slate-300 hover:text-white font-bold text-sm uppercase tracking-tighter transition-colors">
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            {/* Info */}
            <div>
              <h4 className="font-black uppercase tracking-widest text-xs mb-8 text-blue-500">Ibirarema</h4>
              <div className="text-slate-300 text-sm leading-relaxed space-y-4">
                <p className="font-bold text-white uppercase tracking-tighter">Matriz</p>
                <p>{ADDRESS}</p>
                <p className="font-bold text-white uppercase tracking-tighter pt-4">Contato</p>
                <p>(14) 99849-9841</p>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col items-center justify-center gap-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              <p>© {new Date().getFullYear()} Óticas Silvia. Todos os direitos reservados.</p>
              <div className="flex gap-10">
                <a href="#" className="hover:text-white transition-colors">Privacidade</a>
                <a href="#" className="hover:text-white transition-colors">Termos</a>
              </div>
            </div>
            <a
              href="https://wa.me/5514996875174"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar com rdswebsites no WhatsApp"
              className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
            >
              rdswebsites.com.br
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}



