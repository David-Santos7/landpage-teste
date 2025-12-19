import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Costa",
    role: "Proprietária - Unidade 42",
    content:
      "Desde que nos mudamos para o Vila Sônia Residence, nossa qualidade de vida mudou completamente. A localização é perfeita e a infraestrutura do condomínio é impecável.",
    rating: 5,
    avatar: "MC",
  },
  {
    name: "Ricardo Santos",
    role: "Proprietário - Unidade 78",
    content:
      "O acabamento dos apartamentos é de primeira linha. Cada detalhe foi pensado para proporcionar conforto e sofisticação. Recomendo a todos que buscam qualidade.",
    rating: 5,
    avatar: "RS",
  },
  {
    name: "Ana Paula Silva",
    role: "Proprietária - Unidade 15",
    content:
      "A área de lazer é completa e bem cuidada. Meus filhos adoram a piscina e a quadra. É muito bom ter tudo isso sem precisar sair do condomínio.",
    rating: 5,
    avatar: "AS",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-primary">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent font-medium tracking-wider text-sm uppercase">
            Depoimentos
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mt-3 mb-4">
            O Que Dizem Nossos Moradores
          </h2>
          <p className="text-primary-foreground/70">
            Conheça a experiência de quem já vive no Vila Sônia Residence.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-accent mb-6" />

              {/* Content */}
              <p className="text-primary-foreground/90 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-accent fill-accent"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <span className="text-accent-foreground font-semibold">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-primary-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-primary-foreground/60 text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
