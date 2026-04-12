import React, { useState, useEffect, useRef } from 'react';
import {
  PlayCircle, BookOpen, Wrench, ChevronDown, ChevronUp,
  Cpu, Video, Mic, Sparkles, TrendingUp, Gift,
  Lock, Layers, Map, Rocket, Zap, Target,
  Crown, FastForward, Eye, ChevronRight
} from 'lucide-react';

// --- INTERSECTION OBSERVER HOOK ---
function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(el);
      }
    }, { threshold: 0.15, ...options });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, isInView];
}

// --- ANIMATED COUNTER ---
function AnimatedNumber({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const [ref, inView] = useInView();
  const num = parseInt(value) || 0;

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();
    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * num));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, num]);

  return <span ref={ref}>{display}{suffix}</span>;
}

// --- DATA ---
const timelineData = [
  {
    type: 'phase', id: 'f1', number: '01',
    title: 'Ponto de Partida',
    subtitle: 'Entenda o sistema antes de apertar qualquer botao.'
  },
  {
    type: 'module', id: 'm1',
    title: 'Mapa da Maquina',
    description: 'O guia inicial. Entenda como tudo funciona antes de comecar.',
    deliverable: 'Visao clara do caminho e mentalidade certa para comecar.',
    icon: <Map size={28} />,
    lessons: [
      { title: "Comece Por aqui", desc: "A introducao essencial — como navegar a trilha e extrair o maximo.", type: "teorica" },
      { title: "A pergunta que esta na sua cabeca", desc: "Respondendo a duvida que todo mundo tem antes de comecar.", type: "teorica" }
    ]
  },
  {
    type: 'module', id: 'm2',
    title: 'O Clone Perfeito',
    description: 'Clonagem de voz e avatar. Da gravacao ao video completo em 10 minutos.',
    deliverable: 'Voz clonada, avatar construido e video completo pronto.',
    icon: <Mic size={28} />,
    lessons: [
      { title: "Como o sistema de Clonagem Funciona", desc: "Entenda a logica por tras da clonagem antes de executar.", type: "teorica" },
      { title: "Escolha um formato e repita", desc: "O segredo e consistencia — escolha um formato e domine.", type: "teorica" },
      { title: "Como fazer a melhor gravacao", desc: "Qualidade do audio e video base para uma clonagem perfeita.", type: "pratica" },
      { title: "Como clonar voz", desc: "Passo a passo completo de clonagem de voz.", type: "pratica" },
      { title: "Como clonar sua voz gratuitamente", desc: "Alternativa 100% gratuita para clonar sua voz.", type: "pratica", freeTool: true },
      { title: "Hack para sua voz ficar mais limpa", desc: "Tecnica para melhorar drasticamente a qualidade da voz clonada.", type: "pratica", freeTool: true },
      { title: "Colocando seu clone em diferentes cenarios", desc: "Seu clone em qualquer lugar — escritorio, rua, estudio.", type: "pratica" },
      { title: "Gerador automatico de cenarios", desc: "Roube qualquer cenario da internet e use no seu clone.", type: "pratica", freeTool: true },
      { title: "Video completo com clone do inicio ao fim em 10 minutos", desc: "Processo completo — do zero ao video final em 10 min.", type: "pratica" },
      { title: "Como simplesmente virar qualquer pessoa (Freepik)", desc: "Transforme-se em qualquer pessoa usando Freepik.", type: "pratica" },
      { title: "Como virar qualquer pessoa Kling", desc: "Mesmo resultado usando Kling — alternativa poderosa.", type: "pratica" }
    ]
  },
  {
    type: 'phase', id: 'f2', number: '02',
    title: 'Construcao do Influencer',
    subtitle: 'Rosto, corpo, expressoes, roupas, animacoes — tudo do zero com ferramentas gratuitas.'
  },
  {
    type: 'module', id: 'm3',
    title: 'Influencer de IA do Zero',
    description: 'O coracao da jornada. 16 aulas praticas cobrindo cada detalhe da geracao visual.',
    deliverable: 'Influencer completo — rosto, corpo, expressoes, roupas, animacoes e voz.',
    icon: <Cpu size={28} />,
    lessons: [
      { title: "Introducao", desc: "Visao geral do modulo e o que voce vai construir.", type: "teorica" },
      { title: "Siga a Ordem", desc: "Por que a sequencia importa — pular passos gera retrabalho.", type: "teorica" },
      { title: "Agente exclusivo Max", desc: "Seu assistente de IA dedicado para todo o processo.", type: "pratica", freeTool: true },
      { title: "Ferramentas pagas", desc: "Opcoes premium para quem quer investir — nao obrigatorias.", type: "teorica" },
      { title: "Ferramentas gratuitas", desc: "Todas as ferramentas free configuradas e prontas para usar.", type: "pratica", freeTool: true },
      { title: "Criando Rosto", desc: "Mesmo prompt, mesmo resultado, toda vez.", type: "pratica", freeTool: true },
      { title: "Criando Corpo", desc: "Corpo completo mantendo proporcoes e identidade coerente.", type: "pratica", freeTool: true },
      { title: "Observacao corpo", desc: "Detalhes que separam corpo realista de artificial.", type: "teorica" },
      { title: "Expressoes & Moods", desc: "Variacoes de expressao — alegria, seriedade, surpresa, autoridade.", type: "pratica", freeTool: true },
      { title: "Angulos & Poses", desc: "Diferentes angulos e poses mantendo identidade. Essencial.", type: "pratica", freeTool: true },
      { title: "Textura & Resolucao", desc: "Aumentar qualidade e realismo. O detalhe que engana o olho.", type: "pratica", freeTool: true },
      { title: "Produtos na mao", desc: "Colocar produtos reais nas maos — publi, review, conteudo.", type: "pratica", freeTool: true },
      { title: "Criando Roupas", desc: "Looks diferentes sem perder consistencia.", type: "pratica", freeTool: true },
      { title: "Google VEO 3.1", desc: "Videos com qualidade cinematografica — gratuito.", type: "pratica", freeTool: true },
      { title: "Animando Cenas", desc: "Imagens estaticas viram cenas animadas com vida.", type: "pratica", freeTool: true },
      { title: "Voz consistente", desc: "Tom, ritmo e emocao sob controle em todo conteudo.", type: "pratica", freeTool: true }
    ]
  },
  {
    type: 'module', id: 'm4',
    title: 'Fotografias de IA',
    description: 'Fotos profissionais sem gastar com fotografo ou estudio.',
    deliverable: 'Foto de perfil e fotos de produto nivel estudio.',
    icon: <Gift size={28} />,
    lessons: [
      { title: "Foto de perfil", desc: "Iluminacao, enquadramento e acabamento de estudio via IA.", type: "pratica", freeTool: true },
      { title: "Foto de produto", desc: "Fundo limpo, iluminacao perfeita — pronto para vender.", type: "pratica", freeTool: true }
    ]
  },
  {
    type: 'phase', id: 'f3', number: '03',
    title: 'Estrategia & Conteudo',
    subtitle: 'Clone pronto. Agora vamos dominar algoritmo, persona e roteiros virais.'
  },
  {
    type: 'module', id: 'm5',
    title: 'A Economia da Atencao',
    description: 'Entenda as regras do jogo. Como o algoritmo decide quem aparece e como engenheirar um viral.',
    deliverable: 'Metodo para analisar qualquer viral e replicar a logica por tras dele.',
    icon: <TrendingUp size={28} />,
    lessons: [
      { title: "A economia da atencao", desc: "Como a atencao virou a moeda mais valiosa da internet.", type: "teorica" },
      { title: "Como o algoritmo classifica voce", desc: "O que o algoritmo realmente avalia e como ser empurrado, nao enterrado.", type: "teorica" },
      { title: "O ciclo de distribuicao", desc: "A jornada de um conteudo desde o post ate viralizar.", type: "teorica" },
      { title: "Metricas que importam (e as que sao lixo)", desc: "Quais numeros olhar, quais ignorar. Decisoes reais, nao vaidade.", type: "pratica" },
      { title: "Engenharia reversa de virais", desc: "Desmontar qualquer viral peca por peca e extrair o modelo replicavel.", type: "pratica", freeTool: true }
    ]
  },
  {
    type: 'module', id: 'm6',
    title: 'Arquitetura de Persona',
    description: 'O DNA do seu influencer. A diferenca entre um avatar generico e um que vende.',
    deliverable: 'Briefing completo da persona — posicionamento, voz, linguagem e universo de conteudo.',
    icon: <Layers size={28} />,
    lessons: [
      { title: "Posicionamento magnetico", desc: "Escolher e afinar o posicionamento para atrair o publico certo.", type: "pratica" },
      { title: "Mapa de voz e linguagem", desc: "Girias, tom, ritmo. O mapa que garante consistencia em todo conteudo.", type: "pratica" },
      { title: "O briefing-mestre", desc: "O documento central da sua persona. Referencia para todas as etapas.", type: "pratica", freeTool: true },
      { title: "Universo de conteudo", desc: "Pilares e territorios para nunca ficar sem ideia.", type: "teorica" }
    ]
  },
  {
    type: 'module', id: 'm7',
    title: 'Roteiros Virais',
    description: 'Scripts que prendem e convertem desde os primeiros 3 segundos.',
    deliverable: 'Processo replicavel de roteiros e banco de hooks magneticos.',
    icon: <BookOpen size={28} />,
    lessons: [
      { title: "Meu processo de criacao/Clonagem", desc: "Fluxo completo de roteiro — da pesquisa ao script final. Com metodo.", type: "pratica" },
      { title: "Banco de hooks magneticos", desc: "Biblioteca de aberturas testadas. Copie, adapte e use.", type: "pratica", freeTool: true }
    ]
  },
  {
    type: 'phase', id: 'f4', number: '04',
    title: 'Producao & Monetizacao',
    subtitle: 'Formatos virais, edicao e como transformar tudo isso em dinheiro.'
  },
  {
    type: 'module', id: 'm8',
    title: '10 Modelos Virais',
    description: 'Tutorial mao na massa de como fazer cada formato. Formatos prontos e validados para replicar.',
    deliverable: '10 modelos de video prontos para produzir, adaptaveis ao seu nicho.',
    icon: <Video size={28} />,
    lessons: [
      { title: "Tela Dividida (Split Screen)", desc: "Formato que gera debate e engajamento — algoritmo adora.", type: "pratica" },
      { title: "Fundo Verde (Chroma Key)", desc: "Seu influencer em qualquer cenario.", type: "pratica" },
      { title: "Talking Head Dinamico", desc: "O classico com edicao que mantem ritmo.", type: "pratica" },
      { title: "Carrossel em Video", desc: "Carrosseis estaticos viram videos dinamicos.", type: "pratica" },
      { title: "Storytelling Cinematografico", desc: "Historia com estetica de cinema — maximo compartilhamento.", type: "pratica" },
      { title: "Polemica Controlada", desc: "Opiniao forte sem destruir reputacao.", type: "pratica" },
      { title: "Tutorial Rapido (Speed Value)", desc: "Valor maximo no menor tempo — converte seguidor em fa.", type: "pratica" },
      { title: "Reacao e Comentario", desc: "Reagir a tendencias — simples e alto potencial viral.", type: "pratica" },
      { title: "Antes e Depois (Transformacao)", desc: "Transformacao visual que prende o olho.", type: "pratica" },
      { title: "Bastidores e Processo", desc: "Mostrar como e feito — humaniza e gera identificacao.", type: "pratica" }
    ]
  },
  {
    type: 'module', id: 'm9',
    title: 'Edicao Elementar',
    description: 'O toque de mestre que faz seu conteudo parecer de agencia.',
    deliverable: 'Em breve.',
    icon: <Sparkles size={28} />,
    lessons: [
      { title: "Cortes de Retencao", desc: "Em breve.", type: "pratica", locked: true },
      { title: "Transicoes Dinamicas", desc: "Em breve.", type: "pratica", locked: true },
      { title: "Sound Design Basico", desc: "Em breve.", type: "pratica", locked: true }
    ]
  },
  {
    type: 'module', id: 'm10',
    title: 'BONUS: Funcionarios de IA',
    description: 'Agentes especializados que executam tarefas chatas por voce. Sua equipe automatizada.',
    deliverable: '6 agentes de IA configurados e funcionando no seu fluxo.',
    icon: <Zap size={28} />,
    isBonus: true,
    lessons: [
      { title: "Funcionario 01", desc: "Primeiro agente de IA do seu time automatizado.", type: "pratica", freeTool: true, exclusive: true },
      { title: "Funcionario 02", desc: "Segundo agente — mais uma tarefa no piloto automatico.", type: "pratica", freeTool: true, exclusive: true },
      { title: "Funcionario 03", desc: "Terceiro agente especializado para o seu fluxo.", type: "pratica", freeTool: true, exclusive: true },
      { title: "Funcionario 04", desc: "Quarto agente — acelere ainda mais sua producao.", type: "pratica", freeTool: true, exclusive: true },
      { title: "Funcionario 05", desc: "Quinto agente de IA trabalhando por voce.", type: "pratica", freeTool: true, exclusive: true },
      { title: "Funcionario 06", desc: "Sexto agente — equipe completa e operando.", type: "pratica", freeTool: true, exclusive: true }
    ]
  },
  {
    type: 'module', id: 'm11',
    title: 'Recupere seu Investimento',
    description: 'Onde a brincadeira vira negocio. Como lucrar com clones e influencers.',
    deliverable: 'Modelos de receita comprovados e plano para comecar a faturar.',
    icon: <Target size={28} />,
    isTreasury: true,
    lessons: [
      { title: "Como ganhar dinheiro com clones e influencers", desc: "Quem ja ganha, como, e o caminho mais rapido pra voce comecar.", type: "pratica" }
    ]
  },
  {
    type: 'module', id: 'm12',
    title: 'EU FACO POR VOCE',
    description: 'Nao quer fazer sozinho? A gente faz pra voce.',
    deliverable: 'Servico completo de criacao de clones sob demanda.',
    icon: <Crown size={28} />,
    isTreasury: true,
    lessons: [
      { title: "Se quiser que eu faca seus clones, assista essa aula", desc: "Entenda como funciona o servico e como contratar.", type: "teorica" }
    ]
  }
];

// --- BADGE COMPONENT ---
function Badge({ type, locked, freeTool, exclusive }) {
  if (locked) {
    return (
      <span className="flex items-center justify-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-zinc-900/80 text-zinc-600 border border-zinc-800">
        <Lock size={12} /> Em breve
      </span>
    );
  }
  return (
    <div className="flex flex-wrap gap-2 justify-end w-full md:w-auto">
      {exclusive && (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-yellow-500/20 text-yellow-300 border border-yellow-400/60 shadow-[0_0_15px_rgba(234,179,8,0.3)] relative overflow-hidden">
          <Crown size={12} className="text-yellow-400 relative z-10" />
          <span className="relative z-10">Exclusivo</span>
        </span>
      )}
      {freeTool && (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-200 border border-emerald-400/60 shadow-[0_0_15px_rgba(16,185,129,0.3)] relative overflow-hidden">
          <Wrench size={12} className="text-emerald-300 relative z-10" />
          <span className="relative z-10">Custo Zero</span>
        </span>
      )}
      {type === 'pratica' ? (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-orange-500/10 text-orange-400 border border-orange-500/30">
          <PlayCircle size={12} /> Pratica
        </span>
      ) : (
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-zinc-800/80 text-zinc-400 border border-zinc-700">
          <BookOpen size={12} /> Teorica
        </span>
      )}
    </div>
  );
}

// --- ANIMATED MODULE CARD ---
function ModuleCard({ item, isOpen, isHovered, onToggle, onHover, onLeave, activeTrail }) {
  const [ref, inView] = useInView();
  const hasFreeTools = item.lessons.some(l => l.freeTool);
  const practicalCount = item.lessons.filter(l => l.type === 'pratica').length;
  const practicalPercent = Math.round((practicalCount / item.lessons.length) * 100);

  let cardStyle = "border-white/[0.06] hover:border-orange-500/30";
  let iconStyle = "bg-zinc-900 text-zinc-400";
  let accentColor = "orange";

  if (item.isBonus) {
    cardStyle = "border-emerald-500/20 hover:border-emerald-500/40";
    iconStyle = "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30";
    accentColor = "emerald";
  } else if (item.isTreasury) {
    cardStyle = "border-yellow-500/20 hover:border-yellow-500/40";
    iconStyle = "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30";
    accentColor = "yellow";
  }

  if (isOpen && !item.isBonus && !item.isTreasury) {
    cardStyle = "border-orange-500/30 shadow-[0_0_40px_rgba(249,115,22,0.08)]";
    iconStyle = "bg-orange-500/15 text-orange-400 border border-orange-500/30";
  }

  const glowMap = { orange: 'rgba(249,115,22,0.06)', emerald: 'rgba(16,185,129,0.06)', yellow: 'rgba(234,179,8,0.06)' };

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Glow */}
      {isHovered && (
        <div className="absolute -inset-3 rounded-[2.5rem] blur-2xl transition-opacity duration-500 pointer-events-none"
          style={{ background: glowMap[accentColor], opacity: 1 }} />
      )}

      <div
        className={`relative rounded-[1.5rem] bg-[#0c0c10]/80 backdrop-blur-xl border overflow-hidden cursor-pointer transition-all duration-500 ${cardStyle} ${isHovered ? 'md:-translate-y-1' : ''}`}
        onClick={onToggle}
      >
        {/* Progress bar top */}
        <div className="h-[2px] w-full bg-zinc-900">
          <div
            className="h-full transition-all duration-1000 rounded-full"
            style={{
              width: inView ? `${practicalPercent}%` : '0%',
              background: accentColor === 'emerald' ? 'linear-gradient(90deg, #059669, #10b981)' : accentColor === 'yellow' ? 'linear-gradient(90deg, #d97706, #fbbf24)' : 'linear-gradient(90deg, #ea580c, #f97316)'
            }}
          />
        </div>

        {/* Header */}
        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-5">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${iconStyle}`}>
            {item.icon}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-tight">
                {item.title}
              </h3>
              <div className="text-zinc-600 transition-transform duration-300 flex-shrink-0 mt-1">
                {isOpen ? <ChevronUp size={20} className={accentColor === 'emerald' ? "text-emerald-500" : accentColor === 'yellow' ? "text-yellow-500" : "text-orange-500"}/> : <ChevronDown size={20} />}
              </div>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mt-1 pr-8">
              {item.description}
            </p>

            {/* Meta tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-xs font-semibold text-zinc-400">
                {item.lessons.length} {item.lessons.length === 1 ? 'Aula' : 'Aulas'}
              </span>
              <span className="px-3 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20 text-xs font-bold text-orange-400">
                {practicalPercent}% pratica
              </span>
              {hasFreeTools && !item.isBonus && (
                <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-400/30 text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Sparkles size={11}/> Ferramentas Free
                </span>
              )}
              {item.isBonus && (
                <span className="px-3 py-1 rounded-lg bg-emerald-500 text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Gift size={11}/> Bonus
                </span>
              )}
              {item.isTreasury && (
                <span className="px-3 py-1 rounded-lg bg-yellow-500/20 border border-yellow-500/40 text-xs font-bold text-yellow-400 flex items-center gap-1.5">
                  <Crown size={11}/> Desbloqueio Final
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Expandable area */}
        <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>

          {/* Deliverable */}
          {item.deliverable && item.deliverable !== 'Em breve.' && (
            <div className="mx-6 md:mx-8 mb-4 px-5 py-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3">
              <Target size={16} className="text-orange-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-zinc-400">
                <span className="text-zinc-200 font-semibold">Voce sai com:</span> {item.deliverable}
              </p>
            </div>
          )}

          {/* Lessons */}
          <div className="px-4 pb-4 md:px-6 md:pb-6">
            <div className="bg-black/30 rounded-2xl p-2 space-y-1 border border-white/[0.04]">
              {item.lessons.map((lesson, idx) => {
                let rowBg = 'hover:bg-white/[0.03]';
                let numBg = 'bg-zinc-800/80 text-zinc-500';

                if (lesson.exclusive) {
                  rowBg = 'bg-yellow-500/[0.06] border border-yellow-500/20 hover:bg-yellow-500/10';
                  numBg = 'bg-yellow-500/20 text-yellow-300';
                } else if (lesson.freeTool) {
                  rowBg = 'bg-emerald-500/[0.05] border border-emerald-500/15 hover:bg-emerald-500/10';
                  numBg = 'bg-emerald-500/20 text-emerald-300';
                }

                return (
                  <div key={idx} className={`flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-3 p-3 md:p-4 rounded-xl transition-colors duration-200 border border-transparent ${rowBg} ${lesson.locked ? 'opacity-40 grayscale' : ''}`}>
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 mt-0.5 ${numBg}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium text-zinc-200 block leading-snug">
                          {lesson.title}
                        </span>
                        {lesson.desc && (
                          <span className="text-xs text-zinc-500 block mt-0.5 leading-relaxed">
                            {lesson.desc}
                          </span>
                        )}
                      </div>
                    </div>
                    <Badge type={lesson.type} locked={lesson.locked} freeTool={lesson.freeTool} exclusive={lesson.exclusive} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- MAIN APP ---
export default function App() {
  const [openModules, setOpenModules] = useState(['m3']);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [activeTrail, setActiveTrail] = useState('full');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleModule = (id) => {
    setOpenModules(prev => prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]);
  };

  const handleTrailSwitch = (trail) => {
    setActiveTrail(trail);
    if (trail === 'impatient') {
      setOpenModules(['m3', 'm4', 'm10']);
      setTimeout(() => window.scrollTo({ top: window.innerHeight * 0.85, behavior: 'smooth' }), 100);
    } else {
      setOpenModules(['m3']);
    }
  };

  const m3 = timelineData.find(i => i.id === 'm3');
  const m4 = timelineData.find(i => i.id === 'm4');
  const m10 = timelineData.find(i => i.id === 'm10');

  const impatientTimeline = [
    {
      type: 'phase', id: 'imp_f1', number: '',
      title: 'Trilha do Impaciente',
      subtitle: 'Sem teoria. Crie o influencer, tire fotos e ligue sua equipe de IA.'
    },
    m3, m4, m10
  ];

  const currentTimeline = activeTrail === 'full' ? timelineData : impatientTimeline;

  const totalLessons = timelineData.filter(i => i.type === 'module').reduce((acc, m) => acc + m.lessons.length, 0);
  const practicalLessons = timelineData.filter(i => i.type === 'module').reduce((acc, m) => acc + m.lessons.filter(l => l.type === 'pratica').length, 0);
  const freeToolLessons = timelineData.filter(i => i.type === 'module').reduce((acc, m) => acc + m.lessons.filter(l => l.freeTool).length, 0);

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-200 selection:bg-orange-500/30 selection:text-white relative overflow-x-hidden" style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>

      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-zinc-900">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Ambient */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[30vh] bg-orange-600/[0.06] blur-[150px] pointer-events-none rounded-full" />
      <div className="fixed bottom-0 right-0 w-[40vw] h-[40vh] bg-emerald-600/[0.04] blur-[180px] pointer-events-none rounded-full" />

      {/* HERO */}
      <header className="relative pt-20 pb-16 px-6 z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 text-emerald-400 text-[11px] font-bold uppercase tracking-[0.15em] mb-8">
          <Map size={14} /> Mapa de Acesso Liberado
        </div>

        <h1 className="text-5xl md:text-8xl font-black text-white tracking-[-0.04em] mb-5 leading-[0.9]">
          A Trilha do<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500">
            Clone
          </span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-500 max-w-xl font-normal tracking-tight mb-14 leading-relaxed">
          O caminho exato para criar seu influencer de IA. Sem enrolacao. Com ferramentas gratuitas desde a aula 01.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl w-full mb-10">
          {[
            { v: '12', l: 'Modulos', color: 'text-white' },
            { v: String(totalLessons), l: 'Aulas', color: 'text-white' },
            { v: String(Math.round((practicalLessons / totalLessons) * 100)), s: '%', l: 'Pratica Pura', color: 'text-orange-400', border: 'border-orange-500/15' },
            { v: String(freeToolLessons), s: '+', l: 'Ferramentas Free', color: 'text-emerald-400', border: 'border-emerald-500/15', glow: true }
          ].map((stat, i) => (
            <div key={i} className={`flex flex-col items-center justify-center p-5 rounded-2xl bg-[#0c0c10]/80 backdrop-blur border ${stat.border || 'border-white/[0.06]'} transition-all hover:scale-[1.02] ${stat.glow ? 'shadow-[0_0_30px_rgba(16,185,129,0.08)]' : ''}`}>
              <span className={`text-3xl md:text-4xl font-black ${stat.color}`}>
                <AnimatedNumber value={stat.v} suffix={stat.s || ''} />
              </span>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">{stat.l}</span>
            </div>
          ))}
        </div>

        {/* Comparison callout */}
        <div className="max-w-2xl w-full rounded-2xl bg-[#0c0c10]/60 backdrop-blur border border-white/[0.06] p-6 mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
              <Eye size={16} className="text-red-400" />
            </div>
            <span className="text-sm font-bold text-zinc-300 uppercase tracking-wider">Por que isso nao e um curso do YouTube</span>
          </div>
          <div className="grid md:grid-cols-2 gap-4 text-left">
            <div className="space-y-2">
              <p className="text-xs font-bold text-red-400/80 uppercase tracking-wider">YouTube</p>
              {['Tutoriais soltos sem ordem', 'Ferramentas que mudam todo mes', 'Ensina a ferramenta, nao o processo', 'Voce sai sabendo usar, nao criar'].map((t, i) => (
                <p key={i} className="text-sm text-zinc-600 flex items-start gap-2">
                  <span className="text-red-500/50 mt-0.5">&#10005;</span> {t}
                </p>
              ))}
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-emerald-400/80 uppercase tracking-wider">Esta Trilha</p>
              {['Sistema completo com ordem e metodo', 'Ferramentas gratuitas e estaveis', 'Ensina estrategia + execucao + monetizacao', 'Voce sai com um influencer pronto'].map((t, i) => (
                <p key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">&#10003;</span> {t}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Trail Switcher */}
        <div className="inline-flex items-center p-1.5 bg-[#0a0a0c] border border-white/[0.08] rounded-full relative">
          <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-full transition-all duration-500 ease-out ${activeTrail === 'full' ? 'left-1.5 bg-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.3)]' : 'left-[calc(50%+4px)] bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]'}`} />
          <button
            onClick={() => handleTrailSwitch('full')}
            className={`relative px-6 md:px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-colors duration-500 z-10 ${activeTrail === 'full' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Mapa Completo
          </button>
          <button
            onClick={() => handleTrailSwitch('impatient')}
            className={`relative px-6 md:px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-colors duration-500 flex items-center gap-2 z-10 ${activeTrail === 'impatient' ? 'text-black' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <FastForward size={16} /> Impaciente
          </button>
        </div>
      </header>

      {/* TIMELINE */}
      <main className="relative max-w-3xl mx-auto px-4 pb-20 z-10">

        {/* Left timeline line */}
        <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-zinc-900" />

        <div className="flex flex-col relative w-full">
          {currentTimeline.map((item, index) => {

            if (item.type === 'phase') {
              return (
                <PhaseMarker key={item.id} item={item} activeTrail={activeTrail} />
              );
            }

            const isOpen = openModules.includes(item.id);
            const isHovered = hoveredNode === item.id;

            return (
              <div
                key={item.id}
                className="relative z-10 flex items-start w-full mb-8 md:mb-10"
              >
                {/* Node dot */}
                <div className="absolute left-4 md:left-8 transform -translate-x-1/2 mt-8 z-20">
                  <div className={`w-4 h-4 rounded-full border-[3px] border-[#030303] transition-all duration-500 ${
                    isOpen || isHovered
                      ? (item.isBonus ? 'bg-emerald-400 scale-125 shadow-[0_0_12px_rgba(16,185,129,0.5)]' : item.isTreasury ? 'bg-yellow-400 scale-125' : 'bg-orange-500 scale-125 shadow-[0_0_12px_rgba(249,115,22,0.5)]')
                      : 'bg-zinc-800'
                  }`} />
                </div>

                <div className="w-full pl-10 md:pl-16">
                  <ModuleCard
                    item={item}
                    isOpen={isOpen}
                    isHovered={isHovered}
                    onToggle={() => toggleModule(item.id)}
                    onHover={() => setHoveredNode(item.id)}
                    onLeave={() => setHoveredNode(null)}
                    activeTrail={activeTrail}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Final CTA */}
        <div className="relative mt-24 flex justify-center z-20 pl-10 md:pl-16">
          <div className="absolute bottom-full left-4 md:left-8 -translate-x-1/2 w-px h-20 bg-gradient-to-t from-zinc-800 to-transparent" />
          <div className="text-center cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="relative inline-flex">
              <div className="absolute -inset-3 bg-orange-600/15 rounded-full blur-xl group-hover:bg-orange-500/25 transition-all duration-500" />
              <div className="w-20 h-20 rounded-full bg-[#0c0c10] border border-orange-500/30 shadow-[0_0_30px_rgba(249,115,22,0.15)] flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-500">
                <Rocket size={32} className="text-orange-400 group-hover:-translate-y-1 transition-transform duration-500" />
              </div>
            </div>
            <p className="mt-5 text-lg font-bold text-white tracking-tight">Fim do Mapa.</p>
            <p className="text-zinc-500 text-sm">Hora de dar o play.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- PHASE MARKER ---
function PhaseMarker({ item, activeTrail }) {
  const [ref, inView] = useInView();
  const isImpatient = activeTrail === 'impatient';

  return (
    <div ref={ref} className={`relative z-20 w-full my-12 md:my-20 pl-10 md:pl-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      {/* Dot on the timeline */}
      <div className={`absolute left-4 md:left-8 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full ${isImpatient ? 'bg-emerald-500' : 'bg-orange-500'}`} />
      <div className="flex items-center gap-4">
        {item.number && (
          <span className={`font-black text-5xl md:text-6xl opacity-[0.15] tracking-tighter ${isImpatient ? 'text-emerald-500' : 'text-orange-500'}`}>
            {item.number}
          </span>
        )}
        {isImpatient && !item.number && (
          <FastForward size={36} className="text-emerald-500 opacity-30" />
        )}
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">{item.title}</h2>
          <p className="text-zinc-500 mt-1 text-sm font-medium">{item.subtitle}</p>
        </div>
      </div>
    </div>
  );
}
