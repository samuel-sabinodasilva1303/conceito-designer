import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SignupSection = () => {
  const [activeTab, setActiveTab] = useState<"register" | "login">("register");

  return (
    <section id="cadastro" className="py-20 md:py-28">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <div>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl mb-4 text-foreground">
              CRIE SUA <span className="text-gradient">CONTA</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Junte-se à nossa comunidade de design gráfico. <strong className="text-foreground">Crie um perfil</strong> para acessar nossos serviços personalizados, visualizar projetos e fazer pedidos com facilidade, tudo em um só lugar.
            </p>
          </div>

          {/* Forms */}
          <div className="bg-card rounded-lg border border-border p-8" style={{ boxShadow: "var(--shadow-card)" }}>
            {/* Tabs */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setActiveTab("register")}
                className={`font-heading font-bold text-sm uppercase tracking-wider pb-2 border-b-2 transition-colors ${
                  activeTab === "register"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Crie seu Cadastro
              </button>
              <button
                onClick={() => setActiveTab("login")}
                className={`font-heading font-bold text-sm uppercase tracking-wider pb-2 border-b-2 transition-colors ${
                  activeTab === "login"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Login
              </button>
            </div>

            {activeTab === "register" ? (
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Nome:</Label>
                  <Input className="bg-secondary border-border mt-1" />
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Email:</Label>
                  <Input type="email" className="bg-secondary border-border mt-1" />
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Contato:</Label>
                  <Input className="bg-secondary border-border mt-1" />
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">CPF:</Label>
                  <Input className="bg-secondary border-border mt-1" />
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Senha:</Label>
                  <Input type="password" className="bg-secondary border-border mt-1" />
                </div>
                <Button variant="form" size="lg">Registrar</Button>
              </form>
            ) : (
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">CPF:</Label>
                  <Input className="bg-secondary border-border mt-1" />
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Email:</Label>
                  <Input type="email" className="bg-secondary border-border mt-1" />
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">Senha:</Label>
                  <Input type="password" className="bg-secondary border-border mt-1" />
                </div>
                <Button variant="form" size="lg">Entrar</Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignupSection;
