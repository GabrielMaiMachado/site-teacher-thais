// Decoração de fim de ano. Tudo aqui fica escondido (classe `hidden`) e só
// aparece com o atributo `data-natal` no <html>, que o NATAL_SCRIPT liga
// de 1º de dezembro a 6 de janeiro, pela data do aparelho de quem visita.
// Fora desse período o site volta ao normal sozinho, todo ano.

import { Gift } from "lucide-react";

export const NATAL_SCRIPT = `(function(){var d=new Date(),m=d.getMonth(),n=d.getDate();if(m===11||(m===0&&n<=6))document.documentElement.setAttribute("data-natal","")})()`;

export function FaixaNatal() {
  return (
    <a
      href="#planos"
      className="mx-auto mb-2 hidden max-w-6xl items-center justify-center gap-2 rounded-full bg-plum px-4 py-2 text-center text-xs font-semibold text-cream shadow-[0_10px_30px_-18px_rgb(81_54_109/0.8)] transition-colors natal:flex hover:bg-plum-deep sm:text-[0.8125rem]"
    >
      <Gift aria-hidden="true" className="size-4 shrink-0 text-gold" />
      <span>
        Boas festas!{" "}
        <span className="max-sm:hidden">
          Comece o ano novo falando inglês:{" "}
        </span>
        <span className="underline decoration-gold underline-offset-4">
          garanta sua vaga
        </span>
      </span>
      <span aria-hidden="true" className="text-gold">
        ✦
      </span>
    </a>
  );
}

// Folha deitada, da base (0,0) até a ponta (18,0), com as bordas recortadas.
const folha =
  "M0 0Q2-1 4-4Q6-2 9-4.5Q11-2 14-3.5Q15.5-1.5 18 0Q15.5 1.5 14 3.5Q11 2 9 4.5Q6 2 4 4Q2 1 0 0Z";

function Folha({ angulo, className }: { angulo: number; className: string }) {
  return (
    <g transform={`translate(20 16) rotate(${angulo})`}>
      <path d={folha} className={className} />
      <path
        d="M2 0H15"
        strokeWidth="0.7"
        strokeLinecap="round"
        className="stroke-cream"
      />
    </g>
  );
}

/** Raminho de azevinho, nas cores da paleta, para o canto da logo. */
export function Azevinho({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 26"
      aria-hidden="true"
      className={`pointer-events-none hidden natal:block ${className}`}
    >
      <Folha angulo={-150} className="fill-purple" />
      <Folha angulo={-30} className="fill-lilac-deep" />
      <circle cx="18" cy="17.5" r="2.4" className="fill-plum" />
      <circle cx="22.4" cy="17.5" r="2.4" className="fill-plum" />
      <circle cx="20.2" cy="21.2" r="2.4" className="fill-plum" />
    </svg>
  );
}

/** Floco de neve de seis pontas, com dois pares de galhinhos em cada ponta. */
function Floco({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="-12 -12 24 24"
      className={`fill-none stroke-current ${className}`}
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      {[0, 60, 120, 180, 240, 300].map((angulo) => (
        <g key={angulo} transform={`rotate(${angulo})`}>
          <path d="M0 0V-10.5M0-6.5-3-9.5M0-6.5 3-9.5M0-3.2-2-5.2M0-3.2 2-5.2" />
        </g>
      ))}
    </svg>
  );
}

// Posições fixas (e não aleatórias) para o HTML ser igual no servidor e no navegador.
const flocos = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 14 + ((i * 7) % 15),
  duration: 13 + ((i * 7) % 10),
  delay: -((i * 13) % 22),
  tom: ["text-ice", "text-ice-deep", "text-ice-soft"][i % 3],
}));

/** Flocos de neve azuis caindo. Desligados para quem prefere menos movimento. */
export function Neve({
  quantidade = flocos.length,
  claro = false,
}: {
  quantidade?: number;
  /** Para fundo roxo escuro: flocos em azul bem claro. */
  claro?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="neve pointer-events-none absolute inset-0 hidden overflow-hidden natal:block"
    >
      {flocos.slice(0, quantidade).map((floco, index) => (
        <span
          key={index}
          style={{
            left: `${floco.left}%`,
            width: floco.size,
            height: floco.size,
            animationDuration: `${floco.duration}s`,
            animationDelay: `${floco.delay}s`,
          }}
        >
          <Floco
            className={`size-full ${claro ? "text-ice-soft" : floco.tom}`}
          />
        </span>
      ))}
    </div>
  );
}

const coresLampadas = ["fill-gold", "fill-ice-deep", "fill-lilac", "fill-purple"];

/** Pisca-pisca pendurado embaixo do menu. */
export function PiscaPisca() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-10 top-[calc(100%-0.6rem)] hidden h-7 overflow-hidden natal:flex sm:inset-x-14"
    >
      {Array.from({ length: 30 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 64 28"
          className="h-7 w-16 shrink-0 overflow-visible"
        >
          <path
            d="M0 2Q32 14 64 2"
            className="fill-none stroke-plum/40"
            strokeWidth="1.2"
          />
          <rect x="29.5" y="7" width="5" height="4" rx="1" className="fill-plum/70" />
          <ellipse
            cx="32"
            cy="17"
            rx="4.2"
            ry="6"
            className={`lampada ${coresLampadas[i % coresLampadas.length]}`}
            style={{ animationDelay: `${(i % 4) * 0.45}s` }}
          />
        </svg>
      ))}
    </div>
  );
}

const coresLuzes = [
  "bg-gold text-gold",
  "bg-ice-deep text-ice-deep",
  "bg-lilac-deep text-lilac-deep",
  "bg-purple text-purple",
];

/** Posições das luzes na moldura em arco da foto, em sentido horário. */
const luzesFoto: { left: string; top: string }[] = (() => {
  const R = "2.75rem"; // raio dos cantos de baixo da moldura
  const pontos: { left: string; top: string }[] = [];
  // arco de cima: meia-volta da esquerda para a direita
  for (let i = 0; i <= 12; i++) {
    const angulo = Math.PI - (i * Math.PI) / 12;
    pontos.push({
      left: `${(50 + 50 * Math.cos(angulo)).toFixed(2)}%`,
      top: `calc(50cqw * ${(1 - Math.sin(angulo)).toFixed(4)})`,
    });
  }
  const lado = (t: number) => `calc(50cqw + (100% - 50cqw - ${R}) * ${t})`;
  const canto = `calc(100% - ${R} * 0.2929)`; // 1 - cos(45°)
  for (let t = 1; t <= 5; t++) pontos.push({ left: "100%", top: lado(t / 5) });
  pontos.push({ left: canto, top: canto });
  for (let u = 0; u <= 4; u++) {
    pontos.push({ left: `calc(100% - ${R} - (100% - 2 * ${R}) * ${u / 4})`, top: "100%" });
  }
  pontos.push({ left: `calc(${R} * 0.2929)`, top: canto });
  for (let t = 5; t >= 1; t--) pontos.push({ left: "0%", top: lado(t / 5) });
  return pontos;
})();

/** Luzinhas em volta da foto: duas luzes fortes dão a volta, em lados opostos. */
export function LuzesFoto() {
  const total = luzesFoto.length;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-3 @container hidden natal:block"
    >
      {luzesFoto.map((ponto, i) => (
        <span
          key={i}
          className={`luz-foto absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full sm:size-3.5 ${coresLuzes[i % coresLuzes.length]}`}
          style={{ ...ponto, animationDelay: `${((((i * 2) / total) % 1) * 3 - 3).toFixed(2)}s` }}
        />
      ))}
    </div>
  );
}

const bolas = [
  { fio: "h-10", tamanho: "size-7", cor: "bg-gold", atraso: "0s" },
  { fio: "h-16", tamanho: "size-9", cor: "bg-ice-deep", atraso: "-1.2s" },
  { fio: "h-7", tamanho: "size-6", cor: "bg-lilac", atraso: "-2.1s" },
];

/** Bolas de Natal balançando, penduradas no topo de um cartão. */
export function BolasDeNatal({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 hidden origin-top-right items-start gap-4 natal:flex max-sm:scale-75 ${className}`}
    >
      {bolas.map((bola) => (
        <div
          key={bola.cor}
          className="bola flex flex-col items-center"
          style={{ animationDelay: bola.atraso }}
        >
          <span className={`w-px bg-cream/50 ${bola.fio}`} />
          <span className="h-1.5 w-2.5 rounded-t-sm bg-gold/90" />
          <span
            className={`relative rounded-full ${bola.tamanho} ${bola.cor} shadow-[inset_-4px_-5px_8px_rgb(0_0_0/0.18)]`}
          >
            <span className="absolute top-[22%] left-[24%] size-[28%] rounded-full bg-white/60" />
          </span>
        </div>
      ))}
    </div>
  );
}

/** Laço de presente, para os cartões de planos. */
export function Laco({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 50"
      aria-hidden="true"
      className={`pointer-events-none drop-shadow-[0_6px_8px_rgb(81_54_109/0.25)] ${className}`}
    >
      {/* pontas */}
      <path d="M37 26 26 47l5.5-2.5L35 49l6-22Z" className="fill-purple-ink" />
      <path d="M43 26 54 47l-5.5-2.5L45 49l-6-22Z" className="fill-purple-ink" />
      {/* alças */}
      <path d="M40 24C31 5 6 3 8 18c2 12 22 11 32 6Z" className="fill-purple" />
      <path d="M40 24c9-19 34-21 32-6-2 12-22 11-32 6Z" className="fill-purple" />
      <path d="M37 22C30 11 15 9 14 17c0 6 12 7 23 5Z" className="fill-lilac-deep" />
      <path d="M43 22c7-11 22-13 23-5 0 6-12 7-23 5Z" className="fill-lilac-deep" />
      {/* nó */}
      <ellipse cx="40" cy="24" rx="6.5" ry="5.5" className="fill-gold" />
      <ellipse cx="38" cy="22.5" rx="2" ry="1.4" className="fill-white/60" />
    </svg>
  );
}

const coresFestao = ["bg-gold", "bg-ice-deep", "bg-purple", "bg-lilac-deep"];

/** Festão pendurado no topo da seção de planos, com bolinhas balançando. */
export function Festao({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none hidden h-[4.5rem] justify-center overflow-hidden natal:flex ${className}`}
    >
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} className="relative h-[4.5rem] w-40 shrink-0">
          <svg viewBox="0 0 160 30" className="absolute inset-x-0 top-2 h-[30px] w-40 overflow-visible">
            <path d="M0 4Q80 44 160 4" className="fill-none stroke-lilac-deep" strokeWidth="8" strokeLinecap="round" />
            <path d="M0 4Q80 44 160 4" className="fill-none stroke-purple" strokeWidth="8" strokeDasharray="1.5 6" />
            <path d="M0 4Q80 44 160 4" className="fill-none stroke-gold" strokeWidth="2.5" strokeDasharray="0.1 11" strokeLinecap="round" />
          </svg>
          <div
            className="bola absolute top-[30px] left-1/2 -ml-2.5 flex flex-col items-center"
            style={{ animationDelay: `${-(i % 5) * 0.7}s` }}
          >
            <span className="h-3 w-px bg-plum/40" />
            <span className="h-1 w-2 rounded-t-sm bg-gold/90" />
            <span className={`relative size-5 rounded-full ${coresFestao[i % coresFestao.length]} shadow-[inset_-3px_-4px_6px_rgb(0_0_0/0.18)]`}>
              <span className="absolute top-[22%] left-[24%] size-[28%] rounded-full bg-white/60" />
            </span>
          </div>
          <Laco className="absolute top-0 -left-5 w-10" />
        </div>
      ))}
    </div>
  );
}

/** Mensagem de fim de ano no rodapé. */
export function FelizNatal() {
  return (
    <p className="mx-auto mt-8 hidden max-w-6xl items-center justify-center gap-2 text-center font-serif text-lg text-purple-ink italic natal:flex">
      <Floco className="size-4 text-ice-deep" />
      Feliz Natal e um próspero Ano Novo!
      <Floco className="size-4 text-ice-deep" />
    </p>
  );
}
