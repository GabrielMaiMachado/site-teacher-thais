import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { CarregarTeste } from "@/components/nivelamento/CarregarTeste";

export const metadata: Metadata = {
  title: "Teste de nivelamento · Learn with Teacher Thaís",
  description:
    "Descubra seu nível de inglês em cerca de 30 minutos. Aberto para quem procura aulas individuais, em dupla ou em turma com a Teacher Thaís.",
};

export default function NivelamentoPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="px-5 pt-6">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/"
            className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-ink"
          >
            <Image
              src="/images/logo-lwtt.png"
              alt="Learn with Teacher Thaís — voltar para a página inicial"
              width={339}
              height={145}
              preload
              className="h-14 w-auto sm:h-16"
            />
          </Link>
        </div>
      </header>
      <main className="flex-1">
        <CarregarTeste />
      </main>
    </div>
  );
}
