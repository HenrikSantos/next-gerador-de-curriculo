import { z } from "zod";
import type { IDadosPessoais } from "@/components/DadosPessoais/IDadosPessoais";
import type { IExperiencia } from "@/components/Experiencia/IExperiencia";
import type { IFormacaoAcademica } from "@/components/FormacaoAcademica/IFormacaoAcademica";
export type ResumeData = {
  DadosPessoais: IDadosPessoais;
  FormacaoAcademica: IFormacaoAcademica[];
  Experiencia: IExperiencia[];
  OutrasInformacoes: string;
};
export const emptyResume: ResumeData = {
  DadosPessoais: { NomeCompleto: "", Subtitulo: "", Email: "", Nacionalidade: "", Idade: "", TelefoneResidencial: "", Celular: "", Endereco: "", Sobre: "" },
  FormacaoAcademica: [], Experiencia: [], OutrasInformacoes: "",
};
export const sampleResume: ResumeData = {
  DadosPessoais: {
    NomeCompleto: "Mariana Costa", Subtitulo: "Product Designer", Email: "mariana@example.com",
    Nacionalidade: "", Idade: "", TelefoneResidencial: "", Celular: "", Endereco: "São Paulo, Brasil",
    Sobre: "Designer de produtos digitais com foco em experiências claras e acessíveis. Transformo problemas complexos em soluções simples usando pesquisa, prototipação e design de interfaces.",
  },
  FormacaoAcademica: [{ Curso: "Design Digital", Instituicao: "Universidade Exemplo", AnoDeConclusao: "2022" }],
  Experiencia: [
    { Empresa: "Estúdio Aurora", Cargo: "Product Designer", Inicio: "2023", Fim: "Atual", Descricao: "Pesquisa com usuários, design de interfaces e criação de componentes para produtos digitais." },
    { Empresa: "Studio Norte", Cargo: "UX Designer", Inicio: "2021", Fim: "2023", Descricao: "Prototipação de fluxos, testes de usabilidade e colaboração com times de desenvolvimento." },
  ],
  OutrasInformacoes: "Figma · Design Systems · Pesquisa de usuários · Prototipação · Inglês intermediário",
};
export const personalSchema = z.object({
  NomeCompleto: z.string().trim().min(5, "O nome deve ter ao menos 5 caracteres.").max(100, "Use até 100 caracteres."),
  Email: z.string().email("Informe um e-mail válido."),
  Sobre: z.string().trim().min(20, "Escreva um resumo de pelo menos 20 caracteres."),
});
export const draftSchema = z.object({
  DadosPessoais: z.object({ NomeCompleto: z.string(), Subtitulo: z.string().optional(), Email: z.string(), Sobre: z.string(), Nacionalidade: z.string().optional(), Idade: z.string().optional(), TelefoneResidencial: z.string().optional(), Celular: z.string().optional(), Endereco: z.string().optional() }),
  FormacaoAcademica: z.array(z.object({ Curso: z.string(), Instituicao: z.string(), AnoDeConclusao: z.string() })),
  Experiencia: z.array(z.object({ Empresa: z.string(), Cargo: z.string(), Inicio: z.string().optional(), Fim: z.string().optional(), Descricao: z.string().optional() })),
  OutrasInformacoes: z.string(),
});
export const contactLine = (p: IDadosPessoais) => [p.Email,p.Celular,p.TelefoneResidencial,p.Endereco].filter(Boolean).join("  |  ");
