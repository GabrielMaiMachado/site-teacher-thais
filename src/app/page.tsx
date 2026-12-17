import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpenText,
  Briefcase,
  Check,
  GraduationCap,
  Headphones,
  MessageCircle,
  MonitorPlay,
  NotebookPen,
  PenLine,
  UserRound,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Azevinho,
  BolasDeNatal,
  FaixaNatal,
  FelizNatal,
  LuzesFoto,
  Neve,
  PiscaPisca,
} from "@/components/natal";
import { whatsappUrl } from "@/lib/contato";

const WHATSAPP_URL = whatsappUrl(
  "Oi, Teacher Thaís! Vi sua página e gostaria de agendar minha aula de inglês. :)",
);
const NIVELAMENTO_URL = "/nivelamento";
const INSTAGRAM_URL = "https://www.instagram.com/learnwithteacherthais/";
const TIKTOK_URL = "https://www.tiktok.com/@learnwithteacherthais";
const LOGO = {
  src: "/images/logo-lwtt.png",
  width: 339,
  height: 145,
};

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#como-funciona", label: "Aulas" },
  { href: "#nivelamento", label: "Nivelamento" },
  { href: "#planos", label: "Planos" },
  { href: "#faq", label: "Dúvidas" },
];

const advantages = [
  "Aulas online pelo Meet",
  "Material incluso",
  "Conversação desde o primeiro dia",
];

const credentials = [
  {
    icon: GraduationCap,
    label: "Formação",
    title: "Letras – Inglês na UFSM",
  },
  {
    icon: Award,
    label: "Certificação",
    title: "Inglês nível C2",
  },
  {
    icon: Briefcase,
    label: "Experiência",
    title: "Professora na KNN Idiomas",
  },
  {
    icon: BookOpenText,
    label: "Experiência",
    title: "Monitora na faculdade",
  },
];

const steps = [
  {
    number: "01",
    title: "Me conta seu objetivo",
    text: "A gente entende seu nível, sua rotina e o que você quer desenvolver no inglês.",
  },
  {
    number: "02",
    title: "Sua aula é preparada",
    text: "O conteúdo é organizado em torno das suas necessidades, sem seguir uma fórmula engessada.",
  },
  {
    number: "03",
    title: "Você pratica e evolui",
    text: "Fala inglês desde o primeiro dia e continua praticando com material para revisar depois.",
  },
];

const features = [
  {
    icon: MonitorPlay,
    title: "Ao vivo, pelo Google Meet",
    text: "Aulas online, de onde você estiver.",
  },
  {
    icon: MessageCircle,
    title: "Conversação em todas as aulas",
    text: "Aqui a gente aprende conversando, no seu ritmo.",
  },
  {
    icon: BookOpenText,
    title: "Material digital incluso",
    text: "Interativo, e fica com você para revisar quando quiser.",
  },
  {
    icon: NotebookPen,
    title: "Plano de estudos opcional",
    text: "Por R$ 10 a mais no mês, um roteiro de segunda a domingo para o seu nível.",
  },
];

const testStages = [
  { icon: UserRound, title: "Sobre você", time: "sem tempo" },
  { icon: NotebookPen, title: "Gramática e vocabulário", time: "12 min" },
  { icon: Headphones, title: "Escuta", time: "8 min" },
  { icon: PenLine, title: "Escrita", time: "10 min" },
];

const baseBenefits: ReactNode[] = [
  "Material didático digital interativo incluso",
  <>
    Prática de fala em <strong>todas</strong> as aulas
  </>,
  <>
    <strong>Feedback individual</strong> semanal ao longo do processo
  </>,
  "Acesso à plataforma Google Classroom com atividades para realizar",
];

const individualOptions = [
  {
    title: "1 vez por semana",
    meta: "4 aulas ao vivo no mês",
    price: "R$ 200",
    extras: [] as ReactNode[],
    note: "10% off no 1º mês se indicar um amigo*",
  },
  {
    title: "2 vezes por semana",
    meta: "8 aulas no mês, ou 2h no mesmo dia",
    price: "R$ 380",
    extras: [
      <strong key="extra">1 aula extra de conversação por mês</strong>,
      <strong key="gravadas">Aulas gravadas</strong>,
    ],
    tag: "mais evolução",
  },
];

const groupPlans: {
  title: string;
  meta: string;
  price: string;
  benefits: ReactNode[];
  cta: { label: string; message: string };
  isNew?: boolean;
  note?: string;
  test?: boolean;
}[] = [
  {
    title: "Aulas em dupla",
    meta: "Estude junto com quem você quiser",
    price: "R$ 170",
    benefits: baseBenefits,
    cta: {
      label: "Quero saber sobre aulas em dupla",
      message:
        "Oi, Teacher Thaís! Quero saber mais sobre as aulas de inglês em dupla. :)",
    },
  },
  {
    title: "Aulas em turma",
    meta: "Até 4 pessoas, todo mundo no mesmo nível",
    price: "R$ 140",
    benefits: [
      "Turma montada por nível, a partir do teste de nivelamento",
      "Turma mista ou só com pessoas do mesmo gênero, você escolhe",
      ...baseBenefits,
    ],
    cta: {
      label: "Tenho interesse em aulas em turma",
      message:
        "Oi, Teacher Thaís! Tenho interesse em aulas de inglês em turma. :)",
    },
    isNew: true,
    note: "A turma abre quando fecharmos 3 ou 4 pessoas do mesmo nível com horário em comum.",
    test: true,
  },
];

const testimonials = [
  {
    name: "Rodrigo",
    text: "Estou no meu primeiro mês e já percebo que estou conseguindo destravar algumas frases e falar com mais confiança.",
  },
  {
    name: "Laura",
    text: "Gosto muito de como as aulas são adaptadas ao que eu preciso. Sinto que cada encontro tem um propósito.",
  },
  {
    name: "Clarice",
    text: "A prática de fala em todas as aulas está me ajudando a perder a vergonha e pensar menos antes de responder.",
  },
  {
    name: "Flávia",
    text: "As explicações são claras e eu gosto de ter atividades para continuar praticando depois da aula.",
  },
  {
    name: "Carol",
    text: "Estou conseguindo perceber minha evolução e me sinto muito mais confortável para tentar falar inglês.",
  },
  {
    name: "Lucas",
    text: "O acompanhamento e o feedback ao longo das aulas fazem diferença porque consigo perceber melhor minha evolução no inglês.",
  },
];

// `pendente`: resposta que ainda precisa ser confirmada pela Thaís antes de ir ao ar.
const faqs: { question: string; answer: ReactNode; pendente?: boolean }[] = [
  {
    question: "Como funcionam as aulas individuais?",
    answer:
      "São aulas ao vivo pelo Google Meet, só você e a Teacher Thaís. Você escolhe entre 1 ou 2 vezes por semana, e cada aula é preparada a partir do seu nível e dos seus objetivos. No plano de 2 vezes por semana, também dá para fazer as 2 horas no mesmo dia.",
  },
  {
    question: "Como funcionam as aulas em dupla e em turma?",
    answer:
      "Na dupla, você estuda junto com quem quiser. A turma tem até 4 pessoas do mesmo nível, é montada a partir do teste de nivelamento e pode ser mista ou só com pessoas do mesmo gênero, sem diferença de preço. Ela abre quando fecharmos 3 ou 4 pessoas com horário em comum. Nos dois formatos o valor é por pessoa.",
  },
  {
    question: "Preciso ter conhecimento prévio de inglês?",
    answer:
      "Não. As aulas são adaptadas ao seu nível e aos seus objetivos, inclusive para quem está começando do zero.",
  },
  {
    question: "Preciso fazer o teste de nivelamento?",
    answer: (
      <>
        Para as turmas, sim: é com ele que as pessoas são agrupadas por nível.
        Para aulas individuais ou em dupla, o teste é opcional (o seu nível
        também é avaliado na primeira aula), mas qualquer pessoa pode fazer o{" "}
        <Link
          href={NIVELAMENTO_URL}
          className="font-semibold text-purple-ink underline underline-offset-4"
        >
          teste de nivelamento
        </Link>{" "}
        para já chegar sabendo o seu nível.
      </>
    ),
  },
  {
    question: "Como funciona o material didático?",
    answer:
      "O material digital interativo está incluso em todos os planos e fica disponível para você revisar quando quiser. Você também tem acesso ao Google Classroom, com atividades para fazer entre as aulas. Se quiser ir além, o plano de estudos personalizado sai por R$ 10 a mais no mês, com um roteiro de segunda a domingo.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "[A CONFIRMAR] Formas de pagamento, data de vencimento e se o valor é mensal.",
    pendente: true,
  },
  {
    question: "Qual é a política de cancelamento e reposição?",
    answer:
      "[A CONFIRMAR] Com quanto tempo de antecedência dá para remarcar, como funciona a reposição e como cancelar o plano.",
    pendente: true,
  },
  {
    question: "Como faço para começar?",
    answer: (
      <>
        É só mandar uma mensagem no{" "}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-purple-ink underline underline-offset-4"
        >
          WhatsApp
        </a>{" "}
        contando o seu objetivo e a modalidade que te interessa. Se quiser, faça
        antes o teste de nivelamento e envie o resultado junto.
      </>
    ),
  },
];

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`sparkle pointer-events-none absolute fill-current ${className} natal:text-gold`}
    >
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12 6.6-.6 11.4-5.4 12-12Z" />
    </svg>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`fill-none stroke-current ${className}`}
      strokeWidth="1.8"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" className="fill-current" />
    </svg>
  );
}

function WhatsappIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`fill-current ${className}`}
    >
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function EstrelaFaixa({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`size-3 shrink-0 fill-purple natal:fill-gold ${className}`}
    >
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12 6.6-.6 11.4-5.4 12-12Z" />
    </svg>
  );
}

function SectionHead({
  kicker,
  title,
  text,
  className = "",
}: {
  kicker: string;
  title: ReactNode;
  text?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`reveal max-w-3xl ${className}`}>
      <div className="kicker">{kicker}</div>
      <h2 className="mt-5 text-[clamp(2.25rem,4.8vw,3.75rem)] leading-[1.08] tracking-[-0.02em]">
        {title}
      </h2>
      {text && (
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-plum-soft">
          {text}
        </p>
      )}
    </div>
  );
}

function Benefits({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3 text-[0.9375rem]">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <Check
            className="mt-1 size-4 shrink-0 text-purple"
            strokeWidth={2.5}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ContactButton({
  label,
  message,
  className = "cta",
}: {
  label: string;
  message: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <WhatsappIcon className="size-4 shrink-0" />
      {label}
    </a>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip">
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
        <FaixaNatal />
        <nav className="relative mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 rounded-full border border-lilac/60 bg-cream/90 pr-2 pl-4 shadow-[0_12px_40px_-24px_rgb(81_54_109/0.45)] backdrop-blur-md sm:h-[4.75rem] sm:pl-6">
          <a href="#inicio" className="relative shrink-0">
            <Azevinho className="absolute -top-3 -left-3 w-9 -rotate-12 sm:w-10" />
            <Image
              {...LOGO}
              alt="Learn with Teacher Thaís"
              preload
              className="h-12 w-auto sm:h-[3.75rem]"
            />
          </a>
          <div className="flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-plum-soft transition-colors hover:text-plum max-lg:hidden"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta min-h-11 px-5 py-3 text-[0.6875rem]"
            >
              <WhatsappIcon className="size-4 shrink-0" />
              <span className="max-[380px]:hidden">Fale comigo</span>
              <span className="min-[381px]:hidden">WhatsApp</span>
            </a>
          </div>
          <PiscaPisca />
        </nav>
      </header>

      <main>
        {/* 1. Apresentação */}
        <section
          id="inicio"
          className="relative px-5 pt-32 pb-16 natal:pt-[10.5rem] sm:pt-40 sm:natal:pt-[12.75rem] lg:pt-44 lg:pb-24 lg:natal:pt-[13.75rem]"
        >
          <Neve />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div>
              <div className="kicker">
                Learn with Teacher Thaís · Inglês online
              </div>
              <h1 className="mt-6 text-[clamp(2.9rem,7.6vw,5.75rem)] leading-[1.02] tracking-[-0.025em]">
                Inglês para você{" "}
                <em>
                  finalmente começar a{" "}
                  <span className="relative whitespace-nowrap">
                    falar.
                    <svg
                      viewBox="0 0 200 14"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute -bottom-[0.06em] left-0 h-[0.12em] w-full fill-none stroke-lilac"
                    >
                      <path
                        d="M2 9c28-7 52-7 78-2s52 6 118-3"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </em>
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-plum-soft sm:text-xl">
                Aulas online e personalizadas — individuais, em dupla ou em
                turma — construídas para o seu nível, seus objetivos e o{" "}
                <span className="font-serif text-[1.2em] font-medium text-plum italic">
                  seu ritmo
                </span>
                , com conversação desde o primeiro dia.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta"
                >
                  Agendar minha aula
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </a>
                <Link href={NIVELAMENTO_URL} className="cta-outline">
                  Faça o teste de nivelamento
                </Link>
              </div>
              <a
                href="#planos"
                className="mt-6 inline-block border-b border-plum/25 pb-0.5 text-sm font-semibold text-plum-soft transition-colors hover:border-purple hover:text-plum"
              >
                Ver planos e valores
              </a>
            </div>

            <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-t-full rounded-b-[2.5rem] border border-lilac"
              />
              <div className="relative aspect-3/4 overflow-hidden rounded-t-full rounded-b-4xl shadow-[0_40px_80px_-40px_rgb(81_54_109/0.55)]">
                <Image
                  src="/images/mesa-de-estudos.jpg"
                  alt="Mesa de estudos com livros, caderno aberto e uma xícara de café"
                  fill
                  preload
                  sizes="(min-width: 1024px) 420px, 384px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-plum-deep/0 via-plum-deep/30 to-plum-deep/90"
                />
                <blockquote className="absolute inset-x-0 bottom-0 p-7 font-serif text-xl leading-snug text-white sm:p-8 sm:text-[1.4rem]">
                  “O que eu mais amo é ver a hora em que o aluno para de
                  traduzir tudo na cabeça e simplesmente{" "}
                  <span className="text-lilac italic">começa a falar.</span>”
                </blockquote>
              </div>
              <div className="absolute top-[18%] -left-4 rounded-full border border-lilac bg-cream px-4 py-2 text-xs font-bold tracking-wide shadow-[0_14px_30px_-16px_rgb(81_54_109/0.5)] sm:-left-10">
                Certificação nível C2
              </div>
              <Sparkle className="-top-5 right-3 size-8 text-lilac-deep" />
            </figure>
          </div>
        </section>

        <div className="faixa overflow-hidden border-y [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] border-lilac/70 bg-lavender/50 py-5 font-serif text-lg italic sm:text-xl">
          {/* Deslizando (padrão) */}
          <div className="flex w-max motion-reduce:hidden faixa-trilho">
            {[0, 1].map((copia) => (
              <ul
                key={copia}
                aria-label={copia === 0 ? "Diferenciais" : undefined}
                aria-hidden={copia === 1 ? true : undefined}
                className="flex shrink-0 items-center"
              >
                {[...advantages, ...advantages, ...advantages].map(
                  (advantage, index) => (
                    <li
                      key={index}
                      aria-hidden={copia === 0 && index >= advantages.length ? true : undefined}
                      className="flex items-center gap-8 pr-8 whitespace-nowrap"
                    >
                      {advantage}
                      <EstrelaFaixa />
                    </li>
                  ),
                )}
              </ul>
            ))}
          </div>
          {/* Parada, para quem pediu menos movimento no aparelho */}
          <ul
            aria-label="Diferenciais"
            className="mx-auto hidden max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 motion-reduce:flex"
          >
            {advantages.map((advantage, index) => (
              <li key={advantage} className="flex items-center gap-8">
                {index > 0 && <EstrelaFaixa className="max-sm:hidden" />}
                {advantage}
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Sobre a professora */}
        <section
          id="sobre"
          className="relative scroll-mt-24 natal:scroll-mt-36 px-5 py-24 lg:py-32"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="reveal relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2.5rem] bg-lavender"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-t-full rounded-b-[2.75rem] border border-lilac"
              />
              <div className="relative aspect-3/4 overflow-hidden rounded-t-full rounded-b-[2.5rem] shadow-[0_40px_80px_-44px_rgb(81_54_109/0.6)]">
                <Image
                  src="/images/teacher-thais.jpg"
                  alt="Teacher Thaís"
                  fill
                  sizes="(min-width: 1024px) 440px, 384px"
                  className="object-cover object-[center_30%]"
                />
              </div>
              <LuzesFoto />
              <Sparkle className="-top-4 -right-2 size-7 text-purple" />
            </div>

            <div>
              <SectionHead
                kicker="Sobre a professora"
                title={
                  <>
                    Uma aula que começa <em>te ouvindo.</em>
                  </>
                }
                text="Antes de traçar o caminho, a ideia é entender seus objetivos, sua experiência com o inglês e o que costuma te travar na hora de falar."
              />
              <div className="reveal mt-8 border-l-2 border-lilac pl-6">
                <p className="font-serif text-xl leading-snug sm:text-2xl">
                  A Teacher Thaís dá aulas de inglês há mais de 2 anos e
                  acredita que a diferença está em{" "}
                  <em className="text-purple-ink">
                    como o seu inglês vai ser trabalhado
                  </em>
                  .
                </p>
                <p className="mt-4 text-lg leading-relaxed text-plum-soft">
                  As aulas são preparadas considerando seus objetivos e o que
                  for descoberto sobre o seu momento com o idioma.
                </p>
              </div>
              <ul
                aria-label="Formação e experiência"
                className="reveal mt-10 grid gap-3 sm:grid-cols-2"
              >
                {credentials.map(({ icon: Icon, label, title }) => (
                  <li
                    key={title}
                    className="flex items-center gap-4 rounded-2xl border border-lilac/70 bg-white/70 p-4"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lavender text-purple-ink">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="block text-[0.6875rem] font-bold tracking-[0.16em] text-purple-ink uppercase">
                        {label}
                      </span>
                      <span className="font-serif text-[1.05rem] leading-tight font-medium">
                        {title}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Como funcionam as aulas */}
        <section
          id="como-funciona"
          className="relative scroll-mt-24 natal:scroll-mt-36 bg-lavender/60 px-5 py-24 lg:py-32"
        >
          <div className="relative mx-auto max-w-6xl">
            <SectionHead
              kicker="Como funcionam as aulas"
              title={
                <>
                  Um caminho simples, pensado <em>a partir de você.</em>
                </>
              }
              text="Você não precisa se encaixar em uma aula pronta. A aula é que se adapta ao seu momento."
            />
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((step) => (
                <li key={step.number} className="reveal">
                  <span className="outline-numeral block font-serif text-[5.5rem] leading-[0.85] italic lg:text-[6.5rem]">
                    {step.number}
                  </span>
                  <div className="mt-5 border-t border-plum/20 pt-5">
                    <h3 className="text-2xl leading-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-plum-soft">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="reveal rounded-[1.75rem] border border-lilac/70 bg-cream p-6"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-lavender text-purple-ink">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-xl leading-tight">{title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-plum-soft">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Teste de nivelamento */}
        <section
          id="nivelamento"
          className="scroll-mt-24 natal:scroll-mt-36 px-5 py-24 lg:py-32"
        >
          <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-plum px-6 py-14 text-cream natal:pt-28 sm:px-12 sm:natal:pt-14 lg:px-16 lg:py-20 lg:natal:pt-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[2rem] border border-lilac/30"
            />
            <Sparkle className="top-10 right-10 size-8 text-lilac natal:hidden" />
            <Neve quantidade={12} claro />
            <BolasDeNatal className="right-8 sm:right-14" />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="kicker text-lilac before:bg-lilac">
                  Teste de nivelamento
                </div>
                <h2 className="mt-5 text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.08] tracking-[-0.02em]">
                  Descubra seu nível de inglês{" "}
                  <em className="text-lilac">antes de começar.</em>
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-lavender">
                  Aberto para qualquer pessoa: quem procura aulas individuais,
                  em dupla ou em turma. Leva cerca de 30 minutos, e a Teacher
                  Thaís lê sua escrita e confirma o seu nível em até 48h.
                </p>
                <Link
                  href={NIVELAMENTO_URL}
                  className="cta cta-light mt-9 w-full sm:w-auto"
                >
                  Faça o teste de nivelamento
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
              <ol className="grid gap-3">
                {testStages.map(({ icon: Icon, title, time }, index) => (
                  <li
                    key={title}
                    className="flex items-center gap-3 rounded-2xl border border-lilac/25 bg-white/5 px-4 py-4 sm:gap-4 sm:px-5"
                  >
                    <span className="font-serif text-2xl text-lilac italic">
                      {index + 1}
                    </span>
                    <Icon
                      className="size-5 shrink-0 text-lilac"
                      strokeWidth={1.6}
                    />
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                      <span className="font-medium">{title}</span>
                      <span className="text-xs font-bold tracking-widest whitespace-nowrap text-lilac uppercase">
                        {time}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 5. Planos e valores */}
        <section
          id="planos"
          className="relative scroll-mt-24 natal:scroll-mt-36 px-5 pb-24 lg:pb-32"
        >
          <div className="relative mx-auto max-w-6xl">
            <SectionHead
              kicker="Planos e valores"
              title={
                <>
                  Escolha o formato que combina com <em>a sua rotina.</em>
                </>
              }
              text="Três modalidades, todas online e com material incluso."
            />

            <article className="reveal frame mt-14 rounded-[2.5rem] border border-lilac bg-white p-6 sm:p-10 lg:p-12">
              <div className="relative flex flex-col gap-10 lg:flex-row lg:gap-14">
                <div className="lg:w-[38%]">
                  <span className="inline-flex rounded-full bg-lavender px-4 py-1.5 text-xs font-bold tracking-[0.16em] text-purple-ink uppercase">
                    Só você e a professora
                  </span>
                  <h3 className="mt-5 text-4xl leading-none sm:text-5xl">
                    Aulas <em>individuais</em>
                  </h3>
                  <p className="mt-4 text-plum-soft">
                    Aula ao vivo no seu ritmo, com o conteúdo inteiro pensado
                    para os seus objetivos.
                  </p>
                  <div className="mt-8">
                    <Benefits items={baseBenefits} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {individualOptions.map((option) => (
                      <div
                        key={option.title}
                        className={`relative flex flex-col rounded-[1.75rem] border p-6 sm:p-7 ${
                          option.tag
                            ? "border-purple bg-lavender/60"
                            : "border-lilac/70 bg-cream"
                        }`}
                      >
                        {option.tag && (
                          <span className="absolute -top-3 right-6 rounded-full bg-plum px-3 py-1 text-[0.6875rem] font-bold tracking-[0.16em] text-cream uppercase">
                            {option.tag}
                          </span>
                        )}
                        <h4 className="font-serif text-xl leading-tight font-medium">
                          {option.title}
                        </h4>
                        <p className="mt-1 text-sm text-plum-soft">
                          {option.meta}
                        </p>
                        <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                          <span className="font-serif text-[2.75rem] leading-none font-medium whitespace-nowrap">
                            {option.price}
                          </span>
                          <span className="text-sm text-plum-soft">/mês</span>
                        </p>
                        {option.extras.length > 0 && (
                          <div className="mt-6 border-t border-lilac/70 pt-5">
                            <p className="mb-3 text-xs font-bold tracking-[0.16em] text-purple-ink uppercase">
                              Além de tudo ao lado
                            </p>
                            <Benefits items={option.extras} />
                          </div>
                        )}
                        {option.note && (
                          <p className="mt-6 text-sm font-semibold text-purple-ink">
                            {option.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  <ContactButton
                    label="Tenho interesse em aulas individuais"
                    message="Oi, Teacher Thaís! Tenho interesse em aulas individuais de inglês. :)"
                    className="cta w-full"
                  />
                </div>
              </div>
            </article>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {groupPlans.map((plan) => (
                <div key={plan.title} className="flex flex-col gap-4">
                  <article className="reveal frame relative flex flex-1 flex-col rounded-[2.5rem] border border-lilac bg-white p-6 sm:p-10">
                    {plan.isNew && (
                      <span className="absolute -top-3 right-8 z-10 rounded-full bg-plum px-3 py-1 text-[0.6875rem] font-bold tracking-[0.16em] text-cream uppercase">
                        Novo
                      </span>
                    )}
                    <div className="relative flex flex-1 flex-col">
                      <h3 className="text-4xl leading-none">{plan.title}</h3>
                      <p className="mt-3 text-plum-soft">{plan.meta}</p>
                      <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                        <span className="font-serif text-[2.75rem] leading-none font-medium whitespace-nowrap">
                          {plan.price}
                        </span>
                        <span className="text-sm text-plum-soft">
                          /mês por pessoa
                        </span>
                      </p>
                      <div className="mt-7 flex-1 border-t border-lilac/70 pt-7">
                        <Benefits items={plan.benefits} />
                      </div>
                      <ContactButton
                        {...plan.cta}
                        className="cta mt-9 w-full"
                      />
                      {plan.test && (
                        <Link
                          href={`${NIVELAMENTO_URL}?plano=turma`}
                          className="cta-outline mt-3 w-full"
                        >
                          Fazer o teste de nivelamento
                        </Link>
                      )}
                    </div>
                  </article>
                  {plan.note && (
                    <p className="px-4 text-center text-sm leading-relaxed text-plum-soft">
                      {plan.note}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="reveal mx-auto mt-12 max-w-3xl space-y-4 text-center text-sm leading-relaxed text-plum-soft">
              <p>
                Em qualquer modalidade, o plano de estudos personalizado sai
                por <strong className="text-plum">R$ 10 a mais no mês</strong>.
              </p>
              <p className="text-xs">
                *Indique um amigo para as aulas individuais e, caso ele
                contrate um plano, você recebe 10% de desconto em uma
                mensalidade. O benefício é válido para planos individuais, não
                é cumulativo com outros descontos e é aplicado após a
                confirmação da matrícula e do primeiro pagamento do aluno
                indicado.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Depoimentos */}
        <section
          id="depoimentos"
          className="relative scroll-mt-24 natal:scroll-mt-36 bg-lavender/60 px-5 py-24 lg:py-32"
        >
          <div className="relative mx-auto max-w-6xl">
            <SectionHead
              kicker="Depoimentos"
              title={
                <>
                  Quem vive as aulas conta <em>como está sendo.</em>
                </>
              }
            />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <figure
                  key={testimonial.name}
                  className="lift reveal flex flex-col rounded-[2rem] border border-lilac/70 bg-cream p-7 sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="block h-8 font-serif text-6xl leading-none text-lilac-deep"
                  >
                    “
                  </span>
                  <blockquote className="mt-4 flex-1 font-serif text-lg leading-snug">
                    {testimonial.text}
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3 border-t border-lilac/60 pt-5 text-sm font-bold tracking-wide">
                    <span
                      aria-hidden="true"
                      className="flex size-9 items-center justify-center rounded-full bg-plum font-serif text-lg text-cream italic"
                    >
                      {testimonial.name[0]}
                    </span>
                    {testimonial.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Dúvidas frequentes */}
        <section id="faq" className="relative scroll-mt-24 natal:scroll-mt-36 px-5 py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <SectionHead
              kicker="Dúvidas frequentes"
              title={
                <>
                  Antes de começar, <em>talvez você queira saber.</em>
                </>
              }
              text="As respostas mais importantes para você entender como as aulas funcionam."
              className="lg:sticky lg:top-32 lg:self-start [&_h2]:text-[clamp(2rem,3.8vw,3rem)]"
            />
            <Accordion className="reveal border-t border-plum/20">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={faq.question}
                  className="border-plum/20"
                >
                  <AccordionTrigger className="items-center gap-6 rounded-none py-6 font-serif text-lg font-medium hover:text-purple-ink hover:no-underline sm:text-xl **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-purple-ink">
                    <span className="flex items-baseline gap-4">
                      <span className="font-sans text-xs font-bold tracking-widest text-purple-ink">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent
                    className={`pr-8 pb-6 pl-9 text-base leading-relaxed ${
                      faq.pendente
                        ? "rounded-xl bg-amber-100 py-3 font-semibold text-amber-900"
                        : "text-plum-soft"
                    }`}
                  >
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 8. Chamada final */}
        <section className="px-5 pb-12">
          <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-plum px-6 py-16 text-cream natal:pt-28 sm:px-14 sm:natal:pt-16 lg:py-24 lg:natal:pt-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[2rem] border border-lilac/30"
            />
            <Sparkle className="top-12 right-[12%] size-10 text-lilac natal:hidden" />
            <Sparkle className="right-[28%] bottom-14 size-4 text-lavender [animation-delay:1.5s] natal:hidden max-sm:hidden" />
            <Neve quantidade={14} claro />
            <BolasDeNatal className="right-8 sm:right-16" />
            <div className="relative max-w-3xl">
              <h2 className="text-[clamp(2.25rem,5.4vw,4.25rem)] leading-[1.05] tracking-[-0.02em]">
                Seu inglês não precisa estar perfeito para você{" "}
                <em className="text-lilac">começar a falar.</em>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-lavender">
                A gente começa do seu nível, no seu ritmo e com um plano que
                faça sentido para a sua rotina.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta cta-light py-5"
                >
                  <WhatsappIcon className="size-5 shrink-0" />
                  Conversar no WhatsApp
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-outline border-lilac/50 py-5 text-cream hover:border-lilac hover:bg-white/10"
                >
                  <InstagramIcon className="size-5 shrink-0" />
                  @learnwithteacherthais
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-5 pt-8 pb-28 sm:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 border-t border-lilac/70 pt-10 text-sm text-plum-soft md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Image
              {...LOGO}
              alt="Learn with Teacher Thaís"
              className="h-24 w-auto sm:h-28"
            />
            <span>Aulas de inglês online • Pelo Google Meet</span>
          </div>
          <div className="flex flex-col items-center gap-3 md:items-end">
            <span className="text-xs font-bold tracking-[0.16em] text-purple-ink uppercase">
              Fale comigo
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lilac bg-white px-4 py-2 font-semibold text-plum transition-colors hover:border-purple"
              >
                <WhatsappIcon className="size-4" />
                WhatsApp
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Teacher Thaís"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lilac bg-white px-4 py-2 font-semibold text-plum transition-colors hover:border-purple"
              >
                <InstagramIcon className="size-4" />
                Instagram
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok da Teacher Thaís"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lilac bg-white px-4 py-2 font-semibold text-plum transition-colors hover:border-purple"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-4 fill-current"
                >
                  <path d="M15.5 4.5c.7 1.9 2 3.1 4 3.5v3.1c-1.5 0-2.9-.4-4-1.2v5.5a5.4 5.4 0 1 1-4.7-5.3v3.2a2.3 2.3 0 1 0 1.6 2.2V4.5h3.1Z" />
                </svg>
                TikTok
              </a>
            </div>
            <span className="text-xs">@learnwithteacherthais</span>
          </div>
        </div>
        <FelizNatal />
        <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-plum-soft">
          Desenvolvido por{" "}
          <a
            href="https://www.instagram.com/gabrielmai_/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-plum underline-offset-4 transition-colors hover:text-purple-ink hover:underline"
          >
            @gabrielmai_
          </a>
        </p>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com a Teacher Thaís no WhatsApp"
        className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-plum text-cream shadow-[0_14px_30px_-10px_rgb(81_54_109/0.7)] transition hover:-translate-y-0.5 hover:bg-plum-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple sm:right-6 sm:bottom-6"
      >
        <WhatsappIcon className="size-7" />
      </a>
    </div>
  );
}
