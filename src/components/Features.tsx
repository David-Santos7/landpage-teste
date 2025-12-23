import { motion } from "framer-motion";
import { Bed, Sofa, ChefHat, Waves, Dumbbell, Car } from "lucide-react";

const features = [
  {
    icon: Bed,
    title: "2 Quartos",
    description: "Quartos amplos com iluminação natural e armários planejados",
  },
  {
    icon: Sofa,
    title: "Sala de Estar",
    description: "Living espaçoso integrado à varanda com vista panorâmica",
  },
  {
    icon: ChefHat,
    title: "Varanda Gourmet",
    description: "Espaço gourmet com churrasqueira e área de convivência",
  },
  {
    icon: Waves,
    title: "Piscina",
    description: "Piscina adulto e infantil com deck molhado e solarium",
  },
  {
    icon: Dumbbell,
    title: "Quadra Esportiva",
    description: "Quadra poliesportiva e espaço fitness completo",
  },
  {
    icon: Car,
    title: "Vagas de Garagem",
    description: "1 ou 2 vagas cobertas com acesso direto ao elevador",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="bg-background pt-12 pb-16 md:pt-20 md:pb-24"
    >
      <div className="container mx-auto px-4 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <span className="text-accent tracking-wider text-sm uppercase">
            Diferenciais
          </span>

          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Tudo que Você Precisa em um Só Lugar
          </h2>

          <p className="text-muted-foreground leading-relaxed">
            Conheça os diferenciais que fazem do Vila Sônia Residence o lugar
            perfeito para viver com qualidade e conforto.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group bg-card rounded-xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-all duration-300 border border-border hover:border-accent/30"
            >
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>

              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
