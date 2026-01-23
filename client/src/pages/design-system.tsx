import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  ArrowRight,
  Check,
  AlertCircle,
  Info,
  Star,
  Zap,
  Shield,
  Globe,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  Copy,
  Heart,
  Sparkles,
  ChevronRight,
  Bell,
  Settings,
  MessageCircle
} from "lucide-react";
import { useState } from "react";

// Helper component for displaying code/reference
const ComponentLabel = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <div className="relative group">
    <div className="absolute -top-3 left-4 bg-primary text-white text-[10px] font-mono px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10">
      {id}
    </div>
    {children}
  </div>
);

// Section Header
const SectionHeader = ({ title, description }: { title: string; description?: string }) => (
  <div className="mb-8 pb-4 border-b border-border">
    <h2 className="text-3xl font-primary font-bold text-foreground">{title}</h2>
    {description && <p className="text-muted-foreground mt-2">{description}</p>}
  </div>
);

// MarcaTexto (Double Highlight) Component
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

export default function DesignSystem() {
  const [progress, setProgress] = useState(65);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-primary text-2xl font-bold text-primary">Lisa</span>
            <Badge variant="outline">Design System</Badge>
          </div>
          <Button variant="outline" size="sm" asChild>
            <a href="/">Voltar ao Site</a>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-[1400px]">
        {/* Intro */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h1 className="text-5xl font-primary font-bold mb-4">Design System</h1>
          <p className="text-xl text-muted-foreground">
            Biblioteca visual de componentes. Passe o mouse para ver o ID de referência.
            <br />Use: <code className="bg-muted px-2 py-1 rounded text-sm">"Use Card-01 no CTA principal"</code>
          </p>
        </div>

        {/* ============================================ */}
        {/* MARCA TEXTO (HIGHLIGHTER) */}
        {/* ============================================ */}
        <section className="mb-20" id="marca-texto">
          <SectionHeader
            title="Marca Texto"
            description="Text Background Badge - fundo sólido com bordas arredondadas atrás do texto"
          />

          <div className="space-y-8">
            {/* Default - Sky Blue */}
            <ComponentLabel id="MarcaTexto-Default">
              <Card className="p-8">
                <p className="text-xs text-muted-foreground mb-6 font-mono">Default - Sky Blue (#B8DCF0)</p>
                <p className="text-4xl md:text-5xl font-primary text-[#1A1A1A]">
                  <MarcaTexto>Do seu jeito.</MarcaTexto>
                </p>
              </Card>
            </ComponentLabel>

            {/* Em contexto - Hero */}
            <ComponentLabel id="MarcaTexto-Hero-Context">
              <Card className="p-10">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Contexto: Hero Section</p>
                <h1 className="text-4xl md:text-6xl font-primary text-[#1A1A1A] leading-tight">
                  <span className="block mb-2">Sonhe. Mapeie. Construa. Compartilhe.</span>
                  <MarcaTexto>Do seu jeito.</MarcaTexto>
                </h1>
              </Card>
            </ComponentLabel>

            {/* Variações de Cor */}
            <ComponentLabel id="MarcaTexto-Colors">
              <Card className="p-8">
                <p className="text-xs text-muted-foreground mb-6 font-mono">Variações de Cor</p>
                <div className="space-y-6">
                  <p className="text-3xl font-primary">
                    <MarcaTexto color="#B8DCF0">Sky Blue (Default)</MarcaTexto>
                  </p>
                  <p className="text-3xl font-primary">
                    <MarcaTexto color="#FFDAB8">Light Orange</MarcaTexto>
                  </p>
                  <p className="text-3xl font-primary">
                    <MarcaTexto color="#B8E8DC">Light Teal</MarcaTexto>
                  </p>
                  <p className="text-3xl font-primary">
                    <MarcaTexto color="#FBCFE8">Pink</MarcaTexto>
                  </p>
                  <p className="text-3xl font-primary">
                    <MarcaTexto color="#FEF08A">Yellow</MarcaTexto>
                  </p>
                </div>
              </Card>
            </ComponentLabel>

            {/* Em fundo colorido */}
            <ComponentLabel id="MarcaTexto-Orange-BG">
              <div className="p-8 bg-[#FFA364] rounded-xl">
                <p className="text-xs text-white/70 mb-4 font-mono">Em fundo laranja</p>
                <p className="text-4xl md:text-5xl font-primary text-[#1A1A1A]">
                  <MarcaTexto color="#FBCFE8">A lisa responde,</MarcaTexto>
                </p>
              </div>
            </ComponentLabel>

            {/* Código de uso */}
            <Card className="p-6 bg-[#1A1A1A] text-white">
              <p className="text-xs text-gray-400 mb-4 font-mono">Como usar:</p>
              <pre className="text-sm text-green-400 overflow-x-auto">
{`// Uso básico (cor padrão: Sky Blue)
<MarcaTexto>Do seu jeito.</MarcaTexto>

// Com cor customizada
<MarcaTexto color="#FFDAB8">
  Texto destacado
</MarcaTexto>

// Props:
// - color: string (default: "#B8DCF0")
// - className: string (classes adicionais)

// Estilos aplicados:
// - padding: 4px 10px
// - borderRadius: 4px
// - fontWeight: bold
// - boxDecorationBreak: clone (multi-line)`}
              </pre>
            </Card>
          </div>
        </section>

        {/* ============================================ */}
        {/* COLORS */}
        {/* ============================================ */}
        <section className="mb-20" id="colors">
          <SectionHeader
            title="Cores"
            description="Paleta de cores do projeto Lisa"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "Primary", class: "bg-primary", hex: "#9D4EDD", id: "Color-Primary" },
              { name: "Primary Hover", class: "bg-primary-hover", hex: "#8B3DD0", id: "Color-Primary-Hover" },
              { name: "Secondary", class: "bg-secondary", hex: "#FF6B35", id: "Color-Secondary" },
              { name: "Background", class: "bg-background border", hex: "#FAF9F8", id: "Color-Background" },
              { name: "Foreground", class: "bg-foreground", hex: "#0A0A0B", id: "Color-Foreground" },
              { name: "Muted", class: "bg-muted", hex: "#F3F3F4", id: "Color-Muted" },
              { name: "Accent", class: "bg-accent", hex: "#F8F5FC", id: "Color-Accent" },
              { name: "Destructive", class: "bg-destructive", hex: "#EF4444", id: "Color-Destructive" },
              { name: "Card", class: "bg-card border", hex: "#FFFFFF", id: "Color-Card" },
              { name: "Border", class: "bg-border", hex: "#E4E4E7", id: "Color-Border" },
              { name: "Ring", class: "bg-ring", hex: "#9D4EDD", id: "Color-Ring" },
              { name: "Muted Text", class: "bg-muted-foreground", hex: "#71717A", id: "Color-Muted-FG" },
            ].map((color) => (
              <ComponentLabel key={color.id} id={color.id}>
                <div className="group cursor-pointer">
                  <div className={`h-20 rounded-xl ${color.class} shadow-sm mb-2 transition-transform group-hover:scale-105`} />
                  <p className="font-medium text-sm">{color.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">{color.hex}</p>
                </div>
              </ComponentLabel>
            ))}
          </div>
        </section>

        {/* ============================================ */}
        {/* TYPOGRAPHY */}
        {/* ============================================ */}
        <section className="mb-20" id="typography">
          <SectionHeader
            title="Tipografia"
            description="Instrument Serif (headings) + Plus Jakarta Sans (body)"
          />

          <div className="space-y-8">
            <ComponentLabel id="Typo-H1">
              <div className="p-6 bg-card rounded-xl border">
                <p className="text-xs text-muted-foreground mb-2 font-mono">H1 - Instrument Serif</p>
                <h1 className="text-6xl font-primary">Sua agenda, automatizada</h1>
              </div>
            </ComponentLabel>

            <ComponentLabel id="Typo-H2">
              <div className="p-6 bg-card rounded-xl border">
                <p className="text-xs text-muted-foreground mb-2 font-mono">H2 - Instrument Serif</p>
                <h2 className="text-4xl font-primary">Tudo que você precisa</h2>
              </div>
            </ComponentLabel>

            <ComponentLabel id="Typo-H3">
              <div className="p-6 bg-card rounded-xl border">
                <p className="text-xs text-muted-foreground mb-2 font-mono">H3 - Instrument Serif</p>
                <h3 className="text-2xl font-primary">Respostas Instantâneas</h3>
              </div>
            </ComponentLabel>

            <ComponentLabel id="Typo-Body">
              <div className="p-6 bg-card rounded-xl border">
                <p className="text-xs text-muted-foreground mb-2 font-mono">Body - Plus Jakarta Sans</p>
                <p className="text-lg font-secondary text-muted-foreground">
                  A Lisa atende seus clientes no WhatsApp e Instagram 24/7, garantindo que você nunca perca um agendamento.
                </p>
              </div>
            </ComponentLabel>

            <ComponentLabel id="Typo-Italic">
              <div className="p-6 bg-card rounded-xl border">
                <p className="text-xs text-muted-foreground mb-2 font-mono">Italic Accent</p>
                <h2 className="text-4xl font-primary">
                  Quem usa, <span className="italic text-primary">não larga.</span>
                </h2>
              </div>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* BUTTONS */}
        {/* ============================================ */}
        <section className="mb-20" id="buttons">
          <SectionHeader
            title="Botões"
            description="Todas as variantes de botões disponíveis"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Primary Buttons */}
            <ComponentLabel id="Btn-Primary">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Primary (Default)</p>
                <div className="flex flex-wrap gap-3">
                  <Button>Começar Agora</Button>
                  <Button size="sm">Pequeno</Button>
                  <Button size="lg">Grande</Button>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Btn-Primary-Icon">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Primary + Icon</p>
                <div className="flex flex-wrap gap-3">
                  <Button>Próximo <ArrowRight className="w-4 h-4" /></Button>
                  <Button><Zap className="w-4 h-4" /> Ativar</Button>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Btn-Secondary">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Secondary</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary">Secundário</Button>
                  <Button variant="secondary" size="sm">Pequeno</Button>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Btn-Outline">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Outline</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline">Ver Mais</Button>
                  <Button variant="outline"><Settings className="w-4 h-4" /> Config</Button>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Btn-Ghost">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Ghost</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="ghost">Saiba Mais <ChevronRight className="w-4 h-4" /></Button>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Btn-Destructive">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Destructive</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="destructive">Excluir</Button>
                  <Button variant="destructive" size="sm">Cancelar</Button>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Btn-Link">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Link</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="link">Ver termos</Button>
                  <Button variant="link">Saiba mais</Button>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Btn-Rounded">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Rounded (Pill)</p>
                <div className="flex flex-wrap gap-3">
                  <Button className="rounded-full">Começar Grátis</Button>
                  <Button variant="outline" className="rounded-full">Demo</Button>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Btn-Icon-Only">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Icon Only</p>
                <div className="flex flex-wrap gap-3">
                  <Button size="icon"><Bell className="w-4 h-4" /></Button>
                  <Button size="icon" variant="outline"><Settings className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost"><Heart className="w-4 h-4" /></Button>
                </div>
              </Card>
            </ComponentLabel>
          </div>

          {/* Special CTAs */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <ComponentLabel id="CTA-Hero-Primary">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
                <p className="text-xs text-muted-foreground mb-4 font-mono">CTA Hero Style</p>
                <Button size="lg" className="rounded-full bg-[#1A1A1A] hover:bg-[#333333] text-white px-10 h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  Começar Grátis
                </Button>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="CTA-Hero-Ghost">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
                <p className="text-xs text-muted-foreground mb-4 font-mono">CTA Ghost + Arrow</p>
                <Button variant="ghost" size="lg" className="rounded-full text-[#1A1A1A] hover:bg-white/30 px-8 h-14 text-lg font-medium group">
                  Ver Demonstração <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Card>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* CARDS */}
        {/* ============================================ */}
        <section className="mb-20" id="cards">
          <SectionHeader
            title="Cards"
            description="Componentes de card para diferentes contextos"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Basic Card */}
            <ComponentLabel id="Card-01-Basic">
              <Card>
                <CardHeader>
                  <CardTitle>Card Básico</CardTitle>
                  <CardDescription>Descrição do card aqui</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Conteúdo do card com informações relevantes.</p>
                </CardContent>
                <CardFooter>
                  <Button size="sm">Ação</Button>
                </CardFooter>
              </Card>
            </ComponentLabel>

            {/* Feature Card */}
            <ComponentLabel id="Card-02-Feature">
              <Card className="border-none shadow-lg">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-primary mb-2">Respostas Instantâneas</h3>
                  <p className="text-muted-foreground">
                    Não deixe seu cliente esperando. A Lisa responde em segundos.
                  </p>
                </CardContent>
              </Card>
            </ComponentLabel>

            {/* Dark Feature Card */}
            <ComponentLabel id="Card-03-Dark">
              <Card className="bg-[#111] text-white border-none">
                <CardContent className="p-6">
                  <Shield className="w-8 h-8 text-secondary mb-4" />
                  <h3 className="text-xl font-bold font-primary mb-2">Dados Seguros</h3>
                  <p className="text-white/60 text-sm">Criptografia de ponta a ponta.</p>
                </CardContent>
              </Card>
            </ComponentLabel>

            {/* Accent Card */}
            <ComponentLabel id="Card-04-Accent">
              <Card className="bg-secondary text-white border-none">
                <CardContent className="p-6">
                  <Globe className="w-8 h-8 text-white mb-4" />
                  <h3 className="text-xl font-bold font-primary mb-2">Omnichannel</h3>
                  <p className="text-white/80 text-sm">WhatsApp, Instagram e Facebook.</p>
                </CardContent>
              </Card>
            </ComponentLabel>

            {/* Pricing Card */}
            <ComponentLabel id="Card-05-Pricing">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-2xl">Plano Pro</CardTitle>
                  <CardDescription>Para profissionais</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <span className="text-5xl font-primary font-bold">R$79</span>
                    <span className="text-muted-foreground">/mês</span>
                  </div>
                  <ul className="space-y-2 text-sm text-left">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Agendamentos ilimitados</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> WhatsApp + Instagram</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Suporte prioritário</li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Assinar</Button>
                </CardFooter>
              </Card>
            </ComponentLabel>

            {/* Testimonial Card */}
            <ComponentLabel id="Card-06-Testimonial">
              <Card className="bg-muted border-none">
                <CardContent className="p-6">
                  <div className="mb-4">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 inline-block mr-1 fill-primary text-primary" />)}
                  </div>
                  <p className="text-lg font-medium font-primary mb-4">"Meus clientes amam a rapidez. A agenda nunca esteve tão cheia."</p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="https://i.pravatar.cc/100?img=5" />
                      <AvatarFallback>CM</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-sm">Carlos M.</p>
                      <p className="text-xs text-muted-foreground">Barbearia Vintage</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ComponentLabel>

            {/* Stats Card */}
            <ComponentLabel id="Card-07-Stats">
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-5xl font-primary font-bold text-primary mb-2">2,000+</p>
                  <p className="text-muted-foreground">Profissionais usando Lisa</p>
                </CardContent>
              </Card>
            </ComponentLabel>

            {/* Notification Card */}
            <ComponentLabel id="Card-08-Notification">
              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Novo Agendamento</p>
                    <p className="font-bold">Design de Unhas</p>
                    <p className="text-sm text-muted-foreground">Amanhã, 14:00</p>
                  </div>
                </CardContent>
              </Card>
            </ComponentLabel>

            {/* Glass Card */}
            <ComponentLabel id="Card-09-Glass">
              <div className="p-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl">
                <Card className="bg-white/70 backdrop-blur-lg border-white/40">
                  <CardContent className="p-6">
                    <Sparkles className="w-6 h-6 text-primary mb-3" />
                    <h3 className="font-bold mb-2">Card Glassmorphism</h3>
                    <p className="text-sm text-muted-foreground">Efeito de vidro fosco</p>
                  </CardContent>
                </Card>
              </div>
            </ComponentLabel>
          </div>

          {/* Large Feature Card */}
          <div className="mt-8">
            <ComponentLabel id="Card-10-Bento-Large">
              <Card className="border-none shadow-none bg-white overflow-hidden relative min-h-[300px]">
                <CardContent className="p-10 relative z-10">
                  <div className="space-y-4 max-w-md">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                      <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-3xl font-primary font-bold">Respostas Instantâneas</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      Não deixe seu cliente esperando. A Lisa responde em segundos, tira dúvidas e fecha o agendamento enquanto você trabalha.
                    </p>
                    <Button className="mt-4">Saiba Mais <ArrowRight className="w-4 h-4" /></Button>
                  </div>
                </CardContent>
                {/* Decorative element */}
                <div className="absolute right-0 bottom-0 w-[40%] h-[80%] bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-3xl" />
              </Card>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* BADGES */}
        {/* ============================================ */}
        <section className="mb-20" id="badges">
          <SectionHeader
            title="Badges"
            description="Tags e indicadores"
          />

          <div className="flex flex-wrap gap-4">
            <ComponentLabel id="Badge-Default">
              <Badge>Default</Badge>
            </ComponentLabel>
            <ComponentLabel id="Badge-Secondary">
              <Badge variant="secondary">Secondary</Badge>
            </ComponentLabel>
            <ComponentLabel id="Badge-Outline">
              <Badge variant="outline">Outline</Badge>
            </ComponentLabel>
            <ComponentLabel id="Badge-Destructive">
              <Badge variant="destructive">Destructive</Badge>
            </ComponentLabel>
            <ComponentLabel id="Badge-Icon">
              <Badge><Sparkles className="w-3 h-3 mr-1" /> Com Ícone</Badge>
            </ComponentLabel>
            <ComponentLabel id="Badge-Success">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Online</Badge>
            </ComponentLabel>
            <ComponentLabel id="Badge-Warning">
              <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-none">Pendente</Badge>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* ALERTS */}
        {/* ============================================ */}
        <section className="mb-20" id="alerts">
          <SectionHeader
            title="Alerts"
            description="Mensagens de feedback e notificação"
          />

          <div className="space-y-4 max-w-2xl">
            <ComponentLabel id="Alert-Default">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Informação</AlertTitle>
                <AlertDescription>
                  Este é um alerta informativo padrão.
                </AlertDescription>
              </Alert>
            </ComponentLabel>

            <ComponentLabel id="Alert-Destructive">
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Erro</AlertTitle>
                <AlertDescription>
                  Algo deu errado. Tente novamente.
                </AlertDescription>
              </Alert>
            </ComponentLabel>

            <ComponentLabel id="Alert-Success">
              <Alert className="border-green-200 bg-green-50 text-green-800 [&>svg]:text-green-600">
                <Check className="h-4 w-4" />
                <AlertTitle>Sucesso</AlertTitle>
                <AlertDescription>
                  Agendamento confirmado com sucesso!
                </AlertDescription>
              </Alert>
            </ComponentLabel>

            <ComponentLabel id="Alert-Warning">
              <Alert className="border-yellow-200 bg-yellow-50 text-yellow-800 [&>svg]:text-yellow-600">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Atenção</AlertTitle>
                <AlertDescription>
                  Seu plano expira em 3 dias.
                </AlertDescription>
              </Alert>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* FORM ELEMENTS */}
        {/* ============================================ */}
        <section className="mb-20" id="forms">
          <SectionHeader
            title="Formulários"
            description="Inputs, selects e controles de formulário"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ComponentLabel id="Input-Text">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Text Input</p>
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input id="name" placeholder="Digite seu nome" />
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Input-Email">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Email Input</p>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="seu@email.com" />
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Input-Icon">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Input com Ícone</p>
                <div className="space-y-2">
                  <Label>Telefone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input className="pl-10" placeholder="(11) 99999-9999" />
                  </div>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Input-Textarea">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Textarea</p>
                <div className="space-y-2">
                  <Label>Mensagem</Label>
                  <Textarea placeholder="Digite sua mensagem..." />
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Input-Select">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Select</p>
                <div className="space-y-2">
                  <Label>Serviço</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manicure">Manicure</SelectItem>
                      <SelectItem value="pedicure">Pedicure</SelectItem>
                      <SelectItem value="unha-gel">Unha em Gel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Input-Checkbox">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Checkbox</p>
                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms">Aceito os termos de uso</Label>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Input-Switch">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Switch</p>
                <div className="flex items-center justify-between">
                  <Label>Notificações</Label>
                  <Switch />
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Input-Slider">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Slider</p>
                <div className="space-y-4">
                  <Label>Volume: {progress}%</Label>
                  <Slider value={[progress]} onValueChange={(v) => setProgress(v[0])} max={100} step={1} />
                </div>
              </Card>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* AVATARS */}
        {/* ============================================ */}
        <section className="mb-20" id="avatars">
          <SectionHeader
            title="Avatars"
            description="Representação visual de usuários"
          />

          <div className="flex flex-wrap gap-6 items-end">
            <ComponentLabel id="Avatar-SM">
              <div className="text-center">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="https://i.pravatar.cc/100?img=1" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <p className="text-xs text-muted-foreground mt-2">SM</p>
              </div>
            </ComponentLabel>

            <ComponentLabel id="Avatar-MD">
              <div className="text-center">
                <Avatar>
                  <AvatarImage src="https://i.pravatar.cc/100?img=2" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <p className="text-xs text-muted-foreground mt-2">MD</p>
              </div>
            </ComponentLabel>

            <ComponentLabel id="Avatar-LG">
              <div className="text-center">
                <Avatar className="w-16 h-16">
                  <AvatarImage src="https://i.pravatar.cc/100?img=3" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <p className="text-xs text-muted-foreground mt-2">LG</p>
              </div>
            </ComponentLabel>

            <ComponentLabel id="Avatar-Fallback">
              <div className="text-center">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-primary text-white">AP</AvatarFallback>
                </Avatar>
                <p className="text-xs text-muted-foreground mt-2">Fallback</p>
              </div>
            </ComponentLabel>

            <ComponentLabel id="Avatar-Stack">
              <div className="text-center">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <Avatar key={i} className="w-10 h-10 border-2 border-white">
                      <AvatarImage src={`https://i.pravatar.cc/100?img=${i+10}`} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">Stack</p>
              </div>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* PROGRESS */}
        {/* ============================================ */}
        <section className="mb-20" id="progress">
          <SectionHeader
            title="Progress"
            description="Indicadores de progresso"
          />

          <div className="space-y-6 max-w-md">
            <ComponentLabel id="Progress-25">
              <div>
                <p className="text-sm mb-2">25%</p>
                <Progress value={25} />
              </div>
            </ComponentLabel>
            <ComponentLabel id="Progress-50">
              <div>
                <p className="text-sm mb-2">50%</p>
                <Progress value={50} />
              </div>
            </ComponentLabel>
            <ComponentLabel id="Progress-75">
              <div>
                <p className="text-sm mb-2">75%</p>
                <Progress value={75} />
              </div>
            </ComponentLabel>
            <ComponentLabel id="Progress-100">
              <div>
                <p className="text-sm mb-2">100%</p>
                <Progress value={100} />
              </div>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* TABS */}
        {/* ============================================ */}
        <section className="mb-20" id="tabs">
          <SectionHeader
            title="Tabs"
            description="Navegação por abas"
          />

          <div className="max-w-lg">
            <ComponentLabel id="Tabs-Default">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="settings">Config</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="p-4 border rounded-lg mt-2">
                  Conteúdo da aba Visão Geral
                </TabsContent>
                <TabsContent value="analytics" className="p-4 border rounded-lg mt-2">
                  Conteúdo da aba Analytics
                </TabsContent>
                <TabsContent value="settings" className="p-4 border rounded-lg mt-2">
                  Conteúdo da aba Configurações
                </TabsContent>
              </Tabs>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* ACCORDION */}
        {/* ============================================ */}
        <section className="mb-20" id="accordion">
          <SectionHeader
            title="Accordion"
            description="Conteúdo expansível"
          />

          <div className="max-w-lg">
            <ComponentLabel id="Accordion-FAQ">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Como funciona a Lisa?</AccordionTrigger>
                  <AccordionContent>
                    A Lisa é uma assistente virtual que responde seus clientes automaticamente no WhatsApp e Instagram, agendando compromissos 24/7.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Posso cancelar a qualquer momento?</AccordionTrigger>
                  <AccordionContent>
                    Sim! Não há fidelidade. Você pode cancelar sua assinatura a qualquer momento sem custos adicionais.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>Quanto tempo leva para configurar?</AccordionTrigger>
                  <AccordionContent>
                    A configuração inicial leva menos de 10 minutos. Basta cadastrar seus serviços e valores, e a Lisa já começa a trabalhar.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* SPECIAL SECTIONS */}
        {/* ============================================ */}
        <section className="mb-20" id="sections">
          <SectionHeader
            title="Seções Especiais"
            description="Blocos de seção pré-montados"
          />

          <div className="space-y-8">
            {/* CTA Section Dark */}
            <ComponentLabel id="Section-CTA-Dark">
              <div className="bg-[#111111] text-white p-12 rounded-3xl text-center">
                <h2 className="text-4xl md:text-5xl font-primary mb-4">
                  Um plano. Um valor.
                </h2>
                <div className="py-6">
                  <span className="text-6xl font-primary font-light">R$79</span>
                  <span className="text-xl text-gray-400">,90 / mês</span>
                </div>
                <Button className="rounded-full bg-white text-black hover:bg-gray-200 h-14 px-10 text-lg font-bold">
                  Cadastrar
                </Button>
              </div>
            </ComponentLabel>

            {/* How It Works */}
            <ComponentLabel id="Section-How-It-Works">
              <div className="bg-gradient-to-b from-white to-[#EBF3FF] p-12 rounded-3xl">
                <h2 className="text-3xl font-primary mb-8 text-center">Quão fácil é para usar</h2>
                <div className="bg-white/60 backdrop-blur-xl rounded-[2rem] p-4 max-w-md mx-auto">
                  {[
                    { num: 1, text: "Cadastre-se" },
                    { num: 2, text: "Selecione seus serviços e valores" },
                    { num: 3, text: "Deixe a Lisa trabalhar por você" },
                  ].map((item) => (
                    <div key={item.num} className="bg-white/80 rounded-2xl p-5 flex items-center gap-6 mb-3 last:mb-0">
                      <span className="text-xl font-secondary font-medium text-foreground/40 w-8">{item.num}</span>
                      <span className="text-lg font-secondary font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ComponentLabel>

            {/* Hero Badge */}
            <ComponentLabel id="Section-Hero-Badge">
              <div className="inline-block">
                <Badge variant="outline" className="px-4 py-1.5 rounded-full border-white/30 bg-white/20 backdrop-blur-sm text-[#1A1A1A] text-sm font-medium tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 mr-2 inline-block" />
                  Inteligência Artificial para Profissionais
                </Badge>
              </div>
            </ComponentLabel>

            {/* User Proof */}
            <ComponentLabel id="Section-User-Proof">
              <div className="flex items-center gap-4 text-sm text-[#4A4A4A] p-4 bg-white rounded-xl shadow-sm inline-flex">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <p>Usado por <strong className="text-[#1A1A1A]">2,000+</strong> profissionais.</p>
              </div>
            </ComponentLabel>
          </div>
        </section>

        {/* ============================================ */}
        {/* CHAT COMPONENTS */}
        {/* ============================================ */}
        <section className="mb-20" id="chat">
          <SectionHeader
            title="Chat Components"
            description="Elementos de interface de chat"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ComponentLabel id="Chat-Message-Incoming">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Mensagem Recebida</p>
                <div className="flex items-start gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-[#25D366] text-white text-xs">
                      <MessageCircle className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted p-3 rounded-2xl rounded-tl-sm max-w-[80%]">
                    <p className="text-sm">Olá! Gostaria de agendar um horário para amanhã.</p>
                    <p className="text-[10px] text-muted-foreground mt-1">14:32</p>
                  </div>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Chat-Message-Outgoing">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Mensagem Enviada</p>
                <div className="flex items-start gap-3 justify-end">
                  <div className="bg-foreground text-background p-3 rounded-2xl rounded-tr-sm max-w-[80%]">
                    <p className="text-sm">Claro! Temos disponibilidade às 14h. Confirma?</p>
                    <p className="text-[10px] text-background/60 mt-1">14:33</p>
                  </div>
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Chat-Notification-Card">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Card de Notificação Chat</p>
                <div className="flex items-center gap-3 p-4 bg-[#111111] rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white fill-current" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">Quero agendar...</p>
                    <p className="text-white/40 text-[10px]">Agora</p>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                </div>
              </Card>
            </ComponentLabel>

            <ComponentLabel id="Chat-Status-Badge">
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-mono">Status Badges</p>
                <div className="flex flex-wrap gap-3">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border text-[10px] font-semibold tracking-wide text-muted-foreground flex items-center gap-1.5 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    Recebendo...
                  </span>
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border text-[10px] font-semibold tracking-wide text-muted-foreground flex items-center gap-1.5 uppercase">
                    <Zap className="w-3 h-3 text-secondary fill-current" />
                    Processando
                  </span>
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border text-[10px] font-semibold tracking-wide text-muted-foreground flex items-center gap-1.5 uppercase">
                    <Check className="w-3 h-3 text-green-500" />
                    Confirmado
                  </span>
                </div>
              </Card>
            </ComponentLabel>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-12 border-t border-border">
          <p className="text-muted-foreground">
            Lisa Design System • Passe o mouse sobre os componentes para ver o ID de referência
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Exemplo: <code className="bg-muted px-2 py-1 rounded">"Use Card-06-Testimonial na seção de depoimentos"</code>
          </p>
        </footer>
      </div>
    </div>
  );
}
