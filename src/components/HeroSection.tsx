import heroBg from "@/assets/hero-bg.jpg";
import conceitoLogo from "@/assets/conceito-logo.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>
      <div className="relative z-10 container mx-auto px-6 md:px-12 pt-20">
        <img src={conceitoLogo} alt="Conceito Design" className="h-14 md:h-16 mb-8 opacity-80" />
        <h1 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 text-foreground max-w-3xl">
          TRANSFORME SUA <br />
          <span className="text-gradient">VISÃO EM ARTE</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-xl">
          Oferecemos soluções de <strong className="text-primary">design gráfico</strong> profissionais para impulsionar sua marca e encantar seu público.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
