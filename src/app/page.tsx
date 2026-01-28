'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/Badge';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';

const problems = [
  'Você até começa a ler, mas não consegue manter o ritmo por semanas.',
  'A leitura é passiva e o conteúdo escapa rápido da memória.',
  'Falta tempo para estudar com profundidade e revisar depois.',
  'Você sabe a teoria, mas trava na hora de aplicar em conversas reais.',
  'Sem um sistema, o progresso fica invisível e desmotivador.'
];

const steps = [
  {
    title: 'Ouça rápido',
    description: 'Resumo em áudio de 1min30 para captar o essencial do capítulo.'
  },
  {
    title: 'Aprofunde',
    description: 'Áudio detalhado para entender a intenção por trás de cada ideia.'
  },
  {
    title: 'Visualize',
    description: 'Infográfico e book dinâmico para organizar tudo com clareza.'
  },
  {
    title: 'Aplique',
    description: 'Sugestões práticas e diretas para testar no seu dia a dia.'
  },
  {
    title: 'Teste (quiz)',
    description: 'Recuperação ativa para fixar e medir seu progresso real.'
  }
];

const kitItems = [
  {
    title: 'Áudio curto',
    detail: 'Pílula diária (~1min30) para começar rápido.'
  },
  {
    title: 'Áudio longo',
    detail: 'Versão completa (~15min) com explicações autorais.'
  },
  {
    title: 'Infográfico',
    detail: 'Mapa mental para fixar ideias e relacionar conceitos.'
  },
  {
    title: 'Book dinâmico',
    detail: 'Conteúdo visual com imagens e insights autorais.'
  },
  {
    title: 'Vídeo didático',
    detail: 'Aula dinâmica (~5min) para visualizar a aplicação.'
  },
  {
    title: 'Gamificação',
    detail: 'XP, badges, streak e níveis para manter consistência.'
  }
];

const demoTabs = [
  {
    id: 'audio-curto',
    label: 'Áudio curto',
    content: 'Player placeholder • Resumo rápido do Capítulo 1.'
  },
  {
    id: 'audio-longo',
    label: 'Áudio longo',
    content: 'Player placeholder • Versão detalhada do Capítulo 1.'
  },
  {
    id: 'infografico',
    label: 'Infográfico',
    content: 'Preview placeholder do mapa mental (imagem).'
  },
  {
    id: 'book',
    label: 'Book dinâmico',
    content: 'Carrossel placeholder com páginas visuais.'
  },
  {
    id: 'video',
    label: 'Vídeo',
    content: 'Embed placeholder do vídeo didático.'
  }
];

const audienceYes = [
  'Quer melhorar comunicação, carisma, liderança e networking.',
  'Prefere aprender por áudio, vídeo e recursos visuais.',
  'Busca um método prático para lembrar e aplicar mais rápido.',
  'Gosta de acompanhar progresso e manter consistência.'
];

const audienceNo = [
  'Procura o PDF do livro (não está incluído).',
  'Quer promessas milagrosas ou atalhos irreais.',
  'Não pretende estudar nem aplicar no dia a dia.'
];

const outcomes = [
  'Mais clareza para iniciar e conduzir conversas importantes.',
  'Confiança para se expressar em reuniões, vendas e networking.',
  'Aplicação prática no trabalho e nas relações pessoais.',
  'Consistência ao estudar sem sobrecarga e sem enrolação.'
];

const faqs = [
  {
    question: 'Isso é o livro?',
    answer: 'Não. É um kit autoral de estudo com áudio, vídeo, infográficos e quizzes.'
  },
  {
    question: 'O PDF vem junto?',
    answer: 'Não. O livro não está incluído e não é disponibilizado no kit.'
  },
  {
    question: 'Como acesso o conteúdo?',
    answer: 'Acesso via TODO_PLATAFORMA (área de membros/link privado).' 
  },
  {
    question: 'Funciona no celular?',
    answer: 'Sim. O kit foi pensado para mobile e pode ser usado em qualquer dispositivo.'
  },
  {
    question: 'Quanto tempo por dia?',
    answer: 'Sugerimos 10 a 20 minutos por capítulo, com microlearning diário.'
  },
  {
    question: 'Posso baixar os materiais?',
    answer: 'Definição em TODO_DOWNLOAD_POLICY.'
  },
  {
    question: 'Terá atualizações?',
    answer: 'Definição em TODO_UPDATE_POLICY.'
  },
  {
    question: 'Qual a garantia?',
    answer: '7 dias de garantia para você testar com tranquilidade.'
  },
  {
    question: 'Tem suporte?',
    answer: 'Definição em TODO_SUPPORT_CHANNEL.'
  },
  {
    question: 'Sou iniciante, serve?',
    answer: 'Sim. O kit é didático e pensado para quem está começando.'
  }
];

const testimonials = Array.from({ length: 6 }).map((_, index) => ({
  name: `Depoimento ${index + 1}`,
  role: 'Depoimento (substituir)',
  quote: 'Depoimento (substituir)'
}));

export default function Home() {
  const [activeTab, setActiveTab] = useState(demoTabs[0].id);

  const activeContent = useMemo(
    () => demoTabs.find((tab) => tab.id === activeTab) ?? demoTabs[0],
    [activeTab]
  );

  return (
    <main className="bg-surface-900 text-white">
      <div className="relative overflow-hidden bg-aurora-gradient">
        <div className="absolute inset-0">
          <motion.div
            className="absolute -left-10 top-20 h-64 w-64 rounded-full floating-orb"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute right-10 top-10 h-72 w-72 rounded-full floating-orb"
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <Section id="hero" className="relative">
          <div className="container mx-auto px-6">
            <Reveal className="flex flex-col gap-10">
              <Badge>Conteúdo autoral • Funciona no celular • Sem enrolação</Badge>
              <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="space-y-6">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
                    Aprenda e fixe o essencial do livro em minutos por dia — com gamificação e
                    progresso.
                  </h1>
                  <p className="text-base sm:text-lg text-white/70">
                    Um kit autoral por capítulo com áudio, vídeo, infográfico, book dinâmico e
                    quizzes. Você estuda de forma leve, acompanha o progresso e aplica o que aprende
                    no dia a dia.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="text-lg font-semibold text-neon-cyan">
                      R$ 49,90 • acesso imediato
                    </span>
                    <span className="text-sm text-white/60">
                      Pagamento único, sem mensalidade.
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <a href="#oferta" className="button-primary">
                      Quero começar agora
                    </a>
                    <a href="#como-funciona" className="button-secondary">
                      Ver como funciona
                    </a>
                  </div>
                </div>
                <div className="glass card-hover rounded-3xl p-6">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                    <span>Experiência Futurista</span>
                    <span>Modo Focus</span>
                  </div>
                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-white/70">Capítulo 1 • 15 min</p>
                      <p className="mt-2 text-lg font-semibold">Relacionamentos com intenção</p>
                      <div className="mt-4 h-2 rounded-full bg-white/10">
                        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-magenta" />
                      </div>
                      <p className="mt-3 text-xs text-white/50">XP: 120 • Streak: 4 dias</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-sm text-white/70">Quiz rápido</p>
                      <p className="mt-2 text-base font-semibold">
                        O que você aplicou hoje em uma conversa?
                      </p>
                      <div className="mt-3 flex gap-2">
                        {['Ouvi', 'Testei', 'Fiz anotações'].map((label) => (
                          <span
                            key={label}
                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70"
                          >
                            {label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>
      </div>

      <Section id="problema">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon-magenta">O problema</p>
                <h2 className="section-title mt-4">Ler não é o mesmo que fixar e aplicar.</h2>
                <p className="section-subtitle mt-4">
                  Sem estrutura, o conhecimento vira inspiração momentânea. Você precisa de prática
                  guiada e revisão inteligente.
                </p>
              </div>
              <ul className="grid gap-4">
                {problems.map((item) => (
                  <li
                    key={item}
                    className="glass card-hover flex items-start gap-3 rounded-2xl p-4 text-sm text-white/80"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-neon-cyan" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="como-funciona" className="bg-surface-800/40">
        <div className="container mx-auto px-6">
          <Reveal className="space-y-8">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-neon-cyan">A solução</p>
              <h2 className="section-title mt-4">Método por capítulo, do rápido ao aplicável.</h2>
              <p className="section-subtitle mt-4">
                Você não só “consome”, você pratica e fixa.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="glass card-hover rounded-2xl p-4 text-center"
                >
                  <p className="text-sm font-semibold text-neon-cyan">{step.title}</p>
                  <p className="mt-3 text-xs text-white/70">{step.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="conteudo">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon-violet">O que vem dentro</p>
                <h2 className="section-title mt-4">Tudo o que você precisa para fixar.</h2>
                <p className="section-subtitle mt-4">
                  Materiais autorais por capítulo + gamificação para manter o foco.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {kitItems.map((item) => (
                  <div key={item.title} className="glass card-hover rounded-2xl p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <span className="text-xs text-neon-magenta">•</span>
                    </div>
                    <p className="mt-3 text-sm text-white/70">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="demo" className="bg-surface-800/40">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon-cyan">Demo interativa</p>
                <h2 className="section-title mt-4">Capítulo 1 em modo preview.</h2>
                <p className="section-subtitle mt-4">
                  Navegue entre formatos e veja como cada etapa se conecta.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {demoTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                        activeTab === tab.id
                          ? 'border-neon-cyan bg-white/10 text-white'
                          : 'border-white/10 text-white/60 hover:border-white/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="glass rounded-3xl p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50">
                  <span>Preview</span>
                  <span>Carregando</span>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="h-4 w-1/3 rounded-full bg-white/10" />
                  <div className="space-y-2">
                    <div className="h-3 w-full rounded-full bg-white/10" />
                    <div className="h-3 w-5/6 rounded-full bg-white/10" />
                    <div className="h-3 w-2/3 rounded-full bg-white/10" />
                  </div>
                  <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-4 text-sm text-white/70">
                    {activeContent.content}
                  </div>
                  <button type="button" className="button-primary w-full">
                    Desbloquear o kit completo por R$ 49,90
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="publico">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="glass rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-neon-cyan">Para quem é</h3>
                <ul className="mt-4 grid gap-3 text-sm text-white/70">
                  {audienceYes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-neon-cyan" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-neon-magenta">Para quem não é</h3>
                <ul className="mt-4 grid gap-3 text-sm text-white/70">
                  {audienceNo.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-neon-magenta" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="resultados" className="bg-surface-800/40">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon-violet">
                  O que muda na prática
                </p>
                <h2 className="section-title mt-4">Resultados plausíveis e consistentes.</h2>
                <p className="section-subtitle mt-4">
                  A transformação acontece quando você revisa, pratica e acompanha seu avanço.
                </p>
              </div>
              <div className="grid gap-4">
                {outcomes.map((item) => (
                  <div key={item} className="glass card-hover rounded-2xl p-4">
                    <p className="text-sm text-white/80">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="prova-social">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon-cyan">Prova social</p>
                <h2 className="section-title mt-4">Depoimentos que você poderá substituir.</h2>
                <p className="section-subtitle mt-4">
                  Espaços reservados para avaliações reais de alunos.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((item) => (
                  <div key={item.name} className="glass card-hover rounded-2xl p-5">
                    <p className="text-sm text-white/70">{item.quote}</p>
                    <div className="mt-4">
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-white/50">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="oferta" className="bg-surface-800/60">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon-magenta">
                  Oferta e checkout
                </p>
                <h2 className="section-title mt-4">Kit completo (todos os capítulos).</h2>
                <p className="section-subtitle mt-4">
                  Um investimento único para ter o método completo e aplicar quando quiser.
                </p>
                <ul className="mt-6 grid gap-3 text-sm text-white/70">
                  <li>✔ Áudios curtos e longos por capítulo</li>
                  <li>✔ Infográficos e book dinâmico autorais</li>
                  <li>✔ Vídeos didáticos + quizzes interativos</li>
                  <li>✔ Gamificação com XP, badges e progresso</li>
                </ul>
                <p className="mt-6 text-sm text-white/60">
                  Garantia de 7 dias para testar sem risco.
                </p>
              </div>
              <div className="glass rounded-3xl p-6">
                <div className="flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                    Kit completo
                  </span>
                  <p className="text-4xl font-semibold text-neon-cyan">R$ 49,90</p>
                  <p className="text-sm text-white/70">Pagamento único • Acesso imediato</p>
                  <a
                    href="TODO_CHECKOUT_URL"
                    className="button-primary w-full"
                    aria-label="Comprar agora"
                  >
                    Comprar agora
                  </a>
                  <div className="text-xs text-white/50">
                    Link do checkout: TODO_CHECKOUT_URL
                  </div>
                  <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                      Métodos
                    </p>
                    <p className="mt-2 text-sm text-white/70">Cartão • Pix</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="lead">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="glass rounded-3xl p-6 sm:p-10">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-neon-cyan">Plano B</p>
                  <h2 className="section-title mt-4">Quer receber uma amostra e avisos?</h2>
                  <p className="section-subtitle mt-4">
                    Deixe seu WhatsApp ou e-mail para receber conteúdos de demonstração e avisos de
                    novas versões.
                  </p>
                </div>
                <form className="flex flex-col gap-4">
                  <label className="text-xs uppercase tracking-[0.3em] text-white/50">
                    WhatsApp ou e-mail
                  </label>
                  <input
                    type="text"
                    placeholder="Seu WhatsApp ou e-mail"
                    className="rounded-2xl border border-white/10 bg-surface-900/60 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
                  />
                  <button type="submit" className="button-secondary">
                    Quero receber
                  </button>
                  <p className="text-xs text-white/50">Sem spam. Apenas novidades relevantes.</p>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="faq" className="bg-surface-800/40">
        <div className="container mx-auto px-6">
          <Reveal>
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-neon-violet">FAQ</p>
                <h2 className="section-title mt-4">Perguntas frequentes</h2>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {faqs.map((item) => (
                  <details key={item.question} className="glass rounded-2xl p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-white/90">
                      {item.question}
                    </summary>
                    <p className="mt-3 text-sm text-white/70">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <footer className="border-t border-white/10 bg-surface-900/80 py-10">
        <div className="container mx-auto px-6 text-sm text-white/60">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Produto independente, não afiliado ao autor/editora. Você está adquirindo materiais
              autorais de estudo. O livro não está incluído.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="TODO_TERMS_URL" className="hover:text-white">
                Termos
              </a>
              <a href="TODO_PRIVACY_URL" className="hover:text-white">
                Privacidade
              </a>
              <a href="mailto:TODO_EMAIL" className="hover:text-white">
                Contato
              </a>
              <a href="https://wa.me/TODO_WHATSAPP" className="hover:text-white">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
