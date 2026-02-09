import { Phone, Instagram, Mail, MapPin } from "lucide-react";
import conceitoLogoDark from "@/assets/conceito-logo-dark.png";

const Footer = () => {
  return (
    <footer className="py-16 section-dark border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-center mb-10 text-foreground">
          ENTRE EM <span className="text-gradient">CONTATO</span>
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-12 text-muted-foreground">
          <a href="tel:+5514996594147" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Phone className="w-5 h-5 text-primary" />
            <span>(14) 9 9659-4147</span>
          </a>
          <a href="https://instagram.com/oficialconceitodesign" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Instagram className="w-5 h-5 text-primary" />
            <span>oficialconceitodesign</span>
          </a>
          <a href="mailto:oficialconceitodesign@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="w-5 h-5 text-primary" />
            <span>oficialconceitodesign@gmail.com</span>
          </a>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <span>Pompéia/SP - Brasil</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 pt-8 border-t border-border">
          <img src={conceitoLogoDark} alt="Conceito Design" className="h-12 opacity-70" />
          <p className="text-muted-foreground text-xs uppercase tracking-widest">
            Todos direitos reservados a Conceito Design
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
