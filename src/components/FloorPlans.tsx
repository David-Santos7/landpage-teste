import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import floorPlan1 from "@/assets/floor-plan-1.jpg";

const plans = [
  {
    id: 1,
    name: "Tipo A",
    size: "67m²",
    bedrooms: 2,
    bathrooms: 1,
    parking: 1,
    image: floorPlan1,
    features: [
      "2 Quartos sendo 1 suíte",
      "Sala integrada com varanda",
      "Cozinha americana",
      "1 vaga de garagem",
    ],
  },
  {
    id: 2,
    name: "Tipo B",
    size: "75m²",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    image: floorPlan1,
    features: [
      "2 Suítes completas",
      "Varanda gourmet",
      "Cozinha planejada",
      "1 vaga de garagem",
    ],
  },
  {
    id: 3,
    name: "Tipo C",
    size: "85m²",
    bedrooms: 2,
    bathrooms: 2,
    parking: 2,
    image: floorPlan1,
    features: [
      "2 Suítes espaçosas",
      "Varanda gourmet ampliada",
      "Home office integrado",
      "2 vagas de garagem",
    ],
  },
];

const FloorPlans = () => {
  const [activePlan, setActivePlan] = useState(plans[1]);

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="floor-plans" className="py-24 bg-background">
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
            Plantas
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Escolha o Seu Apartamento
          </h2>
          <p className="text-muted-foreground">
            Três opções de plantas para você escolher a que melhor se adapta 
            ao seu estilo de vida.
          </p>
        </motion.div>

        {/* Plan Selector */}
        <div className="flex justify-center gap-4 mb-12">
          {plans.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setActivePlan(plan)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activePlan.id === plan.id
                  ? "bg-accent text-accent-foreground shadow-gold"
                  : "bg-card text-muted-foreground hover:bg-secondary border border-border"
              }`}
            >
              {plan.name} - {plan.size}
            </button>
          ))}
        </div>

        {/* Plan Details */}
        <motion.div
          key={activePlan.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Floor Plan Image */}
          <div className="bg-card rounded-2xl p-8 shadow-soft border border-border">
            <img
              src={activePlan.image}
              alt={`Planta ${activePlan.name}`}
              className="w-full h-auto"
            />
          </div>

          {/* Plan Info */}
          <div>
            <div className="flex items-baseline gap-4 mb-6">
              <h3 className="font-display text-3xl font-bold text-foreground">
                {activePlan.name}
              </h3>
              <span className="text-accent text-2xl font-semibold">
                {activePlan.size}
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-secondary rounded-lg">
                <div className="font-display text-2xl font-bold text-foreground">
                  {activePlan.bedrooms}
                </div>
                <div className="text-muted-foreground text-sm">Quartos</div>
              </div>
              <div className="text-center p-4 bg-secondary rounded-lg">
                <div className="font-display text-2xl font-bold text-foreground">
                  {activePlan.bathrooms}
                </div>
                <div className="text-muted-foreground text-sm">Banheiros</div>
              </div>
              <div className="text-center p-4 bg-secondary rounded-lg">
                <div className="font-display text-2xl font-bold text-foreground">
                  {activePlan.parking}
                </div>
                <div className="text-muted-foreground text-sm">Vagas</div>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {activePlan.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-gold-dark shadow-gold"
            >
              Solicitar Mais Informações
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FloorPlans;
