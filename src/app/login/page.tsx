import Link from "next/link";
import { ArrowRight, Mail, Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: editorial panel */}
      <div className="hidden lg:block relative bg-om-black text-om-cream p-12 overflow-hidden grain-overlay">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(245,230,99,0.18),transparent_50%)]" />
        <div className="relative h-full flex flex-col">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-lg bg-om-yellow flex items-center justify-center">
              <span className="font-display font-bold text-om-black text-xl">O</span>
            </div>
            <span className="font-display font-bold text-heading-lg">OperaMed</span>
          </Link>

          <div className="my-auto max-w-md">
            <Badge variant="accent" className="mb-6">
              <Sparkles className="h-3 w-3" />
              Premium Health Platform
            </Badge>
            <h1 className="font-display font-bold text-display-lg leading-[1.1] tracking-[-0.02em]">
              &ldquo;A sensação de entrar na clínica pela manhã e ver tudo organizado — agora
              dentro do software também.&rdquo;
            </h1>
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/10">
              <div className="h-10 w-10 rounded-full bg-om-yellow overflow-hidden ring-2 ring-om-cream/20">
                <img
                  src="https://i.pravatar.cc/100?img=47"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="font-medium text-body-sm">Dra. Camila Ferreira</div>
                <div className="text-caption text-om-cream/60">Cardiologia · Clínica Aurora</div>
              </div>
            </div>
          </div>

          <div className="text-caption text-om-cream/40">
            © 2026 OperaMed · Todos os direitos reservados
          </div>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm animate-fade-up">
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-om-black flex items-center justify-center">
                <span className="font-display font-bold text-om-yellow">O</span>
              </div>
              <span className="font-display font-bold text-heading-md">OperaMed</span>
            </Link>
          </div>

          <h2 className="font-display font-bold text-display-md tracking-tight">Bem-vindo de volta.</h2>
          <p className="text-body text-om-stone-600 mt-2">
            Entre com seu e-mail e senha para acessar sua clínica.
          </p>

          <form className="mt-8 space-y-4">
            <div>
              <Label>E-mail</Label>
              <Input
                type="email"
                placeholder="voce@clinica.com"
                icon={<Mail className="h-4 w-4" />}
                defaultValue="camila@clinicaaurora.com.br"
              />
            </div>
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <Label className="mb-0">Senha</Label>
                <Link
                  href="#"
                  className="text-caption text-om-stone-600 hover:text-om-black font-medium"
                >
                  Esqueci minha senha
                </Link>
              </div>
              <Input
                type="password"
                placeholder="••••••••"
                icon={<Lock className="h-4 w-4" />}
                defaultValue="demo12345"
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded border-om-black/20 accent-om-yellow"
              />
              <span className="text-body-sm text-om-stone-600">Manter conectado</span>
            </label>

            <Link href="/app/dashboard" className="block">
              <Button variant="primary" size="lg" className="w-full">
                Entrar
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </form>

          <div className="mt-8 p-4 rounded-lg bg-om-yellow-soft/50 border border-om-yellow/30">
            <div className="text-caption uppercase tracking-wider text-om-black font-semibold mb-1">
              Demo gratuita
            </div>
            <p className="text-body-sm text-om-black">
              Explore a plataforma inteira sem cadastro.
            </p>
            <Link href="/app/dashboard">
              <Button variant="accent" size="sm" className="mt-3">
                Entrar como visitante
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <p className="text-center text-body-sm text-om-stone-600 mt-8">
            Ainda não tem conta?{" "}
            <Link href="#" className="font-medium text-om-black underline">
              Agendar demo
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
