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
  User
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

// --- Hero Section ---
const Hero = () => {
  const [lisaState, setLisaState] = useState<"responding" | "scheduling" | "organizing">("responding");
  const [cycleCount, setCycleCount] = useState(0);

  useEffect(() => {
    // State machine logic
    let timeout: NodeJS.Timeout;
    
    if (lisaState === "responding") {
      timeout = setTimeout(() => setLisaState("scheduling"), 3000);
    } else if (lisaState === "scheduling") {
      timeout = setTimeout(() => setLisaState("organizing"), 5000);
    } else if (lisaState === "organizing") {
      timeout = setTimeout(() => {
        setLisaState("responding");
        setCycleCount(c => c + 1);
      }, 3000);
    }
    
    return () => clearTimeout(timeout);
  }, [lisaState]);

  // Message Cards Data
  const messages = [
    {
      icon: <MessageCircle className="w-4 h-4 text-white" fill="#25D366" stroke="none" />,
      bg: "bg-[#25D366]",
      text: "Oi, quero agendar um horário 😊",
      time: "Agora",
      delay: 0
    },
    {
      icon: <Instagram className="w-4 h-4 text-white" />,
      bg: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]",
      text: "Oi, quero fazer minha unha 💅",
      time: "2m",
      delay: 0.15
    },
    {
      icon: <Facebook className="w-4 h-4 text-white" fill="white" stroke="none" />,
      bg: "bg-[#0084FF]",
      text: "Você tem horário essa semana?",
      time: "5m",
      delay: 0.3
    }
  ];

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-hero min-h-screen flex items-center px-6">
      <div className="container mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* COLUMN 1 - Left Content */}
          <div className="relative z-10 max-w-[600px]">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="text-4xl md:text-6xl font-extrabold font-primary text-dark leading-[1.1] tracking-tight mb-8"
            >
              Você cuida dos clientes. A Lisa cuida da sua <span className="text-primary">agenda</span>.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10"
            >
              Automatize seus agendamentos, organize seus horários e nunca mais perca um cliente por demora na resposta.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary-hover text-white px-8 h-14 text-lg font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                Começar Grátis
              </Button>
              <Button variant="outline" size="lg" className="rounded-full border-dark/10 bg-white/50 backdrop-blur-sm text-dark hover:bg-white px-8 h-14 text-lg font-medium">
                Ver Demonstração
              </Button>
            </motion.div>
          </div>

          {/* COLUMN 2 - Right Visual Flow */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative bg-dark rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 min-h-[500px] md:min-h-[600px] overflow-hidden shadow-2xl border border-white/5"
          >
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.03]" />
            
            {/* BLOCK 1 - Incoming Messages */}
            <div className="absolute top-8 left-8 z-10">
              <div className="relative">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 + msg.delay, duration: 0.5 }}
                    className={`absolute top-0 left-0 w-[240px] md:w-[260px] bg-[#2A2A2A] border border-white/10 rounded-xl p-3 md:p-4 shadow-lg flex items-start gap-3 transform hover:-translate-y-1 transition-transform duration-300 origin-top-left`}
                    style={{ 
                      top: i * 15, 
                      left: i * 10,
                      zIndex: 3 - i,
                      rotate: i === 1 ? -3 : i === 2 ? 2 : 0
                    }}
                  >
                    <div className={`w-8 h-8 rounded-full ${msg.bg} flex items-center justify-center flex-shrink-0`}>
                      {msg.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs md:text-sm truncate">{msg.text}</p>
                      <p className="text-gray-500 text-[10px] mt-1">{msg.time}</p>
                    </div>
                    {i === 0 && <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5" />}
                  </motion.div>
                ))}
              </div>
              
              {/* Connection Line to Lisa */}
              <svg className="absolute top-20 left-[180px] w-32 h-32 pointer-events-none opacity-40 hidden md:block" style={{ zIndex: 0 }}>
                <path 
                  d="M0,0 C50,0 50,100 100,100" 
                  fill="none" 
                  stroke="var(--color-primary)" 
                  strokeWidth="2" 
                  strokeDasharray="4 4"
                  className="animate-dash"
                />
              </svg>
            </div>

            {/* BLOCK 2 - Lisa Hub (Center) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <motion.div 
                animate={{ 
                  scale: [1, 1.02, 1],
                  boxShadow: [
                    "0 20px 40px rgba(0,0,0,0.2), 0 0 40px rgba(216, 154, 255, 0.3)",
                    "0 20px 40px rgba(0,0,0,0.2), 0 0 60px rgba(216, 154, 255, 0.5)",
                    "0 20px 40px rgba(0,0,0,0.2), 0 0 40px rgba(216, 154, 255, 0.3)"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-1 shadow-xl relative"
              >
                <div className="bg-dark/20 backdrop-blur-sm rounded-xl p-4 md:p-5 flex flex-col items-center text-center w-[140px] md:w-[160px]">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center mb-3 shadow-md">
                    <User className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                  </div>
                  <h3 className="text-white font-bold text-lg">Lisa</h3>
                  <p className="text-white/70 text-xs">Assistente Virtual</p>
                </div>
              </motion.div>

              {/* Status Indicator */}
              <motion.div 
                className="mt-4 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-medium border border-white/5 backdrop-blur-md transition-colors duration-500"
                animate={{
                  backgroundColor: 
                    lisaState === "responding" ? "rgba(34, 197, 94, 0.2)" :
                    lisaState === "scheduling" ? "rgba(234, 179, 8, 0.2)" :
                    "rgba(59, 130, 246, 0.2)"
                }}
              >
                <div 
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                    lisaState === "responding" ? "bg-green-500" :
                    lisaState === "scheduling" ? "bg-yellow-500" :
                    "bg-blue-500"
                  }`} 
                />
                <span className="text-white/90">
                  {lisaState === "responding" ? "Respondendo..." :
                   lisaState === "scheduling" ? "Agendando..." :
                   "Organizando ✓"}
                </span>
              </motion.div>
            </div>

            {/* BLOCK 3 - Conversation / Action (Right side) */}
            <div className="absolute top-[20%] right-4 md:right-8 w-[240px] md:w-[280px] z-10 h-[220px]">
              <AnimatePresence mode="wait">
                {lisaState === "responding" && (
                  <motion.div
                    key="state-responding"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white rounded-xl rounded-tl-none p-4 shadow-xl relative mt-12 ml-4"
                  >
                    <div className="flex gap-1 mb-2">
                      <motion.div 
                        animate={{ y: [0, -3, 0] }} 
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} 
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full" 
                      />
                      <motion.div 
                        animate={{ y: [0, -3, 0] }} 
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} 
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full" 
                      />
                      <motion.div 
                        animate={{ y: [0, -3, 0] }} 
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} 
                        className="w-1.5 h-1.5 bg-gray-400 rounded-full" 
                      />
                    </div>
                    <p className="text-dark text-sm font-medium">Claro! Vou verificar um horário 😊</p>
                    
                    {/* Tail */}
                    <div className="absolute top-0 -left-2 w-0 h-0 border-t-[10px] border-t-white border-l-[10px] border-l-transparent transform rotate-90" />
                  </motion.div>
                )}

                {lisaState === "scheduling" && (
                  <motion.div
                    key="state-scheduling"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="bg-white p-3 rounded-lg rounded-tl-none text-sm text-dark shadow-md max-w-[90%]"
                    >
                      Temos um horário amanhã às 14:00.
                    </motion.div>
                    
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5 }}
                      className="bg-primary p-3 rounded-lg rounded-tr-none text-sm text-white shadow-md ml-auto max-w-[90%]"
                    >
                      Sim, pode agendar 😊
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 3 }}
                      className="bg-white p-3 rounded-lg rounded-tl-none text-sm text-dark shadow-md max-w-[90%]"
                    >
                      Perfeito! Agendado. ✅
                    </motion.div>
                  </motion.div>
                )}

                {lisaState === "organizing" && (
                  <motion.div
                    key="state-organizing"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-dark-secondary border border-white/10 rounded-xl p-4 w-full"
                  >
                    <div className="grid grid-cols-3 gap-2">
                      {[...Array(9)].map((_, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0.3 }}
                          animate={{ 
                            opacity: [0.3, 0.8, 0.3], 
                            backgroundColor: i % 2 === 0 ? "var(--color-primary)" : "rgba(255,255,255,0.2)"
                          }}
                          transition={{ 
                            delay: i * 0.1, 
                            duration: 1.5,
                            repeat: Infinity
                          }}
                          className="h-8 rounded-md"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* BLOCK 4 - Final Output (Bottom Right) */}
            <AnimatePresence>
              {cycleCount > 0 && (
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  className="absolute bottom-8 right-8 z-30"
                >
                  <div className="bg-white rounded-xl shadow-2xl p-5 w-[280px] border-l-4 border-primary relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    {/* Badge */}
                    <div className="absolute top-4 right-4 w-3 h-3 bg-secondary rounded-full animate-pulse" />
                    
                    <h4 className="font-semibold text-dark text-lg mb-1">Ei! 😊</h4>
                    <p className="text-gray-500 text-xs mb-4">Segue sua agenda de amanhã:</p>
                    
                    <div className="space-y-3">
                      <div className="flex gap-3 items-start border-b border-gray-100 pb-2">
                        <div className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-bold whitespace-nowrap">
                          14:00
                        </div>
                        <div>
                          <p className="text-dark text-sm font-semibold">Design de unhas</p>
                          <p className="text-gray-400 text-xs">Mariana S. (****1234)</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-3 items-center py-1 opacity-50 border border-dashed border-gray-200 rounded p-1 bg-gray-50">
                        <div className="text-gray-400 text-xs px-2">14:30</div>
                        <p className="text-gray-400 text-xs italic">Horário livre</p>
                      </div>

                      <div className="flex gap-3 items-start pt-1">
                        <div className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-bold whitespace-nowrap">
                          15:30
                        </div>
                        <div>
                          <p className="text-dark text-sm font-semibold">Design de sobrancelha</p>
                          <p className="text-gray-400 text-xs">Ana C. (****5678)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Features Section ---
const Features = () => {
  return (
    <section id="features" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-bold font-primary mb-4">Why Choose Us?</h2>
          <p className="text-gray-500 text-lg">We provide the tools you need to build faster, better, and more efficiently.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Zap className="w-8 h-8 text-secondary" />,
              title: "Lightning Fast",
              desc: "Optimized for performance with zero-runtime overhead styling solutions."
            },
            {
              icon: <Shield className="w-8 h-8 text-primary" />,
              title: "Secure by Default",
              desc: "Enterprise-grade security built into every component and pattern."
            },
            {
              icon: <Globe className="w-8 h-8 text-accent-blue" />,
              title: "Global Scale",
              desc: "Deploy anywhere with our edge-ready infrastructure and CDN."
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
          <h2 className="text-4xl font-bold font-primary">Loved by Developers</h2>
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
                  "This design system completely transformed how our team works. We're shipping features 3x faster now."
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <Avatar>
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} />
                    <AvatarFallback>U{i}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-dark">Alex Designer</p>
                    <p className="text-sm text-gray-500">Product Manager @ Tech</p>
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
          <Badge className="bg-white/50 backdrop-blur text-primary mb-6 hover:bg-white/60">Workflow</Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-primary mb-6 text-dark">
            From Concept to Code
          </h2>
          <p className="text-lg text-gray-600">
            A seamless workflow designed to bridge the gap between design and engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            {[
              { num: "01", title: "Design", text: "Start with our Figma kit and customize tokens to match your brand identity." },
              { num: "02", title: "Export", text: "Automatically generate CSS variables and Tailwind config with one click." },
              { num: "03", title: "Build", text: "Use our pre-built React components to assemble your UI in record time." }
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
                    <span className="text-4xl">🎨</span>
                  </div>
                  <div className="bg-white/80 backdrop-blur px-6 py-2 rounded-full shadow-sm text-sm font-medium">
                    Auto-generated Code
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce duration-[3000ms]">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <CheckCircle size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Status</p>
                <p className="font-bold text-dark">Export Ready</p>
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
              Replit.
            </h2>
            <p className="text-gray-400 max-w-sm text-lg">
              Empowering designers and developers to build the web of tomorrow, today.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6">Product</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6">Company</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-sm">© 2024 Replit Design. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-gray-300">
              replit.design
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
                Ready to transform your workflow?
              </h2>
              <p className="text-xl text-gray-400">
                Join thousands of designers and developers building the future.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button size="lg" className="rounded-full bg-white text-dark hover:bg-gray-100 px-8 h-16 text-lg w-full sm:w-auto font-bold">
                  Get Started Now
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
