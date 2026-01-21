import { Link } from "wouter";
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
  ChevronDown
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Navbar Component ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="bg-white/95 backdrop-blur-md text-dark rounded-full px-6 py-3 flex items-center justify-between shadow-lg w-full max-w-[1200px] border border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg font-primary">
            L
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">Lisa</span>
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
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button className="rounded-full bg-dark text-white hover:bg-primary transition-colors font-bold px-6">
            Cadastrar-se
          </Button>
          <button className="md:hidden text-dark" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 bg-white text-dark rounded-3xl p-6 flex flex-col gap-4 md:hidden shadow-2xl border border-gray-100 animate-in slide-in-from-top-4">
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
          <div className="h-px bg-gray-100 my-2" />
          <Button className="rounded-full bg-dark text-white hover:bg-primary font-bold w-full">
            Cadastrar-se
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
      className="w-[2px] relative overflow-hidden bg-gradient-to-b from-[rgba(216,154,255,0.6)] to-[rgba(216,154,255,0.2)] ml-6"
      style={{ filter: "drop-shadow(0 0 4px rgba(216,154,255,0.4))" }}
    >
      <motion.div 
        animate={{ top: ["-100%", "100%"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 w-full h-8 bg-primary"
      />
    </motion.div>
    
    {label && (
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: delay + 0.4 }}
        className="mt-3 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border border-white/20 text-[10px] font-medium text-gray-500 flex items-center gap-1.5"
      >
        {label === "Recebendo..." && <span className="animate-pulse">...</span>}
        {label === "⚡ Processando" && <Zap className="w-3 h-3 text-green-500 fill-current" />}
        {label === "✓ Confirmado" && <CheckCircle className="w-3 h-3 text-primary" />}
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
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-[linear-gradient(180deg,#FFF5F0_0%,#FFE8E0_50%,#FFF0EB_100%)] min-h-screen flex items-center">
      <div className="container mx-auto max-w-[1400px] px-8 lg:px-20">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-20 items-center">
          
          {/* COLUMN 1 - Left Content */}
          <div className="relative z-10">
            <div className="space-y-2 overflow-hidden">
              {["Você cuida dos clientes.", "A Lisa cuida da sua"].map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 + (i * 0.1) }}
                  className="text-4xl md:text-7xl font-extrabold font-primary text-dark leading-[1.05] tracking-tight"
                >
                  {line}
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                className="text-4xl md:text-7xl font-extrabold font-primary text-primary leading-[1.05] tracking-tight"
              >
                agenda.
              </motion.div>
            </div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-gray-500 font-secondary leading-relaxed mt-6 max-w-[480px]"
            >
              Automatize seus agendamentos, organize seus horários e nunca mais perca um cliente por demora na resposta.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap items-center gap-4 mt-8"
            >
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary-hover text-white px-8 h-14 text-base font-semibold shadow-[0_4px_14px_rgba(216,154,255,0.4)] hover:-translate-y-0.5 transition-all duration-300">
                Começar Grátis
              </Button>
              <Button variant="outline" size="lg" className="rounded-full border-2 border-dark text-dark hover:bg-dark hover:text-white px-8 h-14 text-base font-semibold transition-all duration-300">
                Ver Demonstração
              </Button>
            </motion.div>
          </div>

          {/* COLUMN 2 - Vertical Workflow */}
          <div className="relative flex flex-col items-center">
            
            {/* BLOCK 1 - Scattered Messages */}
            <div className="w-full h-[200px] relative mb-8">
              {/* Curved SVG Connector Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(216,154,255,0.1)" />
                    <stop offset="50%" stopColor="rgba(216,154,255,0.6)" />
                    <stop offset="100%" stopColor="rgba(216,154,255,0.8)" />
                  </linearGradient>
                </defs>
                
                {/* Path 1: Top Center to Bottom Center */}
                <motion.path 
                  d="M200,60 C200,100 200,150 200,200"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                
                {/* Path 2: Left to Center */}
                <motion.path 
                  d="M80,120 C120,120 180,150 200,200"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.7 }}
                />
                
                {/* Path 3: Right to Center */}
                <motion.path 
                  d="M320,120 C280,120 220,150 200,200"
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.9 }}
                />

                {/* Animated Dots flowing along paths */}
                <circle r="3" fill="#D89AFF">
                  <animateMotion 
                    dur="2s" 
                    repeatCount="indefinite"
                    path="M200,60 C200,100 200,150 200,200"
                  />
                </circle>
                <circle r="3" fill="#D89AFF">
                  <animateMotion 
                    dur="2.5s" 
                    repeatCount="indefinite"
                    path="M80,120 C120,120 180,150 200,200"
                  />
                </circle>
                <circle r="3" fill="#D89AFF">
                  <animateMotion 
                    dur="2.2s" 
                    repeatCount="indefinite"
                    path="M320,120 C280,120 220,150 200,200"
                  />
                </circle>
              </svg>

              {[
                { 
                  icon: <div className="w-full h-full bg-[#25D366] flex items-center justify-center"><MessageCircle className="w-4 h-4 text-white fill-current" /></div>, 
                  text: "Oi, quero agendar um ...", 
                  time: "Agora",
                  status: true,
                  pos: "left-[50%] -translate-x-1/2 top-0",
                  delay: 0,
                  connectorLabel: "Recebendo..."
                },
                { 
                  icon: <div className="w-full h-full bg-gradient-to-tr from-[#f09433] to-[#bc1888] flex items-center justify-center"><Instagram className="w-4 h-4 text-white" /></div>, 
                  text: "Oi, quero fazer minha unha 💅", 
                  time: "2min",
                  status: false,
                  pos: "left-0 top-[60px]",
                  delay: 0.2,
                  connectorLabel: "Aguardando"
                },
                { 
                  icon: <div className="w-full h-full bg-[#0084FF] flex items-center justify-center"><MessageCircle className="w-4 h-4 text-white fill-current" /></div>, 
                  text: "Você tem horário essa semana?", 
                  time: "5min",
                  status: false,
                  pos: "right-0 top-[60px]",
                  delay: 0.4,
                  connectorLabel: "Processando"
                },
              ].map((msg, i) => (
                <div key={i} className={`absolute ${msg.pos} z-20 flex flex-col items-center w-[240px]`}>
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + msg.delay }}
                    className="w-full flex items-center gap-3 p-3 bg-[#18181B] rounded-xl border border-white/10 shadow-xl"
                  >
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                      {msg.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white/90 text-sm truncate font-secondary leading-snug">{msg.text}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-[10px] text-white/40">{msg.time}</span>
                      {msg.status && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" 
                        />
                      )}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + msg.delay }}
                    className="bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm border border-white/20 text-[9px] font-medium text-gray-500 mt-2 z-10"
                  >
                    {msg.connectorLabel}
                  </motion.div>
                </div>
              ))}
            </div>

            {/* BLOCK 2 - Lisa Hub */}
            <AnimatePresence>
              {showBlock2 && (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 12, stiffness: 100 }}
                  className="w-full flex flex-col items-center relative py-2 -mt-4 z-20"
                >
                  <div className="relative">
                    {/* Ambient Glow */}
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(216,154,255,0.25)_0%,transparent_70%)] blur-[40px] -z-10"
                    />
                    
                    <motion.div 
                      className="bg-gradient-to-br from-[#D89AFF] via-[#F0B8FF] to-[#FFD0E8] rounded-[24px] p-6 px-8 flex items-center gap-4 shadow-[0_20px_40px_rgba(216,154,255,0.3),0_0_0_1px_rgba(255,255,255,0.2)_inset,0_0_80px_rgba(216,154,255,0.15)] relative z-10"
                    >
                      <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border-[3px] border-white/50">
                        <User className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-white font-primary font-bold text-xl leading-tight drop-shadow-sm">Lisa</h3>
                        <p className="text-white/85 text-sm">Assistente Virtual</p>
                      </div>
                    </motion.div>
                  </div>
                  
                  <div className="mt-3 px-3.5 py-1.5 bg-white rounded-full shadow-sm flex items-center gap-2">
                    <motion.span 
                      animate={{ opacity: [1, 0.4, 1] }} 
                      transition={{ duration: 1.5, repeat: Infinity }} 
                      className="w-1.5 h-1.5 rounded-full bg-green-500" 
                    />
                    <span className="text-[10px] font-semibold text-green-600 uppercase tracking-wider">Processando</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showBlock2 && <Connector delay={1.8} label="⚡ Processando" />}
            </AnimatePresence>

            {/* BLOCK 3 - Chat Simulation */}
            <AnimatePresence>
              {showBlock3 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="w-[320px] bg-white rounded-[20px] p-5 shadow-[0_15px_35px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.04)] relative z-10"
                >
                  <div className="flex items-center gap-2 pb-3 mb-4 border-b border-gray-100">
                    <MessageCircle className="w-3 h-3 text-gray-400" />
                    <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Conversa em andamento</span>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    {/* Message 1 */}
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2.6 }}
                      className="bg-[#F4F4F5] p-3 px-4 rounded-2xl rounded-tl-none text-sm text-dark max-w-[85%] leading-relaxed"
                    >
                      Temos um horário amanhã às 14:00. Posso agendar para você?
                    </motion.div>
                    
                    {/* Message 2 */}
                    <motion.div 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3.2 }}
                      className="bg-gradient-to-br from-primary to-[#C77EF5] p-3 px-4 rounded-2xl rounded-tr-none text-sm text-white max-w-[85%] self-end shadow-[0_4px_12px_rgba(216,154,255,0.25)]"
                    >
                      Sim, pode agendar 😊
                    </motion.div>

                    {/* Message 3 */}
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3.8 }}
                      className="bg-[#F4F4F5] p-3 px-4 rounded-2xl rounded-tl-none text-sm text-dark max-w-[85%] flex items-center gap-2 group"
                    >
                      Perfeito! Horário confirmado para amanhã às 14h.
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ delay: 4.2 }}
                        className="bg-green-100 p-0.5 rounded-full"
                      >
                        <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showBlock3 && <Connector delay={4} label="✓ Confirmado" />}
            </AnimatePresence>

            {/* BLOCK 4 - Agenda Card */}
            <AnimatePresence>
              {showBlock4 && (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", damping: 15, stiffness: 100 }}
                  className="w-[340px] bg-white rounded-[20px] p-6 shadow-[0_25px_50px_rgba(0,0,0,0.1),0_0_0_1px_rgba(0,0,0,0.03)] border-l-[5px] border-secondary relative z-10 mt-2"
                >
                  <motion.div 
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", delay: 4.2 }}
                    className="absolute -top-2.5 -right-2.5 w-6 h-6 bg-secondary text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-[0_4px_12px_rgba(255,153,100,0.4)]"
                  >
                    3
                  </motion.div>

                  <h4 className="font-semibold text-dark text-lg flex items-center gap-2 mb-1">
                    Ei! <span className="text-xl">😊</span>
                  </h4>
                  <p className="text-gray-500 text-sm mb-5">Segue sua agenda de amanhã:</p>
                  
                  <div className="space-y-2.5">
                    {[
                      { time: "14:00", title: "Design de unhas", sub: "Mariana S. (****1234)", active: true },
                      { time: "14:30", title: "Horário livre", sub: "", active: false },
                      { time: "15:30", title: "Design de sobrancelha", sub: "Ana C. (****5678)", active: true },
                    ].map((item, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 4.4 + (i * 0.15) }}
                        className={`flex gap-4 items-center p-3.5 rounded-xl ${!item.active ? "bg-gray-100 border border-dashed border-gray-300" : "bg-[rgba(216,154,255,0.06)] border border-[rgba(216,154,255,0.15)]"}`}
                      >
                        <span className={`text-base font-semibold ${item.active ? "text-primary" : "text-gray-400"}`}>
                          {item.time}
                        </span>
                        <div>
                          <p className={`text-sm ${item.active ? "text-dark font-medium" : "text-gray-400 italic"}`}>{item.title}</p>
                          {item.sub && <p className="text-[11px] text-gray-400 mt-0.5">{item.sub}</p>}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>

      {/* Subtle Background Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 0.05,
            x: [0, 20, 0],
            y: [0, 40, 0]
          }}
          transition={{ 
            duration: 20 + i * 5, 
            repeat: Infinity,
            delay: i * 2 
          }}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 10 + i * 5,
            height: 10 + i * 5,
            background: i % 2 === 0 ? "var(--color-primary)" : "var(--color-secondary)",
            left: `${15 + i * 15}%`,
            top: `${20 + i * 12}%`,
          }}
        />
      ))}
    </section>
  );
};

// --- Features Section ---
const Features = () => {
  return (
    <section id="features" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-bold font-primary mb-4">Por que escolher a Lisa?</h2>
          <p className="text-gray-500 text-lg">Oferecemos as ferramentas necessárias para você focar no seu trabalho enquanto cuidamos da burocracia.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8 text-secondary" />,
              title: "Agilidade Total",
              desc: "Respostas instantâneas que garantem a satisfação do seu cliente desde o primeiro contato."
            },
            {
              icon: <Shield className="w-8 h-8 text-primary" />,
              title: "Segurança Garantida",
              desc: "Seus dados e os de seus clientes protegidos com os mais altos padrões do mercado."
            },
            {
              icon: <Globe className="w-8 h-8 text-accent-blue" />,
              title: "Multi-canal",
              desc: "Integração completa com WhatsApp, Instagram e Facebook em um só lugar."
            }
          ].map((feature, i) => (
            <Card key={i} className="border-none shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 group">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-primary">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Testimonials Section ---
const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-4xl font-bold font-primary">Amada por Profissionais</h2>
          <div className="hidden md:flex gap-2">
            <Button variant="outline" size="icon" className="rounded-full rounded-r-none border-r-0">←</Button>
            <Button variant="outline" size="icon" className="rounded-full rounded-l-none">→</Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8 flex flex-col gap-6">
                <div className="flex gap-1 text-accent-pink">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg text-gray-600 leading-relaxed italic">
                  "A Lisa transformou minha rotina. Hoje consigo atender 30% mais clientes sem me estressar com o WhatsApp."
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <Avatar>
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} />
                    <AvatarFallback>U{i}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-dark">Dra. Ana Paula</p>
                    <p className="text-sm text-gray-500">Dermatologista</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- How It Works Section ---
const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-32 bg-gradient-blue relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Badge className="bg-white/50 backdrop-blur text-primary mb-6 hover:bg-white/60">Fluxo de Trabalho</Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-primary mb-6 text-dark">
            Simples e Inteligente
          </h2>
          <p className="text-lg text-gray-600">
            Um fluxo contínuo desenhado para eliminar a fricção entre você e seu cliente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            {[
              { num: "01", title: "Conecte", text: "Vincule suas redes sociais e WhatsApp à Lisa em poucos segundos." },
              { num: "02", title: "Configure", text: "Defina seus horários e serviços de forma personalizada." },
              { num: "03", title: "Relaxe", text: "A Lisa assume as conversas e mantém sua agenda sempre atualizada." }
            ].map((step, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center font-bold text-primary shadow-sm group-hover:scale-110 transition-transform">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-xl font-bold font-primary mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="relative">
            <div className="bg-white rounded-3xl p-2 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="bg-gray-100 rounded-2xl h-[400px] w-full flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-holographic opacity-50" />
                <div className="relative z-10 text-center space-y-4">
                  <div className="w-24 h-24 bg-white rounded-full mx-auto shadow-lg flex items-center justify-center">
                    <span className="text-4xl">🤖</span>
                  </div>
                  <div className="bg-white/80 backdrop-blur px-6 py-2 rounded-full shadow-sm text-sm font-medium">
                    IA em Ação
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Footer ---
const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-32 pb-12 rounded-t-[3rem] mt-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-24">
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-7xl font-primary font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              Lisa.
            </h2>
            <p className="text-gray-400 max-w-sm text-lg">
              Empoderando profissionais a focar no que realmente importa.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6">Produto</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Funcionalidades</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrações</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Preços</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Novidades</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6">Empresa</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-sm">© 2024 Lisa AI. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacidade</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Termos</a>
            <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-gray-300">
              lisa.ai
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-secondary selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Features />
      <Testimonials />
      <HowItWorks />
      
      {/* CTA Section */}
      <section id="pricing" className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-dark rounded-[2.5rem] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-50 pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-6xl font-primary font-bold text-white leading-tight">
                Pronto para transformar sua rotina?
              </h2>
              <p className="text-xl text-gray-400">
                Junte-se a milhares de profissionais que já usam a Lisa.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button size="lg" className="rounded-full bg-white text-dark hover:bg-gray-100 px-8 h-16 text-lg w-full sm:w-auto font-bold">
                  Começar agora
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
