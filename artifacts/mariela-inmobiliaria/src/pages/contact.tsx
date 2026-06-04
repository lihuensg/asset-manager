import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Contacto | Mariela Martínez";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Mensaje enviado",
        description: "Gracias por contactarnos. Te responderemos a la brevedad.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="bg-muted/30 py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-primary tracking-tight mb-4">
            Contacto
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Estamos para ayudarte. Comunicate con nosotros por cualquiera de nuestros canales o visitanos en nuestra oficina.
          </p>
        </div>
      </div>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <div className="space-y-12">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-6">Nuestra Oficina</h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Dirección</h3>
                        <p className="text-muted-foreground">San Martín 1234, Planta Baja<br />Paraná, Entre Ríos, Argentina</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Teléfonos</h3>
                        <p className="text-muted-foreground">Fijo: (0343) 422-0000</p>
                        <p className="text-muted-foreground">Móvil/WhatsApp: +54 9 343 621-4375</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Email</h3>
                        <p className="text-muted-foreground">contacto@marielamartinez.com.ar</p>
                        <p className="text-muted-foreground">ventas@marielamartinez.com.ar</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Horario de atención</h3>
                        <p className="text-muted-foreground">Lunes a Viernes: 8:30 a 17:00 hs</p>
                        <p className="text-muted-foreground">Sábados: con cita previa</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-primary mb-6">Seguinos en redes</h2>
                  <div className="flex gap-4">
                    <a href="#" className="w-12 h-12 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a href="#" className="w-12 h-12 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                      <Facebook className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card border rounded-3xl p-8 shadow-sm h-fit">
              <h2 className="text-2xl font-bold text-primary mb-2">Envianos un mensaje</h2>
              <p className="text-muted-foreground mb-8">Completá tus datos y te responderemos a la brevedad.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre completo</Label>
                  <Input id="name" required placeholder="Tu nombre" className="bg-background" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required placeholder="tu@email.com" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" type="tel" required placeholder="Código de área + número" className="bg-background" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Asunto</Label>
                  <Input id="subject" required placeholder="¿Por qué nos contactás?" className="bg-background" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea 
                    id="message" 
                    required 
                    placeholder="Escribí tu consulta aquí..."
                    className="min-h-[150px] bg-background"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] w-full bg-muted relative">
        <div className="absolute inset-0 bg-[url('https://api.maptiler.com/maps/streets-v2/static/-60.5288,-31.733,15/1920x400.png?key=get_your_own_key')] bg-cover bg-center"></div>
        {/* Placeholder pin for Paraná */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary drop-shadow-md">
          <MapPin className="w-12 h-12 fill-background" />
        </div>
      </section>
    </PageTransition>
  );
}
