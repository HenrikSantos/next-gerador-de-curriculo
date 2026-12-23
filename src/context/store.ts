/* eslint-disable no-unused-vars */
import { IDadosPessoais } from "@/components/DadosPessoais/IDadosPessoais";
import { IExperiencia } from "@/components/Experiencia/IExperiencia";
import { IFormacaoAcademica } from "@/components/FormacaoAcademica/IFormacaoAcademica";
import { create } from "zustand";
import { sampleResume } from "./resume";

type Store = {
  DadosPessoais: IDadosPessoais,
  setDadosPessoais: (_DadosPessoais: IDadosPessoais) => void,
  FormacaoAcademica: IFormacaoAcademica[],
  setFormacaoAcademica: (_FormacaoAcademica: IFormacaoAcademica[]) => void
  Experiencia: IExperiencia[],
  setExperiencia: (_Experiencia: IExperiencia[]) => void
  OutrasInformacoes: string,
  setOutrasInformacoes: (_OutrasInformacoes: string) => void
}

const store = create<Store>()((set) => ({
  DadosPessoais: sampleResume.DadosPessoais,
  setDadosPessoais: (_DadosPessoais) => set(() => ({ DadosPessoais: _DadosPessoais })),
  FormacaoAcademica: sampleResume.FormacaoAcademica,
  setFormacaoAcademica: (_FormacaoAcademica) => set(() => ({ FormacaoAcademica: _FormacaoAcademica })),
  Experiencia: sampleResume.Experiencia,
  setExperiencia: (_Experiencia) => set(() => ({ Experiencia: _Experiencia })),
  OutrasInformacoes: sampleResume.OutrasInformacoes,
  setOutrasInformacoes: (_OutrasInformacoes) => set(() => ({ OutrasInformacoes: _OutrasInformacoes })),
}));

export default store;
