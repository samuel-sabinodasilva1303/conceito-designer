import serviceBranding from "@/assets/service-branding.jpg";
import serviceWebdesign from "@/assets/service-webdesign.jpg";
import serviceTemplates from "@/assets/service-templates.jpg";
import serviceAssets from "@/assets/service-assets.jpg";
import conceitoLogoDark from "@/assets/conceito-logo-dark.png";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
}

const ServiceCard = ({ title, description, image, reverse }: ServiceCardProps) => (
  <div className={`grid md:grid-cols-2 gap-10 items-center ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
    <div className="rounded-lg overflow-hidden glow-border">
      <img src={image} alt={title} className="w-full h-64 md:h-80 object-cover" />
    </div>
    <div>
      <h3 className="font-heading font-extrabold text-2xl md:text-3xl mb-4 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  </div>
);

const ServicesSection = () => {
  const services = [
    {
      title: "BRANDING & IDENTITY",
      description: "Nossos serviços de branding e design de identidade visual criam uma forte presença visual para o seu negócio. Criamos logotipos exclusivos e elementos de marca coesos que se conectam com seu público e elevam a imagem da sua marca.",
      image: serviceBranding,
    },
    {
      title: "WEB & UI/UX DESIGN",
      description: "Nossa equipe é especializada na criação de experiências imersivas por meio de soluções inovadoras de design web e UI/UX, personalizadas para aprimorar o engajamento e a satisfação do usuário, garantindo uma interação perfeita com sua marca.",
      image: serviceWebdesign,
      reverse: true,
    },
    {
      title: "TEMPLATES PREMIUM",
      description: "Explore nossa coleção exclusiva de modelos de design premium, criados sob medida para diversas necessidades. Cada modelo é elaborado com precisão, garantindo uma combinação de criatividade e funcionalidade que aprimora seus projetos sem esforço.",
      image: serviceTemplates,
    },
    {
      title: "ATIVOS EXCLUSIVOS",
      description: "Explore nossa coleção exclusiva de recursos de design, cuidadosamente selecionados para aprimorar seus projetos, com gráficos, texturas e modelos únicos que simplificam e inspiram seu processo criativo.",
      image: serviceAssets,
      reverse: true,
    },
  ];

  return (
    <section className="py-20 md:py-28 section-dark">
      <div className="container mx-auto px-6 md:px-12 space-y-24">
        {services.map((service, i) => (
          <div key={i}>
            {i % 2 === 0 && (
              <div className="flex items-center gap-4 mb-6">
                <img src={conceitoLogoDark} alt="" className="h-10 opacity-60" />
              </div>
            )}
            <ServiceCard {...service} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
