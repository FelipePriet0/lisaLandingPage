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
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div className="bg-white/80 backdrop-blur-xl border border-white/20 rounded-full px-4 md:px-6 py-3 flex items-center justify-between shadow-sm w-full max-w-[1200px]">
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
          <Button className="hidden md:flex rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium px-6 transition-transform active:scale-95">
            Começar Agora
          </Button>
          <button className="md:hidden text-foreground p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 bg-background border border-border rounded-3xl p-6 flex flex-col gap-4 md:hidden shadow-2xl animate-in slide-in-from-top-4 z-50">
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
          <Button className="rounded-full bg-foreground text-background hover:bg-foreground/90 w-full h-12 text-lg">
            Começar Agora
          </Button>
        </div>
      )}
    </nav>
  );
};

// --- Workflow Components ---

const Connector = ({ delay = 0, label = "" }: { delay?: number; label?: string }) => (
  <div className="flex items-start gap-4 py-1 h-[48px]">
    <motion.div 
      initial={{ height: 0 }}
      animate={{ height: 48 }}
      transition={{ delay, duration: 0.8 }}
      className="w-[2px] relative overflow-hidden bg-gradient-to-b from-primary/10 to-primary/50 ml-6"
    >
      <motion.div 
        animate={{ top: ["-100%", "100%"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 w-full h-12 bg-primary"
      />
    </motion.div>
    
    {label && (
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: delay + 0.4 }}
        className="mt-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border border-border text-[10px] font-semibold tracking-wide text-muted-foreground flex items-center gap-1.5 uppercase"
      >
        {label === "Recebendo..." && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
        {label === "⚡ Processando" && <Zap className="w-3 h-3 text-secondary fill-current" />}
        {label === "✓ Confirmado" && <CheckCircle className="w-3 h-3 text-green-500" />}
        {label}
      </motion.div>
    )}
  </div>
);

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
    <section className="relative pt-32 pb-12 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center bg-background bg-noise">
      {/* Decorative Gradient Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-primary/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-secondary/10 rounded-full blur-[60px] md:blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-[1400px] px-6 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[50%_50%] gap-12 lg:gap-24 items-center">
          
          {/* COLUMN 1 - Editorial Content */}
          <div className="relative order-2 lg:order-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex justify-center lg:justify-start">
                <Badge variant="outline" className="mb-6 px-4 py-1.5 rounded-full border-primary/20 bg-primary/5 text-primary text-sm font-medium tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 mr-2 inline-block" />
                  Inteligência Artificial para Profissionais
                </Badge>
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-8xl font-primary font-normal leading-[0.95] tracking-tight text-foreground mb-6 md:mb-8">
                Sua agenda,<br />
                <span className="italic text-primary">automatizada</span><br />
                com classe.
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground font-secondary leading-relaxed max-w-[520px] mb-8 md:mb-10 text-balance mx-auto lg:mx-0">
                A Lisa atende seus clientes no WhatsApp e Instagram 24/7, garantindo que você nunca perca um agendamento.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Button size="lg" className="rounded-full bg-primary hover:bg-primary-hover text-white px-10 h-14 md:h-16 text-lg font-medium shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-1 w-full sm:w-auto">
                  Começar Grátis
                </Button>
                <Button variant="ghost" size="lg" className="rounded-full text-foreground hover:bg-muted px-8 h-14 md:h-16 text-lg font-medium group w-full sm:w-auto">
                  Ver Demonstração <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className="mt-8 md:mt-12 flex items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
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
          <div className="relative flex flex-col items-center order-1 lg:order-2 scale-90 sm:scale-100">
            
            {/* Scattered Messages */}
            <div className="w-full h-[240px] md:h-[280px] relative mb-2 flex justify-center">
              {/* Dynamic Curved SVG Lines - Visible on desktop/tablet, simplified or hidden on smallest mobile if cluttered */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible hidden sm:block" viewBox="0 0 400 280" preserveAspectRatio="none">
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
                  pos: "left-0 sm:left-0 top-[80px]",
                  mobilePos: "left-[5%] top-[80px]",
                  delay: 0.2,
                  connectorLabel: "Aguardando"
                },
                { 
                  icon: <MessageCircle className="w-5 h-5 text-white fill-current" />,
                  bgIcon: "bg-[#0084FF]",
                  text: "Tem horário livre?", 
                  time: "5min",
                  status: false,
                  pos: "right-0 sm:right-0 top-[80px]",
                  mobilePos: "right-[5%] top-[80px]",
                  delay: 0.4,
                  connectorLabel: "Processando"
                },
              ].map((msg, i) => (
                <div key={i} className={`absolute ${i === 0 ? msg.pos : i === 1 ? 'left-[-10px] sm:left-0 top-[80px]' : 'right-[-10px] sm:right-0 top-[80px]'} z-20 flex flex-col items-center w-[180px] sm:w-[220px]`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.2 + msg.delay, type: "spring" }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="w-full flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-[#111111] rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden group cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${msg.bgIcon} flex items-center justify-center shadow-lg flex-shrink-0`}>
                      {msg.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs sm:text-sm font-medium truncate">{msg.text}</p>
                      <p className="text-white/40 text-[9px] sm:text-[10px] mt-0.5">{msg.time}</p>
                    </div>
                    {msg.status && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)] flex-shrink-0" />}
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 + msg.delay }}
                    className="mt-2 bg-white/80 backdrop-blur text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded border border-gray-200 uppercase tracking-widest text-gray-500"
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
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary to-primary-hover rounded-2xl rotate-3 flex items-center justify-center shadow-[0_20px_50px_rgba(157,78,221,0.4)] border border-white/20 relative z-10">
                      <span className="text-3xl sm:text-4xl font-primary italic text-white font-bold">L</span>
                    </div>
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 backdrop-blur text-white text-[9px] sm:text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-white/10">
                      AI Core Active
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showBlock2 && (
                 <div className="h-12 sm:h-16 w-[2px] bg-gradient-to-b from-primary/50 to-transparent relative overflow-hidden mb-2">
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
                  className="w-full max-w-[380px] bg-white rounded-3xl p-1 shadow-2xl border border-gray-100 relative z-20"
                >
                  <div className="bg-muted/50 rounded-[20px] p-4 sm:p-6 space-y-4 sm:space-y-6">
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
                    <div className="space-y-3 sm:space-y-4">
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2.5 }}
                        className="bg-white p-3 sm:p-4 rounded-2xl rounded-tl-sm text-xs sm:text-sm shadow-sm border border-gray-100"
                      >
                        <p className="text-gray-600">Olá! Vi que você tem interesse. Temos uma vaga amanhã às 14h.</p>
                      </motion.div>

                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 3.0 }}
                        className="bg-foreground text-background p-3 sm:p-4 rounded-2xl rounded-tr-sm text-xs sm:text-sm self-end ml-auto max-w-[90%] sm:max-w-[85%]"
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
                          <div className="bg-white rounded-xl p-3 sm:p-4 border-l-4 border-primary shadow-sm flex items-center justify-between">
                            <div>
                              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Novo Agendamento</p>
                              <p className="text-sm sm:text-base font-bold text-foreground">Design de Unhas</p>
                              <p className="text-xs sm:text-sm text-gray-500">Amanhã, 14:00 • Mariana S.</p>
                            </div>
                            <div className="h-8 w-8 sm:h-10 sm:w-10 bg-green-50 rounded-full flex items-center justify-center">
                              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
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

// --- Features Section (Bento Grid) ---
const Features = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="mb-12 md:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-primary font-medium mb-6">
            Tudo que você precisa.<br/>
            <span className="text-muted-foreground italic">Nada que você não precise.</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
          
          {/* Bento Item 1: Large Feature */}
          <Card className="md:col-span-2 md:row-span-2 border-none shadow-none bg-white overflow-hidden relative group min-h-[400px]">
            <CardContent className="p-6 md:p-10 h-full flex flex-col justify-between relative z-10">
              <div className="space-y-4 max-w-md">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl md:text-3xl font-primary font-bold">Respostas Instantâneas</h3>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Não deixe seu cliente esperando. A Lisa responde em segundos, tira dúvidas e fecha o agendamento enquanto você trabalha.
                </p>
              </div>
              
              {/* Abstract UI Mockup */}
              <div className="absolute right-[-40px] md:right-[-20px] bottom-[-40px] md:bottom-[-20px] w-[80%] md:w-[60%] h-[70%] bg-muted rounded-tl-3xl border-t border-l border-gray-100 shadow-2xl p-6 transition-transform group-hover:translate-x-2 group-hover:translate-y-2">
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200" />
                    <div className="flex-1 h-8 rounded-lg bg-white shadow-sm" />
                  </div>
                  <div className="flex gap-2">
                     <div className="flex-1 h-16 rounded-lg bg-primary/5 border border-primary/10 ml-10" />
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20" />
                    <div className="flex-1 h-8 rounded-lg bg-primary text-white flex items-center px-3 text-xs font-medium">Agendado com sucesso!</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bento Item 2: Secondary Feature */}
          <Card className="bg-[#111] text-white border-none shadow-none md:col-span-1 md:row-span-1 overflow-hidden relative min-h-[250px]">
            <CardContent className="p-8 relative z-10">
              <Shield className="w-8 h-8 text-secondary mb-4" />
              <h3 className="text-xl font-bold font-primary mb-2">Dados Seguros</h3>
              <p className="text-white/60 text-sm">Criptografia de ponta a ponta para proteger você e seus clientes.</p>
            </CardContent>
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-full blur-[40px]" />
          </Card>

          {/* Bento Item 3: Secondary Feature */}
          <Card className="bg-secondary text-white border-none shadow-none md:col-span-1 md:row-span-1 relative overflow-hidden group min-h-[250px]">
            <CardContent className="p-8">
              <Globe className="w-8 h-8 text-white mb-4" />
              <h3 className="text-xl font-bold font-primary mb-2">Omnichannel</h3>
              <p className="text-white/80 text-sm">WhatsApp, Instagram e Facebook. Uma única central de controle.</p>
              <ArrowRight className="absolute bottom-8 right-8 w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

// --- How It Works Section (New) ---
const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-white to-[#EBF3FF] overflow-hidden">
      <div className="container mx-auto px-6 max-w-[600px] text-center">
        <h2 className="text-4xl md:text-5xl font-primary mb-12 text-foreground leading-tight">
          Quão fácil é para usar
        </h2>
        
        <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] p-4 shadow-xl border border-white/40 mb-16 relative">
          <div className="space-y-3">
             {[
               { num: 1, text: "Cadastre-se" },
               { num: 2, text: "Selecione seus serviços e valores" },
               { num: 3, text: "Deixe a Lisa trabalhar por você" },
             ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white/80 rounded-2xl p-5 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow"
                >
                   <span className="text-xl font-secondary font-medium text-foreground/40 w-8">{item.num}</span>
                   <span className="text-lg font-secondary font-medium text-foreground text-left">{item.text}</span>
                </motion.div>
             ))}
             
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.8 }}
               className="absolute -right-4 -bottom-4 bg-white rounded-full py-2 px-4 shadow-lg border border-gray-100 flex items-center gap-2 rotate-[-5deg]"
             >
                <span className="text-xs font-medium text-gray-600">Yes, we timed it.</span>
                <CheckCircle className="w-4 h-4 text-black fill-current" />
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Plans Section (New) ---
const Plans = () => {
  return (
    <section id="pricing" className="bg-[#111111] text-white py-32 rounded-t-[3rem] -mt-12 relative z-10">
      <div className="container mx-auto px-6 max-w-[800px] text-center">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="space-y-8"
         >
            <h2 className="text-5xl md:text-7xl font-primary leading-tight">
              Um plano.<br/>
              Um valor.
            </h2>
            
            <div className="py-8">
              <span className="text-8xl md:text-9xl font-primary font-light tracking-tighter block">R$79</span>
              <span className="text-xl md:text-2xl text-gray-400 font-secondary mt-2 block">,90 / mês</span>
            </div>
            
            <Button className="rounded-full bg-white text-black hover:bg-gray-200 h-16 px-12 text-lg font-bold w-full sm:w-auto min-w-[200px]">
              Cadastrar
            </Button>
            
            <p className="text-gray-500 text-sm mt-8">*Cancele quando quiser</p>
         </motion.div>
      </div>
    </section>
  );
};


// --- Testimonials Section (Masonry-ish) ---
const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <h2 className="text-4xl md:text-5xl font-primary text-center mb-12 md:mb-16">
          Quem usa, <span className="italic text-primary">não larga.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "Eu passava 2 horas por dia respondendo mensagens. Agora a Lisa faz tudo.",
              author: "Dra. Ana Paula",
              role: "Dermatologista",
              bg: "bg-muted"
            },
            {
              quote: "Meus clientes amam a rapidez. A agenda nunca esteve tão cheia.",
              author: "Carlos M.",
              role: "Barbearia Vintage",
              bg: "bg-[#111] text-white"
            },
            {
              quote: "Simplesmente funciona. Configurei em 10 minutos e pronto.",
              author: "Marina S.",
              role: "Esteticista",
              bg: "bg-primary/10"
            }
          ].map((t, i) => (
            <div key={i} className={`p-8 rounded-[2rem] ${t.bg} flex flex-col justify-between min-h-[240px] hover:-translate-y-2 transition-transform duration-300`}>
              <div className="mb-6">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 inline-block mr-1 fill-current opacity-60" />)}
              </div>
              <p className="text-lg md:text-xl font-medium leading-relaxed font-primary mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-current opacity-20" />
                <div>
                  <p className="font-bold text-sm">{t.author}</p>
                  <p className="text-xs opacity-60">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Footer ---
const Footer = () => {
  return (
    <footer className="bg-[#0A0A0B] text-white pt-16 md:pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16 md:mb-20">
          <div className="max-w-md">
            <h2 className="text-6xl md:text-8xl font-primary font-medium mb-6">Lisa.</h2>
            <p className="text-gray-400 text-lg">
              A revolução do agendamento para profissionais independentes e clínicas.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-8 md:gap-16 w-full md:w-auto">
            <div>
              <h4 className="font-bold mb-6 text-white">Plataforma</h4>
              <ul className="space-y-4 text-gray-500">
                <li className="hover:text-primary cursor-pointer transition-colors">Funcionalidades</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Integrações</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Preços</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white">Empresa</h4>
              <ul className="space-y-4 text-gray-500">
                <li className="hover:text-primary cursor-pointer transition-colors">Sobre</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Contato</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-sm text-center md:text-left">© 2024 Lisa AI Inc. San Francisco, CA.</p>
          <div className="flex gap-6 text-gray-600 text-sm">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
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
      <Features />
      <HowItWorks />
      <Plans />
      <Testimonials />
      <Footer />
    </div>
  );
}
