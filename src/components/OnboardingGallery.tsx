import React, {useState} from 'react';
import {ArrowLeft, ArrowRight, ExternalLink} from 'lucide-react';
import {useI18n} from '../i18n/context';

const copy = {
  'pt-BR': {
    title: 'Comece em cinco passos', subtitle: 'Conheça o novo tutorial visual da v0.3.5 antes de começar a usar a extensão.',
    steps: ['Fixar extensão', 'Ativar site', 'Criar nota', 'Organizar tarefas', 'Painel geral'],
    descriptions: ['Fixe o WebMemory no menu de extensões do Chrome para acessar suas notas rapidamente.', 'Abra um site, clique em Ativar neste site e confirme a autorização.', 'Escolha Página, Site ou Global e crie sua primeira nota.', 'Escreva, adicione tarefas e defina lembretes.', 'Consulte e organize suas notas no painel geral.'],
    back: 'Voltar', next: 'Continuar', restart: 'Recomeçar', enlarge: 'Ampliar captura', caption: 'Capturas do tutorial da v0.3.5, em português. As telas são ilustrativas, não controles da extensão.',
  },
  en: {
    title: 'Get started in five steps', subtitle: 'Explore the new visual onboarding in v0.3.5 before using the extension.',
    steps: ['Pin extension', 'Enable a site', 'Create a note', 'Organize tasks', 'Dashboard'],
    descriptions: ['Pin WebMemory from the Chrome extensions menu for quick access.', 'Open a website, click Ativar neste site and grant access.', 'Choose Page, Site or Global and create your first note.', 'Write notes, add tasks and set reminders.', 'Find and organize your notes in the dashboard.'],
    back: 'Back', next: 'Continue', restart: 'Start over', enlarge: 'Enlarge screenshot', caption: 'Screenshots from the v0.3.5 tutorial in Brazilian Portuguese. These are previews, not extension controls.',
  },
  es: {
    title: 'Empieza en cinco pasos', subtitle: 'Descubre el nuevo tutorial visual de la v0.3.5 antes de utilizar la extensión.',
    steps: ['Fijar extensión', 'Activar sitio', 'Crear nota', 'Organizar tareas', 'Panel general'],
    descriptions: ['Fija WebMemory desde el menú de extensiones de Chrome para acceder rápidamente.', 'Abre un sitio, pulsa Ativar neste site y concede el acceso.', 'Elige Página, Sitio o Global y crea tu primera nota.', 'Escribe notas, añade tareas y configura recordatorios.', 'Consulta y organiza tus notas desde el panel general.'],
    back: 'Atrás', next: 'Continuar', restart: 'Reiniciar', enlarge: 'Ampliar captura', caption: 'Capturas del tutorial v0.3.5 en portugués de Brasil. Son vistas ilustrativas, no controles de la extensión.',
  },
};

export function OnboardingGallery() {
  const {locale} = useI18n();
  const c = copy[locale];
  const [step, setStep] = useState(0);
  const src = `${import.meta.env.BASE_URL}demo/onboarding/passo-${step + 1}.webp`;
  return (
    <section aria-labelledby="onboarding-title" className="mt-9 surface-panel overflow-hidden rounded-xl">
      <div className="p-5 sm:p-7">
        <p className="font-mono text-[12px] text-[var(--accent)]">v0.3.5 · First Experience</p>
        <h2 id="onboarding-title" className="mt-2 text-[24px] font-bold text-[var(--text-primary)]">{c.title}</h2>
        <p className="mt-2 text-[14px] text-[var(--text-secondary)]">{c.subtitle}</p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {c.steps.map((label,i) => <button key={i} type="button" aria-pressed={step===i} onClick={()=>setStep(i)} className={`rounded-lg border p-2.5 text-left text-[13px] font-medium ${step===i?'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]':'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]'}`}><span className="mr-2 font-mono">{i+1}.</span>{label}</button>)}
        </div>
        <div aria-live="polite" className="mt-5">
          <h3 className="font-semibold text-[var(--text-primary)]">{step+1}. {c.steps[step]}</h3>
          <p className="mt-1 text-[14px] text-[var(--text-secondary)]">{c.descriptions[step]}</p>
          <a href={src} target="_blank" rel="noopener noreferrer" aria-label={c.enlarge} className="mt-4 block overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)]">
            <img src={src} alt={`${c.steps[step]} — WebMemory v0.3.5`} width="1440" height="900" loading="lazy" className="block h-auto w-full object-contain" />
          </a>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--text-secondary)]"><span>{c.caption}</span><a href={src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--accent)]">{c.enlarge}<ExternalLink className="h-3 w-3" aria-hidden="true"/></a></div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <button type="button" disabled={step===0} onClick={()=>setStep(s=>s-1)} className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-3 py-2 text-[13px] text-[var(--text-primary)] disabled:opacity-40"><ArrowLeft className="h-4 w-4"/>{c.back}</button>
          <span className="font-mono text-[13px] text-[var(--text-secondary)]">{step+1} / 5</span>
          <button type="button" onClick={()=>setStep(s=>s===4?0:s+1)} className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-3 py-2 text-[13px] font-medium text-white">{step===4?c.restart:c.next}<ArrowRight className="h-4 w-4"/></button>
        </div>
      </div>
    </section>
  );
}
