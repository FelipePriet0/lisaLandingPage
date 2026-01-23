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

// --- SVG Icons for Target Audience Section ---
const ManicureSVG = () => (
  <svg width="180" height="180" viewBox="0 0 401 402" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M394.083 0H338.756C335.263 0 332.311 2.6056 331.881 6.07049L326.684 47.6492C326.157 51.7794 329.387 55.4383 333.544 55.4383H352.033L344.452 97.1002C342.622 97.1694 340.876 97.4744 339.185 97.9317C338.77 98.0426 338.368 98.1535 337.952 98.2782C336.067 98.9019 334.307 99.7335 332.699 100.787C332.436 100.967 332.214 101.161 331.964 101.355C330.523 102.395 329.234 103.586 328.112 104.917C327.931 105.125 327.737 105.305 327.557 105.527C326.407 107.01 325.52 108.659 324.841 110.419C324.799 110.586 324.66 110.71 324.605 110.877H324.702C323.981 112.872 323.51 114.951 323.51 117.169L323.524 117.806V137.307C323.524 140.799 321.542 144.292 319.657 146.842C318.188 148.838 318.77 151.79 321.209 152.164C337.772 154.645 367.348 141.354 367.348 117.183C367.348 114.965 366.863 112.886 366.156 110.89H366.253C366.198 110.724 366.059 110.599 365.99 110.433C365.311 108.687 364.424 107.037 363.273 105.541C363.107 105.319 362.899 105.139 362.733 104.931C361.61 103.6 360.321 102.408 358.866 101.369C358.616 101.189 358.395 100.981 358.131 100.815C358.048 100.759 357.993 100.704 357.91 100.648L366.128 55.4383H382.76C389.745 55.4383 395.649 50.2271 396.508 43.2973L400.944 7.78908C401.47 3.65893 398.241 0 394.083 0ZM358.464 15.1208L351.534 42.8399C350.841 45.6257 348.014 47.3166 345.228 46.6236C342.442 45.9306 340.751 43.1033 341.444 40.3175L348.374 12.5984C349.067 9.81258 351.895 8.12171 354.68 8.81469C357.466 9.50767 359.157 12.335 358.464 15.1208ZM353.89 211.857C353.89 200.34 349.483 188.795 340.696 180.008C337.328 176.626 332.865 174.936 328.444 174.936C324.023 174.936 319.574 176.64 316.192 180.008L313.31 182.891C310.912 173.605 306.297 164.749 299.048 157.514C297.787 156.253 296.332 155.31 294.973 154.188C294.987 153.814 295.084 153.439 295.084 153.051C295.084 141.534 290.677 129.989 281.904 121.202C278.536 117.82 274.073 116.129 269.652 116.129C265.231 116.129 260.782 117.834 257.4 121.202L234.906 143.682C233.063 136.544 229.764 129.781 225.052 123.697C232.411 115.242 236.292 104.778 236.292 94.2451C236.292 82.7278 231.885 71.1828 223.098 62.3958C219.73 59.0141 215.267 57.3232 210.846 57.3232C206.424 57.3232 201.976 59.0279 198.594 62.3958L149.6 111.403C148.755 112.249 0 260.546 0 260.546V394.998C0 398.824 3.1026 401.928 6.92979 401.928H250.623L338.243 314.307C349.039 303.511 354.5 289.249 354.486 275.099C354.5 263.152 350.37 251.246 342.664 241.295C350.024 232.855 353.89 222.391 353.89 211.857ZM27.7191 272.022L147.203 152.552C147.979 153.55 148.685 154.576 149.6 155.491C155.685 161.575 163.682 164.624 171.651 164.624C179.62 164.624 187.617 161.575 193.701 155.491L205.413 143.779C207.838 148.02 209.155 152.705 209.169 157.486C209.155 164.624 206.494 171.637 201.047 177.084L27.7191 350.425V272.022ZM43.131 374.208L205.981 211.358C206.757 212.356 207.464 213.382 208.379 214.297C214.463 220.381 222.46 223.43 230.429 223.43C238.398 223.43 246.409 220.381 252.48 214.297L281.876 184.901C282.555 184.221 283.026 183.431 283.65 182.725C286.186 187.035 287.531 191.816 287.545 196.709C287.531 203.847 284.87 210.86 279.423 216.292L121.535 374.208H43.131ZM318.645 294.71L239.147 374.208H160.743L264.801 270.151C265.577 271.149 266.298 272.188 267.213 273.103C273.297 279.187 281.294 282.236 289.263 282.236C297.232 282.236 305.229 279.187 311.314 273.103L323.025 261.392C325.45 265.633 326.767 270.317 326.781 275.099C326.753 282.236 324.092 289.249 318.645 294.71Z" fill="#040404"/>
  </svg>
);

const DesignerSobrancelhasSVG = () => (
  <svg width="160" height="160" viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M359.018 102.109C360.655 99 360.164 95.1545 357.791 92.6182C325.72 58.0091 259.86 0 180.01 0C140.904 0 107.769 5.97273 78.6436 18.2455C76.4346 19.2273 74.7165 21.1091 73.9802 23.4L69.235 38.9455L53.8541 27.9818C51.8906 26.5091 49.3544 26.1 47.0636 26.6727C44.691 27.3273 42.7275 28.9636 41.6639 31.1727C23.9104 69.3818 48.7817 123.873 49.8452 126.164C50.9088 128.536 53.036 130.173 55.5722 130.745C56.1449 130.827 56.7176 130.909 57.2903 130.909C59.2538 130.909 61.1355 130.255 62.6081 128.945C98.6061 97.9364 151.13 86.8909 188.192 86.8909C236.707 86.8909 349.282 106.036 350.428 106.282C353.864 106.855 357.382 105.136 359.018 102.109ZM19.4925 129.109C20.9651 130.255 22.765 130.827 24.4831 130.827C26.8557 130.827 29.1464 129.764 30.7827 127.8C33.6462 124.364 33.1553 119.209 29.7191 116.345C29.5555 116.182 9.92029 98.6727 18.5107 44.6727C19.247 40.2545 16.2199 36 11.7202 35.3455C7.30226 34.6091 3.04796 37.7182 2.39345 42.1364C-7.91505 106.609 18.3471 128.209 19.4106 129.109H19.4925ZM252.088 134.345C249.061 130.009 241.861 130.009 238.834 134.345L207.009 178.773C200.055 188.591 196.373 200.127 196.373 212.073V351.818C196.373 356.318 200.055 360 204.554 360H286.368C290.868 360 294.549 356.318 294.549 351.818V212.073C294.549 200.127 290.868 188.591 283.914 178.773L252.088 134.345ZM253.643 343.636H237.28V310.909C237.28 306.409 240.961 302.727 245.461 302.727C249.961 302.727 253.643 306.409 253.643 310.909V343.636ZM253.643 286.364C253.643 290.864 249.961 294.545 245.461 294.545C240.961 294.545 237.28 290.864 237.28 286.364V270C237.28 265.5 240.961 261.818 245.461 261.818C249.961 261.818 253.643 265.5 253.643 270V286.364ZM245.461 196.364C235.071 196.364 223.781 197.1 214.699 199.636C215.927 195.627 217.808 191.782 220.344 188.345L245.461 153.164L270.578 188.345C273.114 191.782 274.996 195.627 276.223 199.636C267.142 197.1 255.852 196.364 245.461 196.364ZM147.285 271.473V253.636C147.285 240.136 136.24 229.091 122.741 229.091V212.727H130.922C135.422 212.727 139.104 209.045 139.104 204.545C139.104 200.045 135.422 196.364 130.922 196.364H122.741V188.182H139.104C143.603 188.182 147.285 184.5 147.285 180C147.285 175.5 143.603 171.818 139.104 171.818H122.741V163.636H130.922C135.422 163.636 139.104 159.955 139.104 155.455C139.104 150.955 135.422 147.273 130.922 147.273H122.741V139.091C122.741 134.591 119.059 130.909 114.56 130.909C110.06 130.909 106.378 134.591 106.378 139.091V147.273H98.197C93.6972 147.273 90.0156 150.955 90.0156 155.455C90.0156 159.955 93.6972 163.636 98.197 163.636H106.378V171.818H90.0156C85.5159 171.818 81.8343 175.5 81.8343 180C81.8343 184.5 85.5159 188.182 90.0156 188.182H106.378V196.364H98.197C93.6972 196.364 90.0156 200.045 90.0156 204.545C90.0156 209.045 93.6972 212.727 98.197 212.727H106.378V229.091C92.8791 229.091 81.8343 240.136 81.8343 253.636V271.473C72.3439 274.827 65.4716 283.909 65.4716 294.545V351.818C65.4716 356.318 69.1532 360 73.653 360H155.466C159.966 360 163.648 356.318 163.648 351.818V294.545C163.648 283.909 156.775 274.827 147.285 271.473ZM130.922 270H98.197V253.636C98.197 249.136 101.879 245.455 106.378 245.455H122.741C127.241 245.455 130.922 249.136 130.922 253.636V270ZM24.5649 196.364V204.545C24.5649 209.045 28.2465 212.727 32.7462 212.727C37.246 212.727 40.9276 209.045 40.9276 204.545V196.364C40.9276 191.864 37.246 188.182 32.7462 188.182C28.2465 188.182 24.5649 191.864 24.5649 196.364ZM32.7462 229.091C28.2465 229.091 24.5649 232.773 24.5649 237.273V245.455C24.5649 249.955 28.2465 253.636 32.7462 253.636C37.246 253.636 40.9276 249.955 40.9276 245.455V237.273C40.9276 232.773 37.246 229.091 32.7462 229.091ZM16.3835 212.727H8.2022C3.70246 212.727 0.0208585 216.409 0.0208585 220.909C0.0208585 225.409 3.70246 229.091 8.2022 229.091H16.3835C20.8833 229.091 24.5649 225.409 24.5649 220.909C24.5649 216.409 20.8833 212.727 16.3835 212.727ZM57.2903 212.727H49.1089C44.6092 212.727 40.9276 216.409 40.9276 220.909C40.9276 225.409 44.6092 229.091 49.1089 229.091H57.2903C61.79 229.091 65.4716 225.409 65.4716 220.909C65.4716 216.409 61.79 212.727 57.2903 212.727ZM319.093 130.909V139.091C319.093 143.591 322.775 147.273 327.275 147.273C331.774 147.273 335.456 143.591 335.456 139.091V130.909C335.456 126.409 331.774 122.727 327.275 122.727C322.775 122.727 319.093 126.409 319.093 130.909ZM327.275 163.636C322.775 163.636 319.093 167.318 319.093 171.818V180C319.093 184.5 322.775 188.182 327.275 188.182C331.774 188.182 335.456 184.5 335.456 180V171.818C335.456 167.318 331.774 163.636 327.275 163.636ZM310.912 147.273H302.731C298.231 147.273 294.549 150.955 294.549 155.455C294.549 159.955 298.231 163.636 302.731 163.636H310.912C315.412 163.636 319.093 159.955 319.093 155.455C319.093 150.955 315.412 147.273 310.912 147.273ZM351.819 147.273H343.637C339.138 147.273 335.456 150.955 335.456 155.455C335.456 159.955 339.138 163.636 343.637 163.636H351.819C356.318 163.636 360 159.955 360 155.455C360 150.955 356.318 147.273 351.819 147.273Z" fill="#231F20"/>
  </svg>
);

const LashDesignerSVG = () => (
  <svg width="180" height="130" viewBox="0 0 400 291" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M97.024 79.6787C98.4367 79.6787 99.8177 79.2547 100.992 78.4604C102.167 77.6661 103.082 76.5371 103.623 75.2162C104.164 73.8953 104.305 72.4418 104.03 71.0395C103.754 69.6372 103.074 68.3492 102.075 67.3382C101.076 66.3272 99.803 65.6387 98.4175 65.3598C97.0319 65.0809 95.5957 65.224 94.2905 65.7712C92.9853 66.3183 91.8698 67.2449 91.0849 68.4336C90.3 69.6224 89.8811 71.0201 89.8811 72.4498C89.883 74.3664 90.6361 76.204 91.9753 77.5593C93.3144 78.9145 95.1301 79.6768 97.024 79.6787ZM97.024 68.8354C97.7303 68.8354 98.4208 69.0473 99.0081 69.4445C99.5954 69.8417 100.053 70.4062 100.324 71.0666C100.594 71.7271 100.665 72.4538 100.527 73.1549C100.389 73.8561 100.049 74.5001 99.5493 75.0056C99.0499 75.5111 98.4135 75.8553 97.7207 75.9948C97.0279 76.1342 96.3098 76.0627 95.6572 75.7891C95.0046 75.5155 94.4469 75.0523 94.0544 74.4579C93.662 73.8635 93.4525 73.1647 93.4525 72.4498C93.4532 71.4914 93.8296 70.5724 94.4993 69.8947C95.1689 69.217 96.0769 68.836 97.024 68.8354ZM376.917 145.967C375.975 145.967 375.054 146.25 374.271 146.78C373.488 147.309 372.878 148.062 372.517 148.942C372.157 149.823 372.063 150.792 372.246 151.727C372.43 152.662 372.884 153.52 373.55 154.194C374.216 154.868 375.064 155.327 375.988 155.513C376.912 155.699 377.869 155.604 378.739 155.239C379.609 154.874 380.353 154.257 380.876 153.464C381.399 152.672 381.679 151.74 381.679 150.787C381.677 149.509 381.175 148.284 380.283 147.38C379.39 146.477 378.179 145.969 376.917 145.967ZM376.917 153.196C376.446 153.196 375.986 153.055 375.594 152.79C375.203 152.525 374.897 152.149 374.717 151.709C374.537 151.269 374.49 150.784 374.582 150.317C374.673 149.849 374.9 149.42 375.233 149.083C375.566 148.746 375.99 148.516 376.452 148.423C376.914 148.33 377.393 148.378 377.828 148.561C378.263 148.743 378.635 149.052 378.897 149.448C379.158 149.844 379.298 150.31 379.298 150.787C379.297 151.426 379.046 152.038 378.6 152.49C378.153 152.942 377.548 153.196 376.917 153.196ZM273.312 24.8838C272.37 24.8838 271.45 25.1664 270.666 25.696C269.883 26.2255 269.273 26.9782 268.913 27.8588C268.552 28.7394 268.458 29.7084 268.642 30.6432C268.825 31.5781 269.279 32.4368 269.945 33.1108C270.611 33.7847 271.459 34.2437 272.383 34.4297C273.307 34.6156 274.264 34.5202 275.134 34.1554C276.004 33.7907 276.748 33.173 277.271 32.3805C277.795 31.5879 278.074 30.6562 278.074 29.703C278.073 28.4253 277.571 27.2002 276.678 26.2967C275.785 25.3932 274.575 24.8851 273.312 24.8838ZM273.312 32.1127C272.841 32.1127 272.381 31.9713 271.989 31.7066C271.598 31.4418 271.293 31.0655 271.112 30.6252C270.932 30.1849 270.885 29.7004 270.977 29.2329C271.069 28.7655 271.295 28.3362 271.628 27.9992C271.961 27.6622 272.386 27.4327 272.848 27.3397C273.309 27.2467 273.788 27.2945 274.223 27.4768C274.658 27.6592 275.03 27.9681 275.292 28.3643C275.553 28.7606 275.693 29.2265 275.693 29.703C275.692 30.3419 275.441 30.9544 274.995 31.4062C274.549 31.858 273.943 32.112 273.312 32.1127ZM376.917 3.79956C375.975 3.79956 375.054 4.08221 374.271 4.61175C373.488 5.1413 372.878 5.89396 372.517 6.77457C372.157 7.65517 372.063 8.62416 372.246 9.559C372.43 10.4938 372.884 11.3526 373.55 12.0265C374.216 12.7005 375.064 13.1595 375.988 13.3455C376.912 13.5314 377.869 13.436 378.739 13.0712C379.609 12.7065 380.353 12.0888 380.876 11.2962C381.399 10.5037 381.679 9.57197 381.679 8.61881C381.677 7.34106 381.175 6.11601 380.283 5.2125C379.39 4.30899 378.179 3.80084 376.917 3.79956ZM376.917 11.0284C376.446 11.0284 375.986 10.8871 375.594 10.6223C375.203 10.3576 374.897 9.98124 374.717 9.54094C374.537 9.10064 374.49 8.61614 374.582 8.14872C374.673 7.6813 374.9 7.25194 375.233 6.91495C375.566 6.57796 375.99 6.34846 376.452 6.25549C376.914 6.16251 377.393 6.21023 377.828 6.39261C378.263 6.57499 378.635 6.88383 378.897 7.28009C379.158 7.67636 379.298 8.14223 379.298 8.61881C379.297 9.25769 379.046 9.87022 378.6 10.322C378.153 10.7737 377.548 11.0278 376.917 11.0284ZM41.2025 47.1728C41.2025 46.2197 40.9232 45.2879 40.4 44.4954C39.8768 43.7029 39.133 43.0852 38.2629 42.7204C37.3928 42.3557 36.4353 42.2602 35.5116 42.4462C34.5879 42.6321 33.7394 43.0911 33.0734 43.7651C32.4075 44.4391 31.954 45.2978 31.7702 46.2326C31.5865 47.1675 31.6808 48.1365 32.0412 49.0171C32.4016 49.8977 33.012 50.6503 33.795 51.1799C34.5781 51.7094 35.4988 51.9921 36.4406 51.9921C37.7032 51.9908 38.9136 51.4826 39.8064 50.5791C40.6992 49.6756 41.2013 48.4506 41.2025 47.1728ZM34.0597 47.1728C34.0597 46.6962 34.1993 46.2304 34.4609 45.8341C34.7226 45.4378 35.0944 45.129 35.5295 44.9466C35.9645 44.7642 36.4433 44.7165 36.9051 44.8095C37.367 44.9025 37.7912 45.132 38.1242 45.469C38.4572 45.806 38.684 46.2353 38.7758 46.7027C38.8677 47.1701 38.8205 47.6546 38.6403 48.0949C38.4601 48.5352 38.1549 48.9116 37.7634 49.1763C37.3719 49.4411 36.9115 49.5825 36.4406 49.5825C35.8093 49.5818 35.2041 49.3277 34.7577 48.876C34.3113 48.4242 34.0603 47.8117 34.0597 47.1728Z" fill="black"/>
    <path d="M25.9237 145.994L29.4641 141.281L27.2284 139.999L24.9546 145.276H24.8808L22.5713 140.038L20.2975 141.356L23.7999 145.956V146.033L18.3213 145.315V147.879L23.8356 147.163V147.238L20.2975 151.838L22.4189 153.194L24.8427 147.879H24.9165L27.1522 153.156L29.4999 151.799L25.9237 147.276V147.199L31.5475 147.879V145.315L25.9237 146.069V145.994ZM166.071 4.16865L164.033 6.81683L165.255 7.59755L166.652 4.53732H166.693L167.981 7.57587L169.333 6.79514L167.274 4.18793V4.14455L170.512 4.53732V3.06023L167.274 3.49396V3.45058L169.312 0.737345L168.024 0L166.717 3.03854H166.671L165.343 0.0192756L164.033 0.780717L166.05 3.4289V3.47227L162.895 3.06023V4.53732L166.071 4.12528V4.16865ZM369.774 94.6742V92.1585L364.257 92.8983V92.826L367.728 88.2019L365.536 86.9465L363.307 92.1224H363.233L360.969 86.9827L358.738 88.2766L362.174 92.7899V92.8622L356.8 92.1585V94.6742L362.209 93.973V94.0453L358.738 98.5561L360.821 99.8886L363.197 94.6742H363.269L365.462 99.8501L367.764 98.52L364.257 94.0814V94.0091L369.774 94.6742ZM212.99 92.9055L215.986 88.92L214.095 87.8357L212.171 92.3007H212.109L210.155 87.867L208.231 88.9827L211.195 92.8742V92.9393L206.559 92.332V94.5007L211.226 93.8959V93.9585L208.231 97.8501L210.026 98.9995L212.078 94.5007H212.138L214.031 98.9681L216.017 97.8188L212.99 93.9898V93.9272L217.75 94.5007V92.332L212.99 92.9706V92.9055Z" fill="black"/>
    <path d="M4.7619 256.808C7.39183 256.808 9.52381 254.65 9.52381 251.989C9.52381 249.327 7.39183 247.169 4.7619 247.169C2.13198 247.169 0 249.327 0 251.989C0 254.65 2.13198 256.808 4.7619 256.808Z" fill="black"/>
    <path d="M26.1904 247.169H19.0475C17.7846 247.169 16.5734 247.677 15.6804 248.581C14.7873 249.485 14.2856 250.711 14.2856 251.989C14.2856 253.267 14.7873 254.493 15.6804 255.396C16.5734 256.3 17.7846 256.808 19.0475 256.808H26.1904C27.4533 256.808 28.6646 256.3 29.5576 255.396C30.4506 254.493 30.9523 253.267 30.9523 251.989C30.9523 250.711 30.4506 249.485 29.5576 248.581C28.6646 247.677 27.4533 247.169 26.1904 247.169Z" fill="black"/>
    <path d="M281.319 266.446H261.538C260.339 266.54 259.219 267.089 258.402 267.982C257.585 268.876 257.131 270.048 257.131 271.266C257.131 272.483 257.585 273.655 258.402 274.549C259.219 275.442 260.339 275.991 261.538 276.085H281.319C282.518 275.991 283.638 275.442 284.455 274.549C285.272 273.655 285.726 272.483 285.726 271.266C285.726 270.048 285.272 268.876 284.455 267.982C283.638 267.089 282.518 266.54 281.319 266.446ZM138.462 266.446H118.681C117.482 266.54 116.362 267.089 115.545 267.982C114.728 268.876 114.274 270.048 114.274 271.266C114.274 272.483 114.728 273.655 115.545 274.549C116.362 275.442 117.482 275.991 118.681 276.085H138.462C139.661 275.991 140.781 275.442 141.598 274.549C142.415 273.655 142.869 272.483 142.869 271.266C142.869 270.048 142.415 268.876 141.598 267.982C140.781 267.089 139.661 266.54 138.462 266.446ZM247.619 266.446H152.381C151.118 266.446 149.907 266.954 149.014 267.858C148.121 268.762 147.619 269.988 147.619 271.266C147.619 272.544 148.121 273.77 149.014 274.673C149.907 275.577 151.118 276.085 152.381 276.085H190.333V280.904H171.429C170.166 280.904 168.954 281.412 168.061 282.316C167.168 283.219 166.667 284.445 166.667 285.723C166.667 287.002 167.168 288.227 168.061 289.131C168.954 290.035 170.166 290.543 171.429 290.543H230.952C232.215 290.543 233.427 290.035 234.32 289.131C235.213 288.227 235.714 287.002 235.714 285.723C235.714 284.445 235.213 283.219 234.32 282.316C233.427 281.412 232.215 280.904 230.952 280.904H209.667V276.085H247.619C248.882 276.085 250.093 275.577 250.986 274.673C251.879 273.77 252.381 272.544 252.381 271.266C252.381 269.988 251.879 268.762 250.986 267.858C250.093 266.954 248.882 266.446 247.619 266.446Z" fill="black"/>
    <path d="M218.698 144.334C220.712 145.689 223.032 146.507 225.442 146.713C227.852 146.918 230.274 146.503 232.483 145.508C256.236 134.867 275.06 131.652 285.476 136.447C311.06 148.228 345.221 164.941 345.564 165.108C346.56 165.595 347.693 165.713 348.766 165.442C349.839 165.171 350.784 164.527 351.436 163.623C352.095 162.714 352.426 161.604 352.374 160.477C352.321 159.351 351.887 158.277 351.145 157.435C349.721 155.823 315.917 117.828 289.383 105.612C269.748 96.5754 237.645 109.884 220.257 118.621C217.958 119.795 216.003 121.557 214.587 123.734C213.17 125.91 212.342 128.424 212.184 131.025C212.027 133.626 212.545 136.223 213.688 138.558C214.83 140.893 216.558 142.885 218.698 144.334ZM224.455 127.375C234.433 122.361 268.326 106.609 285.476 114.508C298.202 120.366 313.276 133.209 324.948 144.341C313.134 138.654 301.278 133.058 289.381 127.554C284.479 125.447 279.188 124.425 273.864 124.556C259.174 124.556 242.083 130.563 228.664 136.573C227.905 136.914 227.073 137.056 226.245 136.988C225.417 136.919 224.619 136.642 223.924 136.18C223.229 135.719 222.659 135.089 222.267 134.348C221.875 133.607 221.673 132.778 221.679 131.937C221.673 130.989 221.93 130.06 222.421 129.253C222.911 128.447 223.616 127.796 224.455 127.375ZM52.6358 165.585C53.3459 165.584 54.0468 165.421 54.6858 165.108C55.0286 164.941 89.1858 148.228 114.774 136.45C125.191 131.65 144.012 134.872 167.767 145.508C169.976 146.504 172.398 146.918 174.809 146.713C177.219 146.508 179.538 145.69 181.552 144.334C183.693 142.885 185.421 140.894 186.564 138.559C187.707 136.223 188.226 133.626 188.068 131.024C187.91 128.423 187.082 125.909 185.665 123.733C184.248 121.557 182.292 119.794 179.993 118.621C162.602 109.884 130.502 96.573 110.869 105.612C84.3334 117.828 50.5286 155.823 49.1048 157.435C48.3631 158.277 47.9295 159.351 47.8766 160.477C47.8237 161.604 48.1548 162.714 48.8143 163.623C49.2545 164.231 49.8298 164.725 50.4937 165.066C51.1576 165.406 51.8914 165.584 52.6358 165.585ZM114.774 114.508C118.445 112.958 122.4 112.216 126.376 112.33C144.2 112.33 167.757 123.337 175.795 127.375C176.634 127.796 177.339 128.447 177.829 129.253C178.32 130.06 178.577 130.989 178.571 131.937C178.581 132.776 178.381 133.604 177.991 134.344C177.601 135.085 177.032 135.714 176.338 136.173C175.646 136.646 174.845 136.931 174.012 137.002C173.18 137.072 172.343 136.924 171.583 136.573C153.012 128.255 127.402 119.942 110.869 127.554C98.9687 133.06 87.1097 138.658 75.2929 144.346C86.962 133.214 102.036 120.37 114.774 114.508ZM380.952 247.17H373.81C372.547 247.17 371.335 247.678 370.442 248.581C369.549 249.485 369.048 250.711 369.048 251.989C369.048 253.267 369.549 254.493 370.442 255.397C371.335 256.301 372.547 256.808 373.81 256.808H380.952C382.215 256.808 383.427 256.301 384.32 255.397C385.213 254.493 385.714 253.267 385.714 251.989C385.714 250.711 385.213 249.485 384.32 248.581C383.427 247.678 382.215 247.17 380.952 247.17Z" fill="black"/>
    <path d="M395.238 256.808C397.868 256.808 400 254.65 400 251.989C400 249.327 397.868 247.169 395.238 247.169C392.608 247.169 390.476 249.327 390.476 251.989C390.476 254.65 392.608 256.808 395.238 256.808Z" fill="black"/>
    <path d="M358.859 247.17H285.874C285.803 246.47 285.584 245.794 285.23 245.189C284.877 244.584 284.398 244.063 283.826 243.664C282.11 242.508 280.701 240.943 279.724 239.107C278.747 237.271 278.23 235.219 278.221 233.134C280.872 232.39 283.448 231.541 285.95 230.587C286.925 234.056 288.73 237.229 291.207 239.823C293.684 242.418 296.755 244.353 300.147 245.459C300.743 245.663 301.372 245.744 301.999 245.699C302.626 245.654 303.238 245.483 303.799 245.195C304.359 244.908 304.858 244.511 305.265 244.027C305.673 243.542 305.981 242.981 306.171 242.374C306.573 241.152 306.483 239.819 305.919 238.664C305.356 237.509 304.365 236.626 303.162 236.206C301.065 235.508 299.186 234.265 297.713 232.601C296.241 230.936 295.226 228.91 294.771 226.724C297.379 225.433 299.935 224.038 302.433 222.543C304.075 225.686 306.452 228.374 309.357 230.373C312.262 232.371 315.606 233.62 319.097 234.008C319.293 234.031 319.491 234.042 319.688 234.042C320.906 234.027 322.073 233.545 322.955 232.695C323.836 231.844 324.367 230.687 324.441 229.456C324.514 228.226 324.124 227.013 323.35 226.061C322.575 225.109 321.474 224.49 320.267 224.326C318.177 224.085 316.181 223.311 314.467 222.077C312.753 220.843 311.376 219.19 310.464 217.271C312.525 215.796 314.542 214.26 316.512 212.664C318.51 214.885 320.944 216.661 323.657 217.879C326.371 219.097 329.305 219.73 332.274 219.738C333.476 219.736 334.677 219.642 335.867 219.459C337.101 219.237 338.201 218.537 338.934 217.508C339.667 216.479 339.974 215.201 339.791 213.946C339.609 212.691 338.95 211.557 337.955 210.786C336.96 210.014 335.707 209.665 334.462 209.813C332.536 210.139 330.561 209.993 328.702 209.388C326.842 208.783 325.154 207.737 323.776 206.336C326.05 204.196 327.895 202.312 329.276 200.828C332.323 202.687 335.783 203.741 339.338 203.894C342.893 204.047 346.429 203.293 349.621 201.702C350.771 201.149 351.659 200.159 352.092 198.947C352.526 197.736 352.47 196.4 351.938 195.23C351.68 194.651 351.311 194.13 350.852 193.697C350.394 193.263 349.855 192.926 349.266 192.706C348.678 192.485 348.052 192.384 347.425 192.41C346.798 192.436 346.183 192.588 345.614 192.857C343.379 193.922 340.884 194.3 338.439 193.943C335.994 193.586 333.706 192.51 331.859 190.849L331.831 190.825L331.797 190.787C305.778 166.233 281.583 155.5 259.869 158.876C236.026 162.587 221.5 182.558 214.962 194.131C214.329 195.25 214.156 196.576 214.481 197.823C214.807 199.07 215.603 200.137 216.7 200.794C217.241 201.114 217.84 201.322 218.462 201.406C219.084 201.489 219.716 201.447 220.321 201.281C220.927 201.115 221.493 200.829 221.988 200.439C222.483 200.049 222.897 199.564 223.205 199.011C228.888 188.955 241.395 171.618 261.3 168.519C279.086 165.76 299.433 174.563 321.833 194.722C311.462 205.741 275.717 238.553 231.197 221.823C230.608 221.604 229.982 221.505 229.356 221.533C228.729 221.56 228.113 221.713 227.545 221.983C226.977 222.252 226.467 222.633 226.046 223.103C225.624 223.573 225.298 224.123 225.088 224.722C224.65 225.931 224.701 227.267 225.231 228.439C225.761 229.611 226.726 230.524 227.917 230.979C230.055 231.782 232.171 232.466 234.274 233.073C232.71 237.631 232.66 242.581 234.131 247.17H165.869C167.34 242.581 167.289 237.631 165.726 233.073C167.871 232.458 169.992 231.758 172.083 230.977C173.273 230.521 174.238 229.609 174.768 228.437C175.297 227.266 175.349 225.931 174.912 224.722C174.702 224.123 174.376 223.573 173.955 223.102C173.533 222.632 173.023 222.251 172.455 221.982C171.887 221.712 171.271 221.559 170.644 221.532C170.017 221.505 169.391 221.603 168.802 221.823C123.745 238.75 88.4451 205.905 78.1356 194.748C100.547 174.572 120.914 165.753 138.7 168.519C158.605 171.618 171.112 188.955 176.795 199.013C177.103 199.566 177.517 200.051 178.012 200.44C178.507 200.829 179.074 201.115 179.679 201.281C180.285 201.447 180.916 201.489 181.538 201.405C182.159 201.322 182.758 201.114 183.3 200.794C184.396 200.137 185.193 199.07 185.518 197.823C185.844 196.576 185.671 195.25 185.038 194.131C178.5 182.558 163.974 162.589 140.131 158.879C118.426 155.503 94.2237 166.235 68.2022 190.787C68.1856 190.804 68.1737 190.823 68.1546 190.84L68.1118 190.876C66.2718 192.539 63.9869 193.614 61.5446 193.967C59.1023 194.319 56.6115 193.933 54.3856 192.857C53.817 192.588 53.2014 192.437 52.5745 192.411C51.9477 192.385 51.322 192.486 50.7338 192.707C50.1455 192.927 49.6065 193.264 49.1478 193.697C48.6891 194.13 48.32 194.651 48.0618 195.23C47.5293 196.4 47.4738 197.736 47.9075 198.947C48.3411 200.159 49.2288 201.149 50.3784 201.702C53.5711 203.293 57.1075 204.046 60.6629 203.893C64.2183 203.74 67.6786 202.685 70.726 200.825C72.1141 202.314 73.9403 204.189 76.226 206.336C74.8491 207.739 73.1595 208.787 71.2992 209.392C69.439 209.997 67.4624 210.142 65.5356 209.813C64.2914 209.667 63.0399 210.017 62.0463 210.789C61.0527 211.561 60.395 212.694 60.2127 213.948C60.0304 215.202 60.3377 216.479 61.0695 217.507C61.8013 218.536 62.9002 219.236 64.1332 219.459C65.3231 219.643 66.5248 219.736 67.7284 219.738C70.6959 219.73 73.6291 219.097 76.3418 217.879C79.0545 216.662 81.4872 214.886 83.4856 212.666C85.357 214.179 87.3713 215.726 89.5332 217.273C88.6224 219.192 87.2457 220.845 85.5318 222.079C83.8178 223.312 81.8228 224.085 79.7332 224.326C78.5258 224.49 77.4242 225.109 76.6499 226.061C75.8755 227.013 75.4858 228.226 75.5591 229.456C75.6324 230.687 76.1632 231.844 77.0449 232.695C77.9266 233.545 79.0937 234.027 80.3118 234.042C80.5091 234.042 80.7062 234.031 80.9022 234.008C84.3935 233.62 87.7377 232.372 90.6426 230.374C93.5475 228.376 95.9247 225.688 97.5665 222.546C100.068 224.044 102.627 225.441 105.238 226.734C104.786 228.922 103.772 230.95 102.297 232.614C100.822 234.278 98.9386 235.518 96.838 236.208C95.6349 236.628 94.6441 237.512 94.0806 238.667C93.5172 239.822 93.4265 241.155 93.8284 242.377C94.0189 242.983 94.3269 243.545 94.7342 244.029C95.1416 244.513 95.6403 244.911 96.2011 245.198C96.7619 245.485 97.3736 245.656 98.0005 245.701C98.6274 245.747 99.2569 245.665 99.8522 245.461C103.245 244.356 106.316 242.420 108.793 239.826C111.269 237.231 113.075 234.059 114.05 230.589C116.547 231.54 119.123 232.39 121.778 233.138C121.768 235.223 121.252 237.274 120.275 239.109C119.297 240.945 117.889 242.509 116.174 243.664C115.602 244.063 115.123 244.584 114.769 245.189C114.416 245.794 114.196 246.47 114.126 247.17H41.138C40.4605 247.08 39.772 247.138 39.1183 247.339C38.4647 247.54 37.861 247.88 37.3476 248.336C36.8341 248.792 36.4228 249.354 36.141 249.984C35.8592 250.614 35.7134 251.297 35.7134 251.989C35.7134 252.68 35.8592 253.364 36.141 253.994C36.4228 254.623 36.8341 255.185 37.3476 255.641C37.861 256.098 38.4647 256.438 39.1183 256.639C39.772 256.84 40.4605 256.898 41.138 256.808H358.857C359.534 256.898 360.223 256.84 360.877 256.639C361.53 256.438 362.134 256.098 362.647 255.641C363.161 255.185 363.572 254.623 363.854 253.994C364.136 253.364 364.282 252.68 364.282 251.989C364.282 251.297 364.136 250.614 363.854 249.984C363.572 249.354 363.161 248.792 362.647 248.336C362.134 247.88 361.53 247.54 360.877 247.339C360.223 247.138 359.537 247.08 358.859 247.17ZM261.3 236.061C263.854 235.897 266.359 235.619 268.817 235.225C269.199 239.596 270.856 243.754 273.578 247.17H264.226C262.93 245.669 261.992 243.887 261.484 241.96C260.976 240.034 260.915 238.016 261.3 236.061ZM243.647 235.194C246.311 235.632 248.994 235.932 251.688 236.093C251.248 239.844 251.724 243.648 253.076 247.17H244.602C243.489 245.404 242.82 243.389 242.653 241.302C242.487 239.214 242.828 237.117 243.647 235.194ZM156.367 235.194C157.188 237.117 157.529 239.216 157.36 241.304C157.191 243.393 156.517 245.407 155.397 247.17H146.921C148.274 243.648 148.751 239.844 148.312 236.093C151.01 235.933 153.699 235.633 156.367 235.194ZM131.183 235.225C133.64 235.62 136.149 235.9 138.709 236.064C139.101 238.019 139.04 240.039 138.531 241.966C138.022 243.893 137.079 245.675 135.776 247.172H126.421C129.144 243.756 130.802 239.597 131.183 235.225Z" fill="black"/>
  </svg>
);

const EsteticistaSVG = () => (
  <svg width="150" height="150" viewBox="0 0 334 334" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M34.2316 305.5C18.815 302.583 10.6483 300.25 10.6483 300.25C6.23165 299 1.64831 301.583 0.31498 306C-0.93502 310.417 1.64831 315 6.06498 316.333C6.06498 316.333 65.2316 333.333 166.648 333.333C268.065 333.333 327.232 316.333 327.232 316.333C331.648 315.083 334.232 310.417 332.982 306C331.732 301.583 327.065 299 322.648 300.25C322.648 300.25 314.398 302.583 298.732 305.5C295.315 290.75 285.148 283.25 272.148 279.333C260.482 275.833 246.148 275.667 233.815 274.917C220.232 274.083 213.565 263.417 208.648 249.583C231.065 239.083 244.898 220.5 253.398 201.5C256.148 201.833 259.732 201.917 263.565 201.5C269.732 200.833 276.398 198.583 281.732 193.75C287.232 188.667 291.648 180.667 291.648 167.5C291.648 150 285.482 141.583 279.148 137.333C273.815 133.75 267.815 133.083 263.232 133.333C253.982 126.333 240.232 123.583 226.482 120.667C206.565 116.5 186.398 112.667 174.482 102.833C155.148 111.333 134.065 116.5 116.732 116.5C108.148 116.5 98.4817 121.417 89.8983 126.917C85.815 129.5 82.065 132.25 78.6483 134.917C78.315 134.75 77.9817 134.667 77.6483 134.5C77.6483 134.5 64.6483 130.333 54.2317 137.25C47.8983 141.417 41.7317 149.833 41.7317 167.417C41.7317 180.583 46.1483 188.583 51.6483 193.667C56.9816 198.5 63.6483 200.75 69.815 201.417C73.6483 201.833 77.2317 201.667 79.9817 201.417C88.4817 220.333 102.232 238.917 124.482 249.417C119.565 263.25 112.898 274.083 99.315 274.917C86.9817 275.667 72.6483 275.833 60.9816 279.333C47.9816 283.25 37.815 290.75 34.3983 305.417L34.2316 305.5ZM83.1483 241.667C51.8983 242.417 25.9816 252.5 9.56498 278.917C7.14831 282.833 8.31498 288 12.2316 290.417C16.1483 292.833 21.315 291.667 23.7316 287.75C36.9817 266.417 58.2317 259 83.4817 258.333C88.065 258.25 91.7317 254.417 91.6483 249.833C91.565 245.25 87.7317 241.583 83.1483 241.667ZM249.815 258.333C275.065 258.917 296.315 266.417 309.565 287.75C311.982 291.667 317.148 292.833 321.065 290.417C324.982 288 326.148 282.833 323.732 278.917C307.315 252.5 281.398 242.417 250.148 241.667C245.565 241.583 241.732 245.167 241.648 249.833C241.565 254.417 245.148 258.25 249.815 258.333ZM308.148 218.833C307.898 219.5 307.565 220.25 307.232 220.833C305.148 224.5 302.232 227.833 302.232 227.833C299.232 231.25 299.565 236.583 302.982 239.583C306.482 242.583 311.732 242.25 314.732 238.833C314.732 238.833 320.315 232.333 323.148 226.25C325.065 222.083 325.648 217.833 324.815 214.667C323.898 211.083 320.482 206.917 315.648 203.333C313.565 201.75 310.232 199.083 308.648 197.833C308.898 197.167 309.232 196.417 309.565 195.833C311.648 192.167 314.565 188.833 314.565 188.833C317.565 185.417 317.232 180.083 313.815 177.083C310.398 174.083 305.065 174.417 302.065 177.833C302.065 177.833 296.482 184.333 293.648 190.417C291.732 194.583 291.148 198.833 291.982 202C292.898 205.583 296.398 209.75 301.148 213.333C303.232 214.917 306.565 217.583 308.065 218.833H308.148ZM24.6483 218.833C24.3983 219.5 24.065 220.25 23.7316 220.833C21.6483 224.5 18.7316 227.833 18.7316 227.833C15.7316 231.25 16.065 236.583 19.4817 239.583C22.8983 242.583 28.2316 242.25 31.2317 238.833C31.2317 238.833 36.815 232.333 39.6483 226.25C41.565 222.083 42.1483 217.833 41.315 214.667C40.3983 211.083 36.9817 206.917 32.1483 203.333C30.065 201.75 26.7317 199.083 25.2317 197.833C25.4817 197.167 25.815 196.417 26.1483 195.833C28.2316 192.167 31.1483 188.833 31.1483 188.833C34.1483 185.417 33.815 180.083 30.3983 177.083C26.9817 174.083 21.6483 174.417 18.6483 177.833C18.6483 177.833 13.065 184.333 10.2316 190.417C8.31498 194.583 7.73165 198.833 8.56498 202C9.48165 205.583 12.8983 209.75 17.7317 213.333C19.815 214.917 23.1483 217.583 24.6483 218.833ZM144.065 214.167C150.982 221.167 158.315 224.75 165.732 225C173.148 225.25 181.065 222.167 189.148 214.333C192.398 211.083 192.482 205.833 189.315 202.5C186.065 199.25 180.815 199.167 177.482 202.333C173.482 206.25 169.898 208.417 166.232 208.333C162.565 208.25 159.315 205.917 155.898 202.5C152.648 199.25 147.398 199.167 144.148 202.417C140.898 205.667 140.815 210.917 144.148 214.167H144.065ZM186.065 156.167C191.565 161.167 197.482 163.667 203.398 163.833C209.315 164 215.648 161.833 222.065 156.25C225.565 153.25 225.898 148 222.898 144.5C219.898 141 214.648 140.667 211.148 143.667C208.565 145.917 206.232 147.25 203.815 147.167C201.482 147.167 199.315 145.75 197.148 143.75C193.732 140.667 188.482 140.917 185.398 144.333C182.315 147.75 182.565 153 185.982 156.083L186.065 156.167ZM111.065 156.167C116.565 161.167 122.482 163.667 128.398 163.833C134.315 164 140.648 161.833 147.065 156.25C150.565 153.25 150.898 148 147.898 144.5C144.898 141 139.648 140.667 136.148 143.667C133.565 145.917 131.232 147.25 128.815 147.167C126.482 147.167 124.315 145.75 122.148 143.75C118.732 140.667 113.482 140.917 110.398 144.333C107.315 147.75 107.565 153 110.982 156.083L111.065 156.167ZM33.1483 102.167C32.8983 102.833 32.565 103.583 32.2316 104.167C30.1483 107.833 27.2316 111.167 27.2316 111.167C24.2316 114.583 24.565 119.917 27.9817 122.917C31.4817 125.917 36.7317 125.583 39.7317 122.167C39.7317 122.167 45.315 115.667 48.1483 109.583C50.065 105.417 50.6483 101.167 49.815 98C48.8983 94.4167 45.4817 90.25 40.6483 86.6667C38.565 85.0833 35.2316 82.4167 33.6483 81.1667C33.8983 80.5 34.2316 79.75 34.565 79.1667C36.6483 75.5 39.565 72.1667 39.565 72.1667C42.565 68.75 42.2316 63.4167 38.815 60.4167C35.3983 57.4167 30.065 57.75 27.065 61.1667C27.065 61.1667 21.4816 67.6667 18.6483 73.75C16.7316 77.9167 16.1483 82.1667 16.9816 85.3333C17.8983 88.9167 21.3983 93.0833 26.1483 96.6667C28.2316 98.25 31.565 100.917 33.065 102.167H33.1483ZM299.815 102.167C299.565 102.833 299.232 103.583 298.898 104.167C296.815 107.833 293.898 111.167 293.898 111.167C290.898 114.583 291.232 119.917 294.648 122.917C298.148 125.917 303.398 125.583 306.398 122.167C306.398 122.167 311.982 115.667 314.815 109.583C316.732 105.417 317.315 101.167 316.482 98C315.565 94.4167 312.148 90.25 307.315 86.6667C305.232 85.0833 301.898 82.4167 300.315 81.1667C300.565 80.5 300.898 79.75 301.232 79.1667C303.315 75.5 306.232 72.1667 306.232 72.1667C309.232 68.75 308.898 63.4167 305.482 60.4167C302.065 57.4167 296.732 57.75 293.732 61.1667C293.732 61.1667 288.148 67.6667 285.315 73.75C283.398 77.9167 282.815 82.1667 283.648 85.3333C284.565 88.9167 288.065 93.0833 292.815 96.6667C294.898 98.25 298.232 100.917 299.732 102.167H299.815ZM111.732 31.3333C123.482 27 136.398 24.8333 150.065 25C154.648 25 158.398 28.8333 158.315 33.4167C158.232 38 154.482 41.75 149.898 41.6667C124.565 41.4167 102.315 50.5 87.065 67.5C74.6483 81.4167 67.065 100.417 66.1483 123.667C70.3983 120.25 75.4817 116.5 80.815 113C92.2317 105.667 105.232 99.9167 116.648 99.9167C140.648 99.9167 172.482 88.5 194.148 72.75C206.982 63.4167 216.565 52.8333 216.648 41.6667V41.5C216.648 30.3333 213.648 20 205.815 12.3333C198.398 5.16667 186.315 0 166.648 0C132.232 0 117.482 19.75 111.732 31.3333ZM231.232 53.3333C227.148 65 217.398 76.5 203.982 86.25C200.065 89.0833 195.898 91.75 191.565 94.3333C201.898 99.5 215.982 101.667 229.815 104.5C244.065 107.5 257.982 111.083 268.815 117.5C268.815 116.917 268.815 116.333 268.898 115.75C268.232 102.083 264.648 90 258.648 79.5833C254.148 71.8333 248.232 64.9167 241.148 59C238.065 56.9167 234.732 55.0833 231.232 53.3333ZM266.482 43.8333C266.232 44.5 265.898 45.25 265.565 45.8333C263.482 49.5 260.565 52.8333 260.565 52.8333C257.565 56.25 257.898 61.5833 261.315 64.5833C264.815 67.5833 270.065 67.25 273.065 63.8333C273.065 63.8333 278.648 57.3333 281.482 51.25C283.398 47.0833 283.982 42.8333 283.148 39.6667C282.232 36.0833 278.815 31.9167 273.982 28.3333C271.898 26.75 268.565 24.0833 266.982 22.8333C267.232 22.1667 267.565 21.4167 267.898 20.8333C269.982 17.1667 272.898 13.8333 272.898 13.8333C275.898 10.4167 275.565 5.08333 272.148 2.08333C268.732 -0.916667 263.398 -0.583332 260.398 2.83333C260.398 2.83333 254.815 9.33333 251.982 15.4167C250.065 19.5833 249.482 23.8333 250.315 27C251.232 30.5833 254.732 34.75 259.482 38.3333C261.565 39.9167 264.898 42.5833 266.398 43.8333H266.482ZM66.4816 43.8333C66.2316 44.5 65.8983 45.25 65.565 45.8333C63.4816 49.5 60.565 52.8333 60.565 52.8333C57.565 56.25 57.8983 61.5833 61.315 64.5833C64.815 67.5833 70.065 67.25 73.065 63.8333C73.065 63.8333 78.6483 57.3333 81.4817 51.25C83.3983 47.0833 83.9817 42.8333 83.1483 39.6667C82.2317 36.0833 78.815 31.9167 73.9817 28.3333C71.8983 26.75 68.565 24.0833 66.9817 22.8333C67.2317 22.1667 67.565 21.4167 67.8983 20.8333C69.9817 17.1667 72.8983 13.8333 72.8983 13.8333C75.8983 10.4167 75.565 5.08333 72.1483 2.08333C68.7317 -0.916667 63.3983 -0.583332 60.3983 2.83333C60.3983 2.83333 54.815 9.33333 51.9816 15.4167C50.065 19.5833 49.4816 23.8333 50.315 27C51.2316 30.5833 54.7317 34.75 59.4817 38.3333C61.565 39.9167 64.8983 42.5833 66.3983 43.8333H66.4816Z" fill="black"/>
  </svg>
);

// --- Target Audience Carousel Section ---
const TargetAudienceCarousel = () => {
  const professions = [
    {
      name: "Manicure / Nail Designer",
      SVGIcon: ManicureSVG,
    },
    {
      name: "Designer de Sobrancelhas",
      SVGIcon: DesignerSobrancelhasSVG,
    },
    {
      name: "Lash Designer",
      SVGIcon: LashDesignerSVG,
    },
    {
      name: "Esteticista",
      SVGIcon: EsteticistaSVG,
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
          Se você é...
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
          {/* Duplicate array multiple times for seamless loop without gaps */}
          {[...professions, ...professions, ...professions, ...professions].map((profession, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % professions.length) * 0.1 }}
              className="flex-shrink-0 w-[220px] sm:w-[240px] h-[320px] sm:h-[340px] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow duration-300 flex flex-col"
              style={{
                background: 'linear-gradient(180deg, #FFA364 0%, #FFB87D 40%, #FFD4AC 70%, #FFFFFF 100%)'
              }}
            >
              {/* Card Title */}
              <div className="p-5 pt-6">
                <span className="text-lg font-primary font-semibold text-[#1A1A1A] leading-tight block">
                  {profession.name}
                </span>
              </div>

              {/* Card SVG Illustration - Positioned at bottom */}
              <div className="flex-1 flex items-end justify-center">
                <profession.SVGIcon />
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
          className="text-4xl sm:text-5xl md:text-6xl font-primary font-medium text-center text-secondary"
        >
          Então, a lisa é para você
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
