import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  CheckCircle, 
  ArrowRight, 
  Menu, 
  X,
  Shield,
  Zap,
  Globe,
  MessageCircle,
  Calendar,
  Clock,
  Instagram,
  Facebook,
  User,
  ChevronDown,
  Sparkles,
  TrendingUp,
  Smartphone
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Navbar Component ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <div className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-full px-6 py-3 flex items-center justify-between shadow-sm w-full max-w-[1200px]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl font-primary italic">
            L
          </div>
          <span className="font-primary font-bold text-2xl tracking-tight text-foreground">Lisa</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Funcionalidades", href: "#features" },
            { label: "Como Usar", href: "#how-it-works" },
            { label: "Preços", href: "#pricing" }
          ].map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button className="rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium px-6 transition-transform active:scale-95">
            Começar Agora
          </Button>
          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-24 left-4 right-4 bg-background border border-border rounded-3xl p-6 flex flex-col gap-4 md:hidden shadow-2xl animate-in slide-in-from-top-4 z-50">
          {[
            { label: "Funcionalidades", href: "#features" },
            { label: "Como Usar", href: "#how-it-works" },
            { label: "Preços", href: "#pricing" }
          ].map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-lg font-medium hover:text-primary py-2"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="h-px bg-border my-2" />
          <Button className="rounded-full bg-foreground text-background hover:bg-foreground/90 w-full">
            Começar Agora
          </Button>
        </div>
      )}
    </nav>
  );
};

// --- Hero Section ---
const Hero = () => {
  const [showBlock2, setShowBlock2] = useState(false);
  const [showBlock3, setShowBlock3] = useState(false);
  const [showBlock4, setShowBlock4] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowBlock2(true), 1200);
    const t2 = setTimeout(() => setShowBlock3(true), 2000);
    const t3 = setTimeout(() => setShowBlock4(true), 4000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center bg-background bg-noise">
      {/* Decorative Gradient Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-[1400px] px-6 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-[50%_50%] gap-16 lg:gap-24 items-center">
          
          {/* COLUMN 1 - Editorial Content */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="outline" className="mb-6 px-4 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary text-sm font-medium tracking-wide">
                <Sparkles className="w-3.5 h-3.5 mr-2 inline-block" />
                Inteligência Artificial para Profissionais
              </Badge>
              
              <h1 className="text-6xl md:text-8xl font-primary font-normal leading-[0.95] tracking-tight text-foreground mb-8">
                Sua agenda,<br />
                <span className="italic text-primary">automatizada</span><br />
                com classe.
              </h1>
              
              <p className="text-xl text-muted-foreground font-secondary leading-relaxed max-w-[520px] mb-10 text-balance">
                A Lisa atende seus clientes no WhatsApp e Instagram 24/7, garantindo que você nunca perca um agendamento.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg" className="rounded-full bg-primary hover:bg-primary-hover text-white px-10 h-16 text-lg font-medium shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-1">
                  Começar Grátis
                </Button>
                <Button variant="ghost" size="lg" className="rounded-full text-foreground hover:bg-muted px-8 h-16 text-lg font-medium group">
                  Ver Demonstração <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <p>Usado por <strong className="text-foreground">2,000+</strong> profissionais.</p>
              </div>
            </motion.div>
          </div>

          {/* COLUMN 2 - Interactive Visual */}
          <div className="relative flex flex-col items-center">
            
            {/* Scattered Messages */}
            <div className="w-full h-[280px] relative mb-2">
              {/* Dynamic Curved SVG Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" viewBox="0 0 400 280" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                
                {/* Paths with animated stroke dasharray */}
                <motion.path 
                  d="M200,60 C200,120 200,180 200,280"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
                <motion.path 
                  d="M60,120 C100,120 180,180 200,280"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
                />
                <motion.path 
                  d="M340,120 C300,120 220,180 200,280"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.5, delay: 0.6, ease: "easeInOut" }}
                />

                {/* Flowing Dots */}
                {[
                  { path: "M200,60 C200,120 200,180 200,280", delay: 0, dur: 3 },
                  { path: "M60,120 C100,120 180,180 200,280", delay: 1, dur: 3.5 },
                  { path: "M340,120 C300,120 220,180 200,280", delay: 2, dur: 3.2 }
                ].map((p, i) => (
                  <circle key={i} r="4" fill="var(--primary)">
                    <animateMotion 
                      dur={`${p.dur}s`}
                      repeatCount="indefinite"
                      path={p.path}
                      begin={`${p.delay}s`}
                    />
                  </circle>
                ))}
              </svg>

              {[
                { 
                  icon: <MessageCircle className="w-5 h-5 text-white fill-current" />,
                  bgIcon: "bg-[#25D366]",
                  text: "Quero agendar...", 
                  time: "Agora",
                  status: true,
                  pos: "left-[50%] -translate-x-1/2 top-0",
                  delay: 0,
                  connectorLabel: "Recebendo..."
                },
                { 
                  icon: <Instagram className="w-5 h-5 text-white" />,
                  bgIcon: "bg-gradient-to-tr from-[#f09433] to-[#bc1888]",
                  text: "Valor da unha? 💅", 
                  time: "2min",
                  status: false,
                  pos: "left-0 top-[80px]",
                  delay: 0.2,
                  connectorLabel: "Aguardando"
                },
                { 
                  icon: <MessageCircle className="w-5 h-5 text-white fill-current" />,
                  bgIcon: "bg-[#0084FF]",
                  text: "Tem horário livre?", 
                  time: "5min",
                  status: false,
                  pos: "right-0 top-[80px]",
                  delay: 0.4,
                  connectorLabel: "Processando"
                },
              ].map((msg, i) => (
                <div key={i} className={`absolute ${msg.pos} z-20 flex flex-col items-center w-[220px]`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.2 + msg.delay, type: "spring" }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="w-full flex items-center gap-3 p-4 bg-[#111111] rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden group cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className={`w-10 h-10 rounded-full ${msg.bgIcon} flex items-center justify-center shadow-lg`}>
                      {msg.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{msg.text}</p>
                      <p className="text-white/40 text-[10px] mt-0.5">{msg.time}</p>
                    </div>
                    {msg.status && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />}
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 + msg.delay }}
                    className="mt-2 bg-white/80 backdrop-blur text-[10px] font-bold px-2 py-0.5 rounded border border-gray-200 uppercase tracking-widest text-gray-500"
                  >
                    {msg.connectorLabel}
                  </motion.div>
                </div>
              ))}
            </div>

            {/* BLOCK 2 - Lisa Hub (Central Intelligence) */}
            <AnimatePresence>
              {showBlock2 && (
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="relative z-30 mb-8"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/30 blur-[60px] animate-pulse" />
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-hover rounded-2xl rotate-3 flex items-center justify-center shadow-[0_20px_50px_rgba(157,78,221,0.4)] border border-white/20 relative z-10">
                      <span className="text-4xl font-primary italic text-white font-bold">L</span>
                    </div>
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-white/10">
                      AI Core Active
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showBlock2 && (
                 <div className="h-16 w-[2px] bg-gradient-to-b from-primary/50 to-transparent relative overflow-hidden mb-2">
                    <motion.div 
                      className="w-full h-1/2 bg-primary absolute top-0"
                      animate={{ top: ['-100%', '100%'] }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                 </div>
              )}
            </AnimatePresence>

            {/* BLOCK 3 - Chat & Agenda (Combined into a sleek Stack) */}
            <AnimatePresence>
              {showBlock3 && (
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", damping: 20 }}
                  className="w-[380px] bg-white rounded-3xl p-1 shadow-2xl border border-gray-100 relative z-20"
                >
                  <div className="bg-muted/50 rounded-[20px] p-6 space-y-6">
                    {/* Chat Header */}
                    <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Assistente</p>
                          <p className="text-sm font-bold text-foreground">Confirmando Horário</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Online</Badge>
                    </div>

                    {/* Chat Bubbles */}
                    <div className="space-y-4">
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2.5 }}
                        className="bg-white p-4 rounded-2xl rounded-tl-sm text-sm shadow-sm border border-gray-100"
                      >
                        <p className="text-gray-600">Olá! Vi que você tem interesse. Temos uma vaga amanhã às 14h.</p>
                      </motion.div>

                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 3.0 }}
                        className="bg-foreground text-background p-4 rounded-2xl rounded-tr-sm text-sm self-end ml-auto max-w-[85%]"
                      >
                        <p>Perfeito! Pode confirmar por favor.</p>
                      </motion.div>
                    </div>

                    {/* Agenda Snippet */}
                    <AnimatePresence>
                      {showBlock4 && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          transition={{ delay: 0.5 }}
                          className="pt-4 border-t border-gray-200 overflow-hidden"
                        >
                          <div className="bg-white rounded-xl p-4 border-l-4 border-primary shadow-sm flex items-center justify-between">
                            <div>
                              <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Novo Agendamento</p>
                              <p className="font-bold text-foreground">Design de Unhas</p>
                              <p className="text-sm text-gray-500">Amanhã, 14:00 • Mariana S.</p>
                            </div>
                            <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
};

// --- SECTION 1 - "TUDO RESOLVIDO" ---
const ReassuranceSection = () => {
  return (
    <section className="relative min-h-[80vh] grid md:grid-cols-[40%_60%] overflow-hidden">
      {/* Left Column - Dark Content */}
      <div className="bg-[#18181B] text-white p-12 md:p-20 flex flex-col justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-primary leading-[1.1] mb-8">
            <span className="block opacity-0 animate-in fade-in slide-in-from-left duration-700 delay-100 fill-mode-forwards">Tudo resolvido.</span>
            <span className="block opacity-0 animate-in fade-in slide-in-from-left duration-700 delay-300 fill-mode-forwards">Todo mundo agendado.</span>
            <span className="block opacity-0 animate-in fade-in slide-in-from-left duration-700 delay-500 fill-mode-forwards text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Você mais livre.</span>
          </h2>
          <p className="text-lg text-white/60 font-secondary max-w-[350px]">
            A Lisa mantém você informado sem interromper seu trabalho.
          </p>
        </motion.div>
      </div>

      {/* Right Column - Warm Visuals */}
      <div className="relative bg-[radial-gradient(ellipse_at_center,_#FFF5EE_0%,_#FFE5D9_50%,_#FFDDD0_100%)] h-full min-h-[500px] overflow-hidden">
        
        {/* Decorative Particles */}
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute rounded-full opacity-10 bg-primary" 
               style={{ 
                 width: Math.random() * 50 + 20, 
                 height: Math.random() * 50 + 20, 
                 top: `${Math.random() * 100}%`, 
                 left: `${Math.random() * 100}%` 
               }} 
          />
        ))}

        {/* Card 1 - Top Right */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: -2 }}
          whileInView={{ opacity: 1, x: 0, rotate: -2 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          animate={{ y: [0, 5, 0] }}
          viewport={{ once: true }}
          className="absolute top-[15%] right-[10%] bg-white rounded-2xl p-4 md:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.08)] max-w-[280px] z-30"
        >
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-[#FFB8D0] flex items-center justify-center flex-shrink-0">
               <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">LISA</p>
              <p className="text-sm font-medium text-dark leading-tight">Já cuidei disso</p>
            </div>
            <div className="ml-auto">
              <CheckCircle className="w-4 h-4 text-green-500" />
            </div>
          </div>
        </motion.div>

        {/* Card 2 - Center */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: 1 }}
          whileInView={{ opacity: 1, x: 0, rotate: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          animate={{ y: [0, -5, 0] }}
          // transition={{ repeat: Infinity, duration: 5 }} // Conflict in animate prop, simplifying
          viewport={{ once: true }}
          className="absolute top-[40%] right-[25%] bg-white rounded-2xl p-4 md:p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] max-w-[280px] z-20"
        >
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-[#FFB8D0] flex items-center justify-center flex-shrink-0">
               <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">LISA</p>
              <p className="text-sm font-medium text-dark leading-tight">Tá tudo certo 👍</p>
            </div>
             <div className="ml-auto">
              <CheckCircle className="w-4 h-4 text-green-500" />
            </div>
          </div>
        </motion.div>

        {/* Card 3 - Bottom Left */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: -1 }}
          whileInView={{ opacity: 1, x: 0, rotate: -1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          animate={{ y: [0, 6, 0] }}
          viewport={{ once: true }}
          className="absolute bottom-[20%] left-[10%] bg-white rounded-2xl p-4 md:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.08)] max-w-[320px] z-10"
        >
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-[#FFB8D0] flex items-center justify-center flex-shrink-0">
               <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">LISA</p>
              <p className="text-sm font-medium text-dark leading-tight">Pode ficar tranquila. Todo mundo respondido 😊</p>
            </div>
             <div className="ml-auto">
              <CheckCircle className="w-4 h-4 text-green-500" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

// --- SECTION 2 - "PROVA SOCIAL" ---
const Testimonials = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-primary text-center mb-16 max-w-2xl mx-auto"
        >
          Você descansa e atende, eu resolvo tudo.
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              stars: 5,
              quote: "Eu não acreditava que ia funcionar de verdade. Hoje a Lisa agenda mais que eu conseguia responder no dia todo.",
              author: "Camila R.",
              role: "Nail Designer"
            },
            {
              stars: 5,
              quote: "Finalmente consigo almoçar em paz sem ficar respondendo mensagem. A Lisa cuida de tudo certinho.",
              author: "Fernanda M.",
              role: "Esteticista"
            },
            {
              stars: 4,
              quote: "No começo estranhei, mas em uma semana já não consigo imaginar trabalhar sem. Recomendo demais!",
              author: "Juliana S.",
              role: "Designer de Sobrancelhas"
            }
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-[20px] p-8 border border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-4 text-secondary">
                  {[...Array(5)].map((_, s) => (
                     <Star key={s} className={`w-3.5 h-3.5 ${s < t.stars ? "fill-current" : "opacity-30"}`} />
                  ))}
                </div>
                <p className="text-base text-dark leading-relaxed font-secondary mb-6">"{t.quote}"</p>
              </div>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs font-bold">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-dark">{t.author}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- SECTION 3 - "COMO FUNCIONA" ---
const HowItWorks = () => {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="bg-gradient-to-b from-[#E8F4FD] via-[#D4E9F7] to-[#E0F0FA] rounded-[40px] py-24 px-6">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-primary mb-4 text-dark">Quão fácil é para usar?</h2>
            <p className="text-lg text-gray-500">Comece em menos de 3 minutos</p>
          </div>

          <div className="max-w-[450px] mx-auto space-y-4 relative">
            {/* Connecting Line */}
            <div className="absolute left-[39px] top-8 bottom-8 w-[2px] bg-gray-300/50 -z-10" />

            {[
              { num: 1, text: "Cadastre-se" },
              { num: 2, text: "Selecione seus serviços e valores" },
              { num: 3, text: "Deixe a Lisa trabalhar por você" }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-5 flex items-center gap-6 shadow-[0_4px_15px_rgba(0,0,0,0.05)]"
              >
                <span className="text-xl font-primary text-gray-400 w-8 text-center">{step.num}</span>
                <span className="text-base font-medium text-dark">{step.text}</span>
              </motion.div>
            ))}

            {/* Decorative Badge */}
            <motion.div
              initial={{ scale: 0, rotate: 0 }}
              whileInView={{ scale: 1, rotate: 5 }}
              transition={{ delay: 0.6, type: "spring" }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-4 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 rotate-[5deg] z-10"
            >
              <span className="text-sm font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Simples assim ✨</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- SECTION 4 - PRICING ---
const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-6 md:px-12 bg-white">
      <div className="bg-[#18181B] rounded-[40px] py-32 px-6 text-center text-white overflow-hidden relative">
        <div className="max-w-[500px] mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-primary mb-10 leading-[1.1]">Um plano.<br/>Um valor.</h2>
          
          <div className="mb-12">
            <h3 className="text-7xl md:text-8xl font-primary tracking-tight">R$79,90</h3>
            <span className="text-xl text-white/60 font-secondary">/mês</span>
            <p className="text-sm text-white/40 mt-2">*Cancele quando quiser</p>
          </div>

          <Button className="rounded-full bg-white text-dark hover:bg-gray-100 font-semibold px-12 py-8 text-lg shadow-[0_4px_20px_rgba(255,255,255,0.1)] transition-transform hover:-translate-y-1">
            Começar agora
          </Button>

          <div className="mt-8 flex justify-center gap-6 text-xs text-white/50">
            <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Pagamento seguro</span>
            <span>•</span>
            <span>Sem fidelidade</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- FOOTER ---
const Footer = () => {
  return (
    <footer className="bg-[#18181B] text-white pt-20 pb-12 -mt-12 relative z-0">
       <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div>
            <h2 className="text-4xl font-primary mb-2">Lisa.</h2>
            <p className="text-sm text-white/50">Sua assistente de agenda</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-sm mb-4">Produto</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="hover:text-white cursor-pointer transition-colors">Como funciona</li>
              <li className="hover:text-white cursor-pointer transition-colors">Preços</li>
              <li className="hover:text-white cursor-pointer transition-colors">FAQ</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Empresa</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="hover:text-white cursor-pointer transition-colors">Sobre nós</li>
              <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contato</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="hover:text-white cursor-pointer transition-colors">Termos de uso</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacidade</li>
              <li className="hover:text-white cursor-pointer transition-colors">Política de cookies</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">© 2024 Lisa AI Inc.</p>
          <div className="flex gap-4">
            {/* Social icons placeholder */}
            <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors">
              <Instagram className="w-4 h-4 text-white/70" />
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors">
              <Facebook className="w-4 h-4 text-white/70" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-secondary selection:bg-primary/20 overflow-x-hidden">
      <Navbar />
      <Hero />
      <ReassuranceSection />
      <Testimonials />
      <HowItWorks />
      <Pricing />
      <Footer />
    </div>
  );
}
