import { PageTransition } from "@/components/layout/PageTransition";
import { CheckCircle2, Shield, HeartHandshake, TrendingUp } from "lucide-react";
import { useEffect } from "react";

export default function About() {
  useEffect(() => {
    document.title = "Nosotros | Mariela Martínez";
  }, []);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center py-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Edificio de oficinas" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/90 mix-blend-multiply"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Más de 15 años construyendo <span className="text-accent">confianza</span>
            </h1>
            <p className="text-xl text-white/90 font-light leading-relaxed">
              Somos una empresa familiar dedicada a brindar soluciones inmobiliarias integrales en Paraná y alrededores, priorizando siempre la honestidad y el trato personalizado.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Mariela Martínez Negocios Inmobiliarios nació con una visión clara: transformar la experiencia de comprar, vender o alquilar una propiedad en un proceso seguro, transparente y libre de estrés.
                </p>
                <p>
                  A lo largo de nuestra trayectoria, hemos acompañado a cientos de familias y empresas a encontrar su lugar ideal. Conocemos profundamente el mercado local, sus zonas en desarrollo y sus oportunidades ocultas.
                </p>
                <p>
                  Nuestro equipo está conformado por profesionales matriculados y capacitados constantemente, pero por sobre todo, por personas que entienden que detrás de cada operación hay proyectos de vida, ahorros de años y sueños por cumplir.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Profesional inmobiliaria" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">Nuestros Valores</h2>
            <p className="text-muted-foreground text-lg">
              Los pilares que sostienen cada decisión que tomamos y cada relación que construimos con nuestros clientes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Transparencia Total</h3>
              <p className="text-muted-foreground leading-relaxed">
                Hablamos con claridad. Sin letra chica ni promesas vacías. Te brindamos toda la información necesaria para que tomes la mejor decisión.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <HeartHandshake className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Trato Humano</h3>
              <p className="text-muted-foreground leading-relaxed">
                Entendemos el valor emocional detrás de cada propiedad. Escuchamos tus necesidades y te acompañamos en cada paso con empatía.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">Profesionalismo</h3>
              <p className="text-muted-foreground leading-relaxed">
                Nos capacitamos permanentemente y utilizamos las mejores herramientas del mercado para garantizar operaciones eficientes y seguras.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">¿Qué hacemos?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <CheckCircle2 className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-2">Ventas</h3>
              <p className="text-primary-foreground/80">Gestión integral para la compra y venta de inmuebles residenciales y comerciales.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <CheckCircle2 className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-2">Alquileres</h3>
              <p className="text-primary-foreground/80">Administración de contratos, búsqueda de inquilinos y gestión de cobros con garantías.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <CheckCircle2 className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-2">Tasaciones</h3>
              <p className="text-primary-foreground/80">Análisis preciso del valor de mercado basado en comparables reales y conocimiento local.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <CheckCircle2 className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-2">Asesoramiento</h3>
              <p className="text-primary-foreground/80">Consultoría legal y notarial en conjunto con profesionales para operaciones seguras.</p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
