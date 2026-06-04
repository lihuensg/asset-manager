import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator, ClipboardCheck, Handshake, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Valuations() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Tasaciones | Mariela Martínez";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Solicitud enviada correctamente",
        description: "Nos contactaremos a la brevedad para coordinar la tasación.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            Conocé el valor real de tu propiedad
          </h1>
          <p className="text-xl text-primary-foreground/80 font-light leading-relaxed mb-10">
            Realizamos tasaciones profesionales, objetivas y fundamentadas en el mercado actual de Paraná. El primer paso para una operación exitosa es un precio correcto.
          </p>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background relative -mt-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-xl bg-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Visita presencial</h3>
                <p className="text-muted-foreground">
                  Recorremos el inmueble para evaluar su estado, distribución, luminosidad y detalles constructivos que agregan valor.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl bg-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calculator className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">2. Análisis de mercado</h3>
                <p className="text-muted-foreground">
                  Comparamos con propiedades similares en la zona y analizamos las tendencias actuales de oferta y demanda.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl bg-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ClipboardCheck className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Informe detallado</h3>
                <p className="text-muted-foreground">
                  Te entregamos un informe profesional con el valor sugerido de publicación y una estrategia de comercialización.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-card border rounded-3xl p-8 md:p-12 shadow-sm">
            <div className="text-center mb-10">
              <Handshake className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-primary mb-4">Solicitar Tasación</h2>
              <p className="text-muted-foreground">
                Completá el formulario y un asesor se pondrá en contacto para coordinar una visita.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre y Apellido</Label>
                  <Input id="name" required placeholder="Ej. Juan Pérez" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" type="tel" required placeholder="Ej. 343 1234567" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="correo@ejemplo.com" />
              </div>

              <Separator className="my-8" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de Propiedad</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="casa">Casa</SelectItem>
                      <SelectItem value="departamento">Departamento</SelectItem>
                      <SelectItem value="terreno">Terreno</SelectItem>
                      <SelectItem value="local">Local Comercial</SelectItem>
                      <SelectItem value="oficina">Oficina</SelectItem>
                      <SelectItem value="campo">Campo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación (Barrio o Dirección)</Label>
                  <Input id="location" required placeholder="Ej. Centro, Paraná" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comments">Comentarios adicionales</Label>
                <Textarea 
                  id="comments" 
                  placeholder="Detalles importantes, disponibilidad para visitas, etc."
                  className="min-h-[120px]"
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando solicitud..." : "Enviar Solicitud"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

// Temporary internal component until I add it globally
function Separator({ className }: { className?: string }) {
  return <div className={`h-px bg-border w-full ${className || ""}`} />;
}
