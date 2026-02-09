import conceitoLogo from "@/assets/conceito-logo.png";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-background/80 backdrop-blur-md border-b border-border/50">
      <img src={conceitoLogo} alt="Conceito Design" className="h-10 md:h-12" />
      <Button variant="hero" size="sm" asChild>
        <a href="#cadastro">Cadastre-se</a>
      </Button>
    </header>
  );
};

export default Header;
