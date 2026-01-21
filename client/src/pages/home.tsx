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
  Globe
} from "lucide-react";
import { useState } from "react";

// --- Navbar Component ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="bg-secondary/95 backdrop-blur-md text-secondary-foreground rounded-full px-6 py-3 flex items-center justify-between shadow-lg w-full max-w-[1200px] border border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-secondary font-bold text-lg font-primary">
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
              className="text-sm font-medium text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button className="rounded-full bg-white hover:bg-white/90 text-secondary font-bold px-6">
            Cadastrar-se
          </Button>
          <button className="md:hidden text-secondary-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 bg-secondary text-secondary-foreground rounded-3xl p-6 flex flex-col gap-4 md:hidden shadow-2xl border border-white/10 animate-in slide-in-from-top-4">
          {[
            { label: "Funcionalidades", href: "#features" },
            { label: "Como Usar", href: "#how-it-works" },
            { label: "Preços", href: "#pricing" }
          ].map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-lg font-medium hover:opacity-80 py-2"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="h-px bg-black/10 my-2" />
          <Button className="rounded-full bg-white hover:bg-white/90 text-secondary font-bold w-full">
            Cadastrar-se
          </Button>
        </div>
      )}
    </nav>
  );
};

// --- Hero Section ---
const Hero = () => {
  return (
    <section className="relative pt-40 pb-32 overflow-hidden bg-gradient-hero min-h-screen flex items-center">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge variant="outline" className="border-dark/10 text-dark-secondary bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            ✨ Introducing the future of design
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-extrabold font-primary text-dark leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Craft digital experiences that <span className="text-primary">inspire</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            A powerful design system that helps you build beautiful, consistent, and accessible web applications with speed and precision.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary-hover text-white px-8 h-14 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto">
              Start Building Free
            </Button>
            <Button variant="outline" size="lg" className="rounded-full border-dark/20 text-dark hover:bg-dark/5 px-8 h-14 text-lg w-full sm:w-auto">
              View Components
            </Button>
          </div>
        </div>
      </div>
      
      {/* Abstract Background Elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/20 blur-[120px] rounded-full translate-x-1/3 translate-y-1/4 pointer-events-none" />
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
