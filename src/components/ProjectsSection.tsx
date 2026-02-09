import projectIdentity from "@/assets/project-identity.jpg";
import projectTransformation from "@/assets/project-transformation.jpg";
import conceitoLogoDark from "@/assets/conceito-logo-dark.png";

const ProjectsSection = () => {
  return (
    <section className="py-20 md:py-28">
      {/* Projeto em Destaque */}
      <div className="container mx-auto px-6 md:px-12 mb-24">
        <div className="flex items-center gap-4 mb-6">
          <img src={conceitoLogoDark} alt="" className="h-10 opacity-60" />
        </div>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl mb-4 text-foreground">
              PROJETO EM DESTAQUE:<br />
              <span className="text-gradient">IDENTIDADE VISUAL DA MARCA</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Este projeto demonstra nossa expertise na criação de identidades de marca únicas que se conectam com o público-alvo, combinando estética moderna com princípios de design estratégico para elevar a presença do cliente em seu mercado.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden glow-border">
            <img src={projectIdentity} alt="Identidade Visual" className="w-full h-auto" />
          </div>
        </div>
      </div>

      {/* Transformação Visual */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center gap-4 mb-6">
          <img src={conceitoLogoDark} alt="" className="h-10 opacity-60" />
        </div>
        <h2 className="font-heading font-extrabold text-3xl md:text-4xl mb-8 text-foreground">
          TRANSFORMAÇÃO <span className="text-gradient">VISUAL</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="rounded-lg overflow-hidden glow-border">
            <img src={projectTransformation} alt="Transformação Visual" className="w-full h-auto" />
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Este projeto destaca a <strong className="text-foreground">transformação visual</strong> que realizamos para um cliente, combinando cores vibrantes e design minimalista para criar uma identidade única e impactante que ressoa com seu público-alvo.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
