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

// --- MarcaTexto (Double Highlight) Component ---
// Two highlighter strokes - one on top, one on bottom
// Like someone passed a highlighter twice over the text
interface MarcaTextoProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

const MarcaTexto = ({
  children,
  color = "#B8DCF0",
  className = ""
}: MarcaTextoProps) => (
  <span className={`relative inline-block ${className}`}>
    {/* Top stroke */}
    <span
      className="absolute left-[-6px] right-[-6px] h-[40%] top-0 rounded-sm"
      style={{ backgroundColor: color }}
    />
    {/* Bottom stroke */}
    <span
      className="absolute left-[-6px] right-[-6px] h-[40%] bottom-0 rounded-sm"
      style={{ backgroundColor: color }}
    />
    {/* Text */}
    <span className="relative z-10 font-bold">{children}</span>
  </span>
);

// --- Navbar Component ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-[23px] left-1/2 -translate-x-1/2 z-[1000] w-auto max-w-[calc(100%-40px)]">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`
          bg-white/92 backdrop-blur-[12px]
          border border-black/[0.04]
          rounded-md
          pl-6 pr-2 py-2
          flex items-center justify-between gap-8
          transition-all duration-200
          ${scrolled
            ? 'shadow-[0_4px_24px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)]'
            : 'shadow-[0_2px_16px_rgba(0,0,0,0.06),0_1px_4px_rgba(0,0,0,0.04)]'
          }
        `}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 flex-shrink-0">
          <span className="font-primary font-bold text-[18px] tracking-[-0.02em] text-[#1A1A1A] lowercase">lisa</span>
        </a>
        {/* Divider between Lisa and Item 1 */}
        <div className="hidden md:block w-px h-5 bg-black/[0.08]" />

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {[
            { label: "Funcionalidades", href: "#features" },
            { label: "Como Usar", href: "#how-it-works" },
            { label: "Preços", href: "#pricing" }
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[14px] font-medium text-[#4A4A4A] hover:text-[#1A1A1A] transition-colors duration-200 px-4 py-2"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-5 bg-black/[0.08]" />

        {/* CTA Button */}
        <button className="hidden md:flex items-center gap-2 bg-foreground text-background text-[14px] font-semibold px-5 py-2.5 rounded-md hover:bg-secondary transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
          Começar Agora -&gt;
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#1A1A1A] p-2 rounded-full hover:bg-black/5 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-[12px] border border-black/[0.04] rounded-3xl p-6 flex flex-col gap-2 md:hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
          >
            {[
              { label: "Funcionalidades", href: "#features" },
              { label: "Como Usar", href: "#how-it-works" },
              { label: "Preços", href: "#pricing" }
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[16px] font-medium text-[#4A4A4A] hover:text-[#1A1A1A] py-3 px-4 rounded-xl hover:bg-black/[0.03] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="h-px bg-black/[0.06] my-2" />
            <button className="flex items-center justify-center gap-2 bg-[#1A1A1A] text-white text-[14px] font-semibold px-5 py-3 rounded-full hover:bg-[#333333] transition-all w-full">
              Começar Agora
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Animated Cloud Components ---

interface CloudProps {
  size: 'sm' | 'md' | 'lg' | 'xl';
  opacity?: number;
  blur?: number;
  top: string;
  direction: 'left' | 'right';
  duration: number;
  delay?: number;
}

const Cloud = ({ size, opacity = 0.6, blur = 0, top, direction, duration, delay = 0 }: CloudProps) => {
  const sizeMap = {
    sm: { width: 120, height: 50 },
    md: { width: 180, height: 70 },
    lg: { width: 280, height: 100 },
    xl: { width: 400, height: 150 },
  };

  const { width, height } = sizeMap[size];

  return (
    <div
      className={`cloud absolute pointer-events-none ${direction === 'right' ? 'cloud-drift-right' : 'cloud-drift-left'}`}
      style={{
        top,
        opacity,
        filter: blur > 0 ? `blur(${blur}px)` : undefined,
        '--cloud-duration': `${duration}s`,
        '--cloud-delay': `${delay}s`,
      } as React.CSSProperties}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id={`cloud-glow-${size}-${delay}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
          </filter>
        </defs>
        {/* Main cloud body - organic overlapping ellipses */}
        <g style={{ filter: 'drop-shadow(0 8px 32px rgba(255, 255, 255, 0.4))' }}>
          <ellipse cx={width * 0.3} cy={height * 0.6} rx={width * 0.25} ry={height * 0.35} fill="white" fillOpacity="0.9" />
          <ellipse cx={width * 0.5} cy={height * 0.5} rx={width * 0.3} ry={height * 0.4} fill="white" fillOpacity="0.95" />
          <ellipse cx={width * 0.7} cy={height * 0.55} rx={width * 0.25} ry={height * 0.38} fill="white" fillOpacity="0.9" />
          <ellipse cx={width * 0.4} cy={height * 0.35} rx={width * 0.2} ry={height * 0.28} fill="white" fillOpacity="0.85" />
          <ellipse cx={width * 0.6} cy={height * 0.32} rx={width * 0.18} ry={height * 0.25} fill="white" fillOpacity="0.8" />
        </g>
      </svg>
    </div>
  );
};

const AnimatedClouds = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
      {/* MIDDLE LAYER - Medium speed */}
      <div className="absolute inset-0" style={{ zIndex: 2 }}>
        <Cloud size="md" opacity={0.45} blur={1} top="35%" direction="right" duration={85} delay={5} />
        <Cloud size="lg" opacity={0.4} blur={1} top="42%" direction="left" duration={95} delay={15} />
        <Cloud size="sm" opacity={0.38} blur={2} top="50%" direction="right" duration={78} delay={30} />
      </div>

      {/* BOTTOM LAYER - Fastest, closest, sharpest - Hidden on mobile for performance */}
      <div className="absolute inset-0 hidden sm:block" style={{ zIndex: 3 }}>
        <Cloud size="xl" opacity={0.65} blur={0} top="70%" direction="right" duration={55} delay={0} />
        <Cloud size="xl" opacity={0.7} blur={0} top="78%" direction="left" duration={62} delay={10} />
        <Cloud size="lg" opacity={0.6} blur={0} top="85%" direction="right" duration={48} delay={25} />
      </div>

      {/* Mobile-only simplified bottom layer */}
      <div className="absolute inset-0 sm:hidden" style={{ zIndex: 3 }}>
        <Cloud size="lg" opacity={0.6} blur={0} top="75%" direction="right" duration={60} delay={0} />
        <Cloud size="lg" opacity={0.55} blur={0} top="85%" direction="left" duration={70} delay={15} />
      </div>
    </div>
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
    <section className="relative bg-white px-2 sm:px-3 md:px-4 pt-2 sm:pt-3 md:pt-4 pb-2 sm:pb-3 md:pb-4">
      {/* Floating Hero Card Container */}
      <div
        className="relative pt-[120px] pb-20 lg:pt-[140px] lg:pb-[80px] overflow-hidden min-h-[calc(100vh-2rem)] flex items-center rounded-[14px] sm:rounded-[18px] md:rounded-[22px] shadow-[0_25px_70px_rgba(0,0,0,0.18),0_10px_30px_rgba(0,0,0,0.12)]"
        style={{
          background: 'linear-gradient(180deg, #FFA364 0%, #FFB87D 30%, #FFD4AC 60%, #FFF0E5 85%, #FFFFFF 100%)'
        }}
      >
        {/* Animated Cloud System */}
        <AnimatedClouds />

      <div className="container mx-auto max-w-[1400px] px-6 lg:px-20 relative z-10">
        <div className="flex flex-col gap-12 lg:gap-16">
          
          {/* COLUMN 1 - Editorial Content */}
          <div className="relative text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex justify-center">
                <Badge variant="outline" className="mb-6 px-4 py-1.5 rounded-full border-white/30 bg-white/20 backdrop-blur-sm text-[#1A1A1A] text-sm font-medium tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 mr-2 inline-block" />
                  A assistente dos profissionais autônomos
                </Badge>
              </div>

              <h1 className="font-primary font-normal tracking-tight text-[#1A1A1A] mb-6 md:mb-8 max-w-4xl mx-auto">
                <span className="block text-[32px] sm:text-[48px] md:text-[72px] leading-[1.05] mb-1">Enquanto você atende.</span>
                <span className="block text-[32px] sm:text-[48px] md:text-[72px] leading-[1.05]">
                  <MarcaTexto>A Lisa responde,</MarcaTexto> tira dúvidas e fecha o agendamento.
                </span>
              </h1>

              {/* Icons moved above CTA - Centered */}
              <div className="mb-8 md:mb-10 flex items-center justify-center gap-4 text-sm text-[#4A4A4A]">
                <div className="flex -space-x-3">
                  {[12, 47, 25, 68].map((imgId, i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                      <img src={`https://i.pravatar.cc/100?img=${imgId}`} alt="User" />
                    </div>
                  ))}
                </div>
                <p>Usado por <strong className="text-[#1A1A1A]">2,000+</strong> profissionais.</p>
              </div>

              {/* CTA Button */}
              <div className="flex justify-center">
                <button className="inline-flex items-center gap-2 bg-foreground text-background text-[14px] font-semibold px-[30px] py-[18px] rounded-md hover:bg-secondary transition-all duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
                  Começar Agora -&gt;
                </button>
              </div>
            </motion.div>
          </div>

          {/* WORKFLOW - Horizontal Layout */}
          <div className="relative flex flex-row items-center justify-center gap-4 lg:gap-8 scale-90 sm:scale-100 overflow-x-auto pb-4">
            
            {/* BLOCK 1 - Scattered Messages (Horizontal) */}
            <div className="flex-shrink-0 flex flex-col items-center gap-2">
              <div className="w-[180px] sm:w-[220px] relative">
                {[
                  { 
                    icon: <MessageCircle className="w-5 h-5 text-white fill-current" />,
                    bgIcon: "bg-[#25D366]",
                    text: "Quero agendar...", 
                    time: "Agora",
                    status: true,
                    delay: 0,
                    connectorLabel: "Recebendo..."
                  },
                  { 
                    icon: <Instagram className="w-5 h-5 text-white" />,
                    bgIcon: "bg-gradient-to-tr from-[#f09433] to-[#bc1888]",
                    text: "Valor da unha? 💅", 
                    time: "2min",
                    status: false,
                    delay: 0.2,
                    connectorLabel: "Aguardando"
                  },
                  { 
                    icon: <MessageCircle className="w-5 h-5 text-white fill-current" />,
                    bgIcon: "bg-[#0084FF]",
                    text: "Tem horário livre?", 
                    time: "5min",
                    status: false,
                    delay: 0.4,
                    connectorLabel: "Processando"
                  },
                ].map((msg, i) => (
                  <div key={i} className="mb-2 last:mb-0">
                    <motion.div
                      initial={{ opacity: 0, x: -20, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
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
                      className="mt-2 bg-white/80 backdrop-blur text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded border border-gray-200 uppercase tracking-widest text-gray-500 text-center"
                    >
                      {msg.connectorLabel}
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* Horizontal Arrow/Connector */}
            <AnimatePresence>
              {showBlock2 && (
                <motion.div 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex-shrink-0"
                >
                  <div className="w-12 sm:w-16 h-[2px] bg-gradient-to-r from-primary/50 to-transparent relative overflow-hidden">
                    <motion.div 
                      className="h-full w-1/2 bg-primary absolute left-0"
                      animate={{ left: ['-100%', '100%'] }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* BLOCK 2 - Lisa Hub (Central Intelligence) */}
            <AnimatePresence>
              {showBlock2 && (
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="relative z-30 flex-shrink-0"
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

            {/* Horizontal Arrow/Connector */}
            <AnimatePresence>
              {showBlock2 && (
                <motion.div 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex-shrink-0"
                >
                  <div className="w-12 sm:w-16 h-[2px] bg-gradient-to-r from-primary/50 to-transparent relative overflow-hidden">
                    <motion.div 
                      className="h-full w-1/2 bg-primary absolute left-0"
                      animate={{ left: ['-100%', '100%'] }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* BLOCK 3 - Chat & Agenda */}
            <AnimatePresence>
              {showBlock3 && (
                <motion.div 
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: "spring", damping: 20 }}
                  className="w-full max-w-[380px] bg-white rounded-3xl p-1 shadow-2xl border border-gray-100 relative z-20 flex-shrink-0"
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
      </div>
    </section>
  );
};

// --- Target Audience Carousel Section ---
const TargetAudienceCarousel = () => {
  const professions = [
    {
      name: "Manicure / Nail Designer",
      icon: Sparkles,
      color: "#FF6B9D",
      description: "Design de unhas, nail art, alongamentos"
    },
    {
      name: "Designer de Sobrancelhas",
      icon: Star,
      color: "#4ECDC4",
      description: "Design, micropigmentação, henna"
    },
    {
      name: "Lash Designer",
      icon: Sparkles,
      color: "#DDA0DD",
      description: "Extensão de cílios, lifting, volume"
    },
    {
      name: "Esteticista",
      icon: Shield,
      color: "#96CEB4",
      description: "Limpeza de pele, massagens, tratamentos faciais e corporais"
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1200px] mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-primary font-medium text-center text-foreground"
        >
          <MarcaTexto>Se você é</MarcaTexto>
        </motion.h2>
      </div>

      {/* Carousel Container */}
      <div className="relative w-full">
        {/* Left fade mask */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        {/* Right fade mask */}
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track */}
        <div className="flex gap-6 animate-carousel-scroll w-fit py-8">
          {/* Duplicate array for seamless loop */}
          {[...professions, ...professions].map((profession, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % professions.length) * 0.1 }}
              className="flex-shrink-0 w-[260px] sm:w-[280px] h-[340px] sm:h-[360px] rounded-2xl overflow-hidden bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow duration-300"
            >
              {/* Card Header */}
              <div
                className="h-[35%] p-5 flex justify-between items-start"
                style={{ backgroundColor: profession.color }}
              >
                <span className="text-xl font-primary font-semibold text-[#1A1A1A]">
                  {profession.name}
                </span>
                <profession.icon className="w-6 h-6 text-[#1A1A1A]" />
              </div>

              {/* Card Content */}
              <div className="h-[65%] p-5 bg-white flex flex-col justify-between">
                <div className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {profession.description}
                  </p>

                  {/* Mock UI Preview */}
                  <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted" />
                      <div className="space-y-1.5 flex-1">
                        <div className="h-2.5 bg-muted rounded-full w-3/4" />
                        <div className="h-2 bg-muted rounded-full w-1/2" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-8 bg-muted rounded-lg flex-1" />
                      <div className="h-8 bg-muted rounded-lg flex-1" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Agendamento automático</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className="container mx-auto px-6 max-w-[1200px] mt-12">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-3xl sm:text-4xl md:text-5xl font-primary font-medium text-center text-secondary"
        >
          A lisa é para você
        </motion.h3>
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
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-primary font-medium mb-6 text-center">
            Tudo resolvido. <span className="text-secondary">Todo mundo agendado.</span><br />
            Você mais livre
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
          
          {/* Bento Item 1: Large Feature - Respostas Instantâneas */}
          <Card className="md:col-span-2 md:row-span-2 border-none shadow-none bg-white overflow-hidden relative group min-h-[400px]">
            <CardContent className="p-6 md:p-10 h-full flex flex-col justify-between relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                {/* Left Side - Respostas Instantâneas */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-primary" style={{ backgroundColor: '#FFA364' }}>
                      <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-primary font-bold">Respostas Instantâneas</h3>
                  </div>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-semibold">
                    Não deixe seu cliente esperando.
                  </p>
                  
                  {/* Interactive Map Visual - Based on JSON Design */}
                  <div className="relative w-full h-[200px] md:h-[250px] bg-secondary/10 rounded-2xl overflow-hidden mt-4">
                {/* Grid Overlay SVG */}
                <svg className="absolute inset-0 w-full h-full opacity-50 pointer-events-none" viewBox="0 0 400 500">
                  <defs>
                    <pattern id="grid-map" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-map)" />
                  {/* Curved meridian lines */}
                  <path d="M 80 0 Q 100 125 80 250 Q 100 375 80 500" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <path d="M 160 0 Q 180 125 160 250 Q 180 375 160 500" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <path d="M 240 0 Q 260 125 240 250 Q 260 375 240 500" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <path d="M 320 0 Q 340 125 320 250 Q 340 375 320 500" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  {/* Latitude lines */}
                  <line x1="0" y1="125" x2="400" y2="125" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <line x1="0" y1="250" x2="400" y2="250" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <line x1="0" y1="375" x2="400" y2="375" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                </svg>
                
                {/* Floating Avatars */}
                {[
                  { id: 1, top: "35%", left: "25%", ringColor: "#F97316", imgId: 12 },
                  { id: 2, top: "55%", left: "60%", ringColor: "#22C55E", imgId: 47 },
                  { id: 3, bottom: "25%", left: "15%", ringColor: "#F97316", imgId: 25 },
                  { id: 4, bottom: "10%", left: "50%", ringColor: "#A855F7", imgId: 68 }
                ].map((avatar, i) => (
                  <motion.div
                    key={avatar.id}
                    className="absolute w-12 h-12 rounded-full border-[3px] shadow-lg bg-white overflow-hidden"
                    style={{
                      top: avatar.top || 'auto',
                      bottom: avatar.bottom || 'auto',
                      left: avatar.left,
                      borderColor: avatar.ringColor,
                      animationDelay: `${i * 0.3}s`
                    }}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                  >
                    <img src={`https://i.pravatar.cc/100?img=${avatar.imgId}`} alt="User" className="w-full h-full object-cover" />
                  </motion.div>
                ))}
                
                {/* Floating Info Cards */}
                <motion.div
                  className="absolute bg-white rounded-xl p-3 shadow-lg border border-black/5"
                  style={{ top: "20%", right: "10%", minWidth: "160px" }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                >
                  <div className="inline-block text-xs font-semibold px-2 py-1 rounded-md bg-secondary/20 text-secondary mb-2">
                    Agendamento confirmado
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400">Cliente</p>
                    <p className="text-sm font-semibold text-gray-900">Mariana S.</p>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-100 mt-2">
                      <span className="text-xs text-gray-500">Total</span>
                      <span className="text-base font-bold text-orange-500">R$ 150</span>
                    </div>
                  </div>
                </motion.div>
                  </div>
                </div>
                
                {/* Right Side - Controle Total */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-primary" style={{ backgroundColor: '#FFA364' }}>
                      <Shield className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-primary font-bold">Controle Total</h3>
                  </div>
                  <p className="text-base text-muted-foreground leading-relaxed font-semibold">
                    Sua agenda organizada e em suas mãos, com UM PEDIDO.
                  </p>
                  
                  {/* Interactive Map Visual - Same as Card 1 but smaller */}
                  <div className="relative w-full h-[200px] md:h-[250px] bg-secondary/10 rounded-2xl overflow-hidden mt-4">
                {/* Grid Overlay SVG */}
                <svg className="absolute inset-0 w-full h-full opacity-50 pointer-events-none" viewBox="0 0 400 500">
                  <defs>
                    <pattern id="grid-map-2" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-map-2)" />
                  {/* Curved meridian lines */}
                  <path d="M 80 0 Q 100 125 80 250 Q 100 375 80 500" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <path d="M 160 0 Q 180 125 160 250 Q 180 375 160 500" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <path d="M 240 0 Q 260 125 240 250 Q 260 375 240 500" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <path d="M 320 0 Q 340 125 320 250 Q 340 375 320 500" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  {/* Latitude lines */}
                  <line x1="0" y1="125" x2="400" y2="125" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <line x1="0" y1="250" x2="400" y2="250" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                  <line x1="0" y1="375" x2="400" y2="375" stroke="rgba(255,255,255,0.6)" strokeWidth="1"/>
                </svg>
                
                {/* Floating Avatars */}
                {[
                  { id: 1, top: "35%", left: "25%", ringColor: "#F97316", imgId: 12 },
                  { id: 2, top: "55%", left: "60%", ringColor: "#22C55E", imgId: 47 },
                  { id: 3, bottom: "25%", left: "15%", ringColor: "#F97316", imgId: 25 },
                  { id: 4, bottom: "10%", left: "50%", ringColor: "#A855F7", imgId: 68 }
                ].map((avatar, i) => (
                  <motion.div
                    key={avatar.id}
                    className="absolute w-10 h-10 rounded-full border-[3px] shadow-lg bg-white overflow-hidden"
                    style={{
                      top: avatar.top || 'auto',
                      bottom: avatar.bottom || 'auto',
                      left: avatar.left,
                      borderColor: avatar.ringColor,
                      animationDelay: `${i * 0.3}s`
                    }}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                  >
                    <img src={`https://i.pravatar.cc/100?img=${avatar.imgId}`} alt="User" className="w-full h-full object-cover" />
                  </motion.div>
                ))}
                
                {/* Floating Info Cards */}
                <motion.div
                  className="absolute bg-white rounded-xl p-3 shadow-lg border border-black/5"
                  style={{ top: "20%", right: "10%", minWidth: "140px" }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                >
                  <div className="inline-block text-xs font-semibold px-2 py-1 rounded-md bg-secondary/20 text-secondary mb-2">
                    Confirmado
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400">Cliente</p>
                    <p className="text-sm font-semibold text-gray-900">Mariana S.</p>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-100 mt-2">
                      <span className="text-xs text-gray-500">Total</span>
                      <span className="text-base font-bold text-orange-500">R$ 150</span>
                    </div>
                  </div>
                </motion.div>
                  </div>
                </div>
              </div>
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
    <section id="how-it-works" className="py-24 overflow-hidden" style={{
      background: 'linear-gradient(180deg, #FFA364 0%, #FFB87D 30%, #FFD4AC 60%, #FFF0E5 85%, #FFFFFF 100%)'
    }}>
      <div className="container mx-auto px-6 max-w-[600px] text-center">
        <h2 className="text-4xl md:text-5xl font-primary mb-12 text-foreground leading-tight">
          Quão fácil é para usar
        </h2>
        
        <div className="bg-white/60 backdrop-blur-xl rounded-[2.5rem] p-4 shadow-xl border border-white/40 mb-16 relative">
          <div className="space-y-3">
             {[
               { num: 1, text: "Cadastre-se" },
               { num: 2, text: "Conecte seu Whatsapp, Instagram, entre outros" },
               { num: 3, text: "Selecione sua área de atuação" },
               { num: 4, text: "Deixe a Lisa trabalhar por você" },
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
    <section id="pricing" className="relative bg-white px-2 sm:px-3 md:px-4 py-2 sm:py-3 md:py-4 -mt-12 z-10">
      <div className="relative pt-[120px] pb-20 lg:pt-[140px] lg:pb-[80px] rounded-[14px] sm:rounded-[18px] md:rounded-[22px] shadow-[0_25px_70px_rgba(0,0,0,0.18),0_10px_30px_rgba(0,0,0,0.12)] overflow-hidden" style={{
        background: 'linear-gradient(180deg, #FFA364 0%, #FFB87D 30%, #FFD4AC 60%, #FFF0E5 85%, #FFFFFF 100%)'
      }}>
          {/* Overlay preto */}
          <div className="absolute inset-0 bg-[#111111] opacity-95"></div>
          <div className="relative z-10 text-white py-16 px-8 text-center">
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
            
            <p className="text-gray-400 text-sm mt-8">*Cancele quando quiser</p>
         </motion.div>
          </div>
        </div>
    </section>
  );
};


// --- Testimonials Section (Masonry-ish) ---
const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <h2 className="text-4xl md:text-5xl font-primary text-center mb-12 md:mb-16">
          Quem usa, <MarcaTexto>não larga.</MarcaTexto>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "Simplesmente funciona.",
              author: "Marina S.",
              role: "Esteticista",
              img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
              bg: "bg-[#0A0A0B]",
              style: { background: 'linear-gradient(180deg, #0A0A0B 0%, #1C1C1C 30%, #3A3A3A 60%, #5A5A5A 85%, #8A8A8A 100%)' }
            },
            {
              quote: "Eu passava 2 horas por dia respondendo mensagens. Agora a Lisa faz tudo.",
              author: "Julia M.",
              role: "Nail Designer",
              img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
              bg: "",
              style: { background: 'linear-gradient(180deg, #FFA364 0%, #FFB87D 30%, #FFD4AC 60%, #FFF0E5 85%, #FFFFFF 100%)' },
              textDark: true
            },
            {
              quote: "Configurei em 10 minutos e nunca mais precisei responder ninguém.",
              author: "Ana Paula",
              role: "Lash Designer",
              img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
              bg: "bg-[#0A0A0B]",
              style: { background: 'linear-gradient(180deg, #0A0A0B 0%, #1C1C1C 30%, #3A3A3A 60%, #5A5A5A 85%, #8A8A8A 100%)' }
            }
          ].map((t, i) => (
            <div key={i} className={`p-8 rounded-[2rem] ${t.bg} flex flex-col justify-between min-h-[240px] hover:-translate-y-2 transition-transform duration-300`} style={t.style}>
              <div className="mb-6">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 inline-block mr-1 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className={`text-lg md:text-xl font-medium leading-relaxed font-primary mb-6 ${t.textDark ? 'text-[#0A0A0B]' : 'text-white'}`}>"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={t.img} alt={t.author} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className={`font-bold text-sm ${t.textDark ? 'text-[#0A0A0B]' : 'text-white'}`}>{t.author}</p>
                  <p className={`text-xs ${t.textDark ? 'text-[#0A0A0B]/70' : 'text-white/70'}`}>{t.role}</p>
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
      <TargetAudienceCarousel />
      {/* <Features /> */}
      <Testimonials />
      <HowItWorks />
      <Plans />
      <Footer />
    </div>
  );
}
