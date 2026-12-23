/* eslint-disable no-unused-vars */
"use client";
import React, { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, DownloadIcon, FileTextIcon, HomeIcon, IdCardIcon, LayersIcon, MixerHorizontalIcon, PlusIcon, ResetIcon, TrashIcon } from "@radix-ui/react-icons";
import { contactLine, draftSchema, emptyResume, personalSchema, sampleResume, type ResumeData } from "@/context/resume";
import type { IDadosPessoais } from "@/components/DadosPessoais/IDadosPessoais";

const steps = [
  { name:"Dados pessoais", description:"Identidade profissional", icon:IdCardIcon },
  { name:"Experiência", description:"Histórico de trabalho", icon:LayersIcon },
  { name:"Formação", description:"Educação e cursos", icon:HomeIcon },
  { name:"Complementos", description:"Habilidades e idiomas", icon:MixerHorizontalIcon },
];
const storageKey = "curriculo-studio-v1";
type FieldProps = {label:string; value?:string; onChange:(value:string)=>void; placeholder?:string; multiline?:boolean; error?:string; required?:boolean; type?:string };

function Field({ label,value="",onChange,placeholder,multiline,error,required,type="text" }:FieldProps) {
  const id=React.useId();

  return <div className="field"><label htmlFor={id}>{label}{required&&<span className="required"> *</span>}</label>{multiline?<textarea id={id} rows={4} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} aria-invalid={!!error} aria-describedby={error?`${id}-error`:undefined}/>:<input id={id} type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} aria-invalid={!!error} aria-describedby={error?`${id}-error`:undefined}/>} {error&&<p id={`${id}-error`} className="error">{error}</p>}</div>;
}

function ResumePreview({ data,accent }:{data:ResumeData;accent:string}) {
  const { DadosPessoais:p,Experiencia:jobs,FormacaoAcademica:education,OutrasInformacoes:other }=data;

  return <div className="resume-paper" style={{ "--resume-accent":accent } as React.CSSProperties}>
    <div className="paper-top"><div className="paper-tag">CURRÍCULO PROFISSIONAL</div><h2>{p.NomeCompleto||"Seu nome completo"}</h2><div className="paper-role">{p.Subtitulo||"Sua área de atuação"}</div>{contactLine(p)&&<div className="paper-contact">{contactLine(p)}</div>}{(p.Idade||p.Nacionalidade)&&<div className="paper-contact">{[p.Idade&&`${p.Idade} anos`,p.Nacionalidade].filter(Boolean).join(" · ")}</div>}</div>
    {p.Sobre&&<section><h3>Perfil profissional</h3><p>{p.Sobre}</p></section>}
    {jobs.some(j => j.Cargo||j.Empresa)&&<section><h3>Experiência profissional</h3>{jobs.filter(j => j.Cargo||j.Empresa).map((j,i) => <article key={i} className="paper-entry"><div className="paper-entry-top"><strong>{j.Cargo}</strong><span>{[j.Inicio,j.Fim].filter(Boolean).join(" – ")}</span></div><div className="paper-org">{j.Empresa}</div><p>{j.Descricao}</p></article>)}</section>}
    {education.some(j => j.Curso||j.Instituicao)&&<section><h3>Formação acadêmica</h3>{education.filter(j => j.Curso||j.Instituicao).map((j,i) => <article key={i} className="paper-entry"><div className="paper-entry-top"><strong>{j.Curso}</strong><span>{j.AnoDeConclusao}</span></div><div className="paper-org">{j.Instituicao}</div></article>)}</section>}
    {other&&<section><h3>Habilidades e informações adicionais</h3><p >{other}</p></section>}
    {!p.Sobre&&!jobs.length&&!education.length&&!other&&<div className="paper-placeholder">Comece preenchendo seus dados para ver seu currículo tomar forma aqui.</div>}
  </div>;
}
export default function Home() {
  const [data,setData]=useState<ResumeData>(sampleResume);
  const [isExample,setIsExample]=useState(true);
  const [step,setStep]=useState(0);
  const [accent,setAccent]=useState("#276b60");
  const [ready,setReady]=useState(false);
  const [year,setYear]=useState<number|null>(null);
  useEffect(() => {setYear(new Date().getFullYear());},[]);
  const [attempt,setAttempt]=useState(false);
  const [exporting,setExporting]=useState(false);
  const [exportError,setExportError]=useState("");
  const [stored,setStored]=useState(true);
  const editor=useRef<HTMLDivElement>(null);
  const preview=useRef<HTMLElement>(null);
  useEffect(() => {try{const raw=localStorage.getItem(storageKey); if(raw){const parsed=JSON.parse(raw);const draft=draftSchema.safeParse(parsed.data);if(draft.success){setData(draft.data);setIsExample(Boolean(parsed.example));if(["#276b60","#294d79","#75529c","#313b46"].includes(parsed.accent)){setAccent(parsed.accent);}}}}catch{/* Invalid or unavailable stored draft is ignored. */}setReady(true);},[]);
  useEffect(() => {if(ready){try{localStorage.setItem(storageKey,JSON.stringify({ data,example:isExample,accent }));setStored(true);}catch{setStored(false);}}},[data,isExample,accent,ready]);
  const personal=data.DadosPessoais;
  const validation=personalSchema.safeParse(personal);
  const errors=validation.success?{}:validation.error.flatten().fieldErrors;
  const complete=[validation.success,data.Experiencia.some(e => e.Cargo.trim()&&e.Empresa.trim()),data.FormacaoAcademica.some(e => e.Curso.trim()&&e.Instituicao.trim()&&e.AnoDeConclusao.trim()),!!data.OutrasInformacoes.trim()];
  const percent=Math.round(complete.filter(Boolean).length/steps.length*100);
  const chooseStep=(n:number) => {setStep(n);if(window.innerWidth<900)editor.current?.scrollIntoView({ behavior:"smooth",block:"start" });};
  const updatePersonal=(key:keyof IDadosPessoais,value:string) => {setIsExample(false);setData(d => ({ ...d,DadosPessoais:{ ...d.DadosPessoais,[key]:value } }));};
  const updateData=(fn:(d:ResumeData)=>ResumeData) => {setData(fn);};
  const reset=(example:boolean) => {if(JSON.stringify(data)!==JSON.stringify(emptyResume)&&JSON.stringify(data)!==JSON.stringify(sampleResume)&&!window.confirm("Substituir o currículo atual? As alterações existentes serão perdidas."))return;setData(example?sampleResume:emptyResume);setIsExample(example);setAttempt(false);setStep(0);setExportError("");};
  const validate=() => {setAttempt(true);if(!validation.success){chooseStep(0);

    return false;}

  return true;};
  const exportPDF=async() => {if(!validate())return;setExporting(true);setExportError("");try{const [{ pdf },{ default:ResumeDocument }]=await Promise.all([import("@react-pdf/renderer"),import("@/components/ResumeDocument")]);const blob=await pdf(<ResumeDocument data={data} accent={accent}/>).toBlob();const href=URL.createObjectURL(blob);const a=document.createElement("a");a.href=href;a.download=`${personal.NomeCompleto.trim().replace(/\s+/g,"-").toLowerCase()}-curriculo.pdf`;document.body.appendChild(a);a.click();a.remove();window.setTimeout(() => URL.revokeObjectURL(href),10000);}catch(error){console.error("PDF export failed",error);setExportError("Não foi possível gerar o PDF. Você também pode usar a opção Imprimir.");}finally{setExporting(false);}};
  const expField=(i:number,key:keyof ResumeData["Experiencia"][number],v:string) => updateData(d => ({ ...d,Experiencia:d.Experiencia.map((j,idx) => idx===i?{ ...j,[key]:v }:j) }));
  const eduField=(i:number,key:keyof ResumeData["FormacaoAcademica"][number],v:string) => updateData(d => ({ ...d,FormacaoAcademica:d.FormacaoAcademica.map((j,idx) => idx===i?{ ...j,[key]:v }:j) }));

  return <div >
    <header className="topbar"><div className="brand"><div className="brand-icon"><FileTextIcon width={20} height={20}/></div><div><strong>Currículo<span>.</span></strong><small>ESTÚDIO DE CARREIRA</small></div></div><div className="top-status"><span className="status-dot"/>{stored?"Salvo neste navegador":"Sessão local"}</div><div className="top-actions"><button className="quiet-button" onClick={() => reset(false)}><ResetIcon/> <span>Novo currículo</span></button><button className="primary-button" onClick={exportPDF} disabled={exporting}><DownloadIcon width={18} height={18}/>{exporting?"Gerando…":"Baixar PDF"}</button></div></header>
    <main className="workspace">
      <div className="intro"><div><p className="eyebrow"><span/> SEU PRÓXIMO PASSO</p><h1>Uma nova carreira começa aqui.</h1><p>Construa um currículo profissional, do seu jeito e em poucos minutos.</p></div><div className="intro-progress"><div><strong>{percent}%</strong><span>do currículo preenchido</span></div><div className="progress-track"><div style={{ width:`${percent}%` }}/></div></div></div>
      <div className="workspace-grid">
        <aside className="sidebar"><div className="sidebar-title">EDITAR CURRÍCULO</div><nav aria-label="Seções do currículo">{steps.map(({ name,description,icon:Icon },i) => <button key={name} onClick={() => chooseStep(i)} className={`step ${step===i?"active":""}`} aria-current={step===i?"step":undefined}><span className="step-icon"><Icon width={17} height={17}/></span><span className="step-text"><strong>{name}</strong><small>{description}</small></span>{complete[i]?<CheckIcon className="step-check"/>:<span className="step-number">0{i+1}</span>}</button>)}</nav><div className="tip"><span>✦</span><h3>Menos é mais.</h3><p>Use informações relevantes e objetivas. O currículo é seu primeiro contato com o recrutador.</p></div><p className="privacy">Seus dados ficam apenas neste navegador. Nada é enviado a um servidor.</p></aside>
        <div className="editor" ref={editor}><div className="editor-header"><p>ETAPA 0{step+1} DE 04</p><h2>{steps[step].name}</h2><span>{["Comece com as informações principais que ajudarão o recrutador a conhecer você.","Apresente os cargos e responsabilidades mais relevantes para sua próxima oportunidade.","Organize sua trajetória acadêmica e os cursos mais importantes.","Inclua idiomas, habilidades, certificações ou outros conhecimentos relevantes."][step]}</span></div>
          {isExample&&<div className="example-banner"><span>✦</span><div><strong>Currículo de exemplo</strong><small>Dados fictícios para demonstrar o resultado.</small></div><button onClick={() => reset(false)}>Começar do zero <ArrowRightIcon/></button></div>}
          {step===0&&<div className="fields">
            <Field label="Nome completo" required value={personal.NomeCompleto} onChange={v => updatePersonal("NomeCompleto",v)} placeholder="Nome e sobrenome" error={attempt?errors.NomeCompleto?.[0]:undefined}/>
            <Field label="Cargo ou título profissional" value={personal.Subtitulo} onChange={v => updatePersonal("Subtitulo",v)} placeholder="Ex.: Desenvolvedor Full Stack"/>
            <div className="field-grid"><Field label="E-mail" required type="email" value={personal.Email} onChange={v => updatePersonal("Email",v)} placeholder="voce@exemplo.com" error={attempt?errors.Email?.[0]:undefined}/><Field label="Celular" type="tel" value={personal.Celular} onChange={v => updatePersonal("Celular",v)} placeholder="(00) 00000-0000"/></div>
            <Field label="Cidade / localização" value={personal.Endereco} onChange={v => updatePersonal("Endereco",v)} placeholder="Ex.: São Paulo, Brasil"/>
            <Field label="Resumo profissional" multiline required value={personal.Sobre} onChange={v => updatePersonal("Sobre",v)} placeholder="Conte brevemente sua experiência, conhecimentos e objetivos." error={attempt?errors.Sobre?.[0]:undefined}/>
            <details className="optional"><summary>Informações opcionais <span>+</span></summary><div className="field-grid"><Field label="Nacionalidade" value={personal.Nacionalidade} onChange={v => updatePersonal("Nacionalidade",v)} /><Field label="Idade" value={personal.Idade} onChange={v => updatePersonal("Idade",v)} /><Field label="Telefone residencial" type="tel" value={personal.TelefoneResidencial} onChange={v => updatePersonal("TelefoneResidencial",v)}/></div></details>
          </div>}
          {step===1&&<div className="fields">
            {data.Experiencia.length===0&&<div className="empty-state"><LayersIcon width={24} height={24}/><strong>Nenhuma experiência adicionada</strong><p>Adicione seu primeiro cargo ou avance se ainda não teve experiência.</p></div>}
            {data.Experiencia.map((job,i) => <div key={i} className="entry-card"><div className="entry-header"><strong>Experiência {i+1}</strong><button aria-label={`Remover experiência ${i+1}`} className="icon-button" onClick={() => updateData(d => ({ ...d,Experiencia:d.Experiencia.filter((_,idx) => idx!==i) }))}><TrashIcon/></button></div>{(["Cargo","Empresa"] as const).map(key => <Field key={key} label={key} value={job[key]} required onChange={v => expField(i,key,v)}/>)}<div className="field-grid">{(["Inicio","Fim"] as const).map(key => <Field key={key} label={key==="Inicio"?"Início":"Fim"} value={job[key]} placeholder={key==="Inicio"?"2023":"Atual"} onChange={v => expField(i,key,v)}/>)}</div><Field label="Principais atividades" multiline value={job.Descricao} onChange={v => expField(i,"Descricao",v)}/></div>)}
            <button className="add-button" onClick={() => updateData(d => ({ ...d,Experiencia:[...d.Experiencia,{ Cargo:"",Empresa:"",Inicio:"",Fim:"",Descricao:"" }] }))}><PlusIcon/> Adicionar experiência</button>
          </div>}
          {step===2&&<div className="fields">
            {data.FormacaoAcademica.length===0&&<div className="empty-state"><HomeIcon width={24} height={24}/><strong>Nenhuma formação adicionada</strong><p>Adicione uma graduação, curso técnico ou outros cursos relevantes.</p></div>}
            {data.FormacaoAcademica.map((course,i) => <div key={i} className="entry-card"><div className="entry-header"><strong>Formação {i+1}</strong><button aria-label={`Remover formação ${i+1}`} className="icon-button" onClick={() => updateData(d => ({ ...d,FormacaoAcademica:d.FormacaoAcademica.filter((_,idx) => idx!==i) }))}><TrashIcon/></button></div>{(["Curso","Instituicao","AnoDeConclusao"] as const).map(key => <Field key={key} label={{ Curso:"Curso",Instituicao:"Instituição",AnoDeConclusao:"Ano de conclusão" }[key]} required value={course[key]} onChange={v => eduField(i,key,v)}/>)}</div>)}
            <button className="add-button" onClick={() => updateData(d => ({ ...d,FormacaoAcademica:[...d.FormacaoAcademica,{ Curso:"",Instituicao:"",AnoDeConclusao:"" }] }))}><PlusIcon/> Adicionar formação</button>
          </div>}
          {step===3&&<div className="fields"><Field label="Outras informações" multiline value={data.OutrasInformacoes} onChange={v => updateData(d => ({ ...d,OutrasInformacoes:v }))} placeholder="Ex.: inglês avançado, certificações, projetos e habilidades técnicas"/><p className="hint">Dica: liste suas habilidades usando vírgulas ou uma linha por item.</p></div>}
          <div className="editor-footer"><button className="quiet-button" disabled={step===0} onClick={() => chooseStep(step-1)}><ArrowLeftIcon/> Voltar</button><button className="primary-button" onClick={() => {if(step===0&&!validate())return;if(step===3){preview.current?.scrollIntoView({ behavior:"smooth" });

            return;}chooseStep(step+1);}}>{step===3?"Ver currículo":"Continuar"} <ArrowRightIcon/></button></div>
          <div className="editor-bottom"><button className="text-button" onClick={() => reset(true)}>Carregar exemplo</button><button className="text-button mobile-preview" onClick={() => preview.current?.scrollIntoView({ behavior:"smooth" })}>Ver prévia ↓</button></div>
        </div>
        <section className="preview-panel" ref={preview}><div className="preview-header"><div><p>PRÉVIA AO VIVO</p><h2>Seu currículo</h2></div><span className="live-badge"><span/> Atualizando</span></div><div className="preview-toolbar"><div className="swatches" aria-label="Cor de destaque">{["#276b60","#294d79","#75529c","#313b46"].map((c,i) => <button key={c} aria-label={["Verde","Azul","Roxo","Grafite"][i]} aria-pressed={accent===c} style={{ backgroundColor:c }} onClick={() => setAccent(c)}>{accent===c&&<CheckIcon/>}</button>)}</div><span className="format-pill">A4 · PDF</span></div><div className="paper-wrap"><ResumePreview data={data} accent={accent}/></div><div className="preview-footer"><button className="quiet-button" onClick={() => {if(validate())window.print();}}><FileTextIcon/> Imprimir</button><p>Layout limpo e legível. Pronto para compartilhar.</p></div>{exportError&&<p role="alert" className="error export-error">{exportError}</p>}</section>
      </div></main>
    <footer className="site-footer"><span>© {year||""} Currículo Studio · Gratuito e privado</span><span>Desenvolvido por <a href="https://henriksantos.github.io/" target="_blank" rel="noopener noreferrer">Henrik Santos</a></span></footer>
  </div>;
}
