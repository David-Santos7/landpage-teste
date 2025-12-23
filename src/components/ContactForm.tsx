import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Seu link do Formspree já configurado
      const response = await fetch("https://formspree.io/f/xnjadaza", { 
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Sucesso!",
          description: "Mensagem enviada! Entraremos em contato em breve.",
        });
        // Limpa os campos após o envio
        setFormData({ name: "", email: "", phone: "" });
      } else {
        toast({
          variant: "destructive",
          title: "Erro",
          description: "Não foi possível enviar. Tente novamente.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro de conexão",
        description: "Verifique sua internet e tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-cream-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Lado do Formulário */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-medium tracking-wider text-sm uppercase">
              Contato
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Agende Sua Visita
            </h2>
            <p className="text-muted-foreground mb-8">
              Preencha o formulário abaixo e nossa equipe entrará em contato 
              para agendar sua visita ao decorado.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder="Seu nome completo"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-14 bg-card border-border focus:border-accent focus:ring-accent"
                />
              </div>
              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Seu e-mail"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-14 bg-card border-border focus:border-accent focus:ring-accent"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Seu telefone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="h-14 bg-card border-border focus:border-accent focus:ring-accent"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-accent text-accent-foreground hover:bg-gold-dark h-14 text-base shadow-gold"
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    Quero Ser Contactado
                    <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Lado das Informações (Endereço e Mapa) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Cards de Contato */}
            <div className="bg-card rounded-2xl p-8 shadow-soft border border-border">
              <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                Informações de Contato
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground mb-1">Telefone</div>
                    <a
                      href="tel:+5511999999999"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      (11) 99999-9999
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground mb-1">E-mail</div>
                    <a
                      href="devopsdavid7@gmail.com"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      contato@vilasonia.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground mb-1">Endereço</div>
                    <p className="text-muted-foreground">
                      Rua Professor Francisco Morato, 1500
                      <br />
                      Vila Sônia - São Paulo, SP
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview do Mapa */}
            <a
              href="https://www.google.com/maps/place/Av.+Prof.+Francisco+Morato,+1500+-+Butant%C3%A3,+S%C3%A3o+Paulo+-+SP"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-card rounded-2xl overflow-hidden shadow-soft border border-border group"
            >
              <div className="aspect-video bg-secondary relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.7865672802613!2d-46.72149092376286!3d-23.57608146213075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5696122d6451%3A0x6b84013149479b18!2sAv.%20Prof.%20Francisco%20Morato%2C%201500%20-%20Butant%C3%A3%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2005512-100!5e0!3m2!1spt-BR!2sbr!4v1709123456789!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  Ver no Google Maps
                </span>
                <span className="text-accent group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;