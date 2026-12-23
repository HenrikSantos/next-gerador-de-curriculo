import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { contactLine, type ResumeData } from "@/context/resume";
export default function ResumeDocument({ data,accent }:{data:ResumeData;accent:string}) {
  const s=StyleSheet.create({ page:{ backgroundColor:"#fff",color:"#29333d",fontFamily:"Helvetica",padding:38,fontSize:10,lineHeight:1.45 },tag:{ fontSize:8,letterSpacing:1.3,color:accent,marginBottom:10 },name:{ fontFamily:"Helvetica-Bold",fontSize:29,color:"#182a34",lineHeight:1.15 },role:{ fontSize:13,color:accent,marginTop:4,marginBottom:7 },contact:{ fontSize:9,color:"#647078",marginBottom:5 },header:{ borderBottomWidth:2,borderBottomColor:accent,paddingBottom:16,marginBottom:17 },section:{ marginBottom:18 },heading:{ color:accent,fontSize:11,fontFamily:"Helvetica-Bold",textTransform:"uppercase",letterSpacing:.5,marginBottom:8 },row:{ flexDirection:"row",justifyContent:"space-between",gap:10 },title:{ fontFamily:"Helvetica-Bold",fontSize:11,flex:1 },date:{ color:"#647078",fontSize:9 },org:{ color:"#647078",marginBottom:4 },entry:{ marginBottom:10 } });
  const p=data.DadosPessoais;

  return <Document title={`Currículo — ${p.NomeCompleto}`} author={p.NomeCompleto}><Page size="A4" style={s.page}>
    <View style={s.header}><Text style={s.tag}>CURRÍCULO PROFISSIONAL</Text><Text style={s.name}>{p.NomeCompleto}</Text>{p.Subtitulo&&<Text style={s.role}>{p.Subtitulo}</Text>}{contactLine(p)&&<Text style={s.contact}>{contactLine(p)}</Text>}{(p.Idade||p.Nacionalidade)&&<Text style={s.contact}>{[p.Idade&&`${p.Idade} anos`,p.Nacionalidade].filter(Boolean).join(" · ")}</Text>}</View>
    {p.Sobre&&<View style={s.section}><Text style={s.heading}>Perfil profissional</Text><Text>{p.Sobre}</Text></View>}
    {data.Experiencia.some(j => j.Cargo||j.Empresa)&&<View style={s.section}><Text style={s.heading}>Experiência profissional</Text>{data.Experiencia.filter(j => j.Cargo||j.Empresa).map((j,i) => <View key={i} style={s.entry} wrap={false}><View style={s.row}><Text style={s.title}>{j.Cargo}</Text><Text style={s.date}>{[j.Inicio,j.Fim].filter(Boolean).join(" – ")}</Text></View><Text style={s.org}>{j.Empresa}</Text>{j.Descricao&&<Text>{j.Descricao}</Text>}</View>)}</View>}
    {data.FormacaoAcademica.some(j => j.Curso||j.Instituicao)&&<View style={s.section}><Text style={s.heading}>Formação acadêmica</Text>{data.FormacaoAcademica.filter(j => j.Curso||j.Instituicao).map((j,i) => <View key={i} style={s.entry} wrap={false}><View style={s.row}><Text style={s.title}>{j.Curso}</Text><Text style={s.date}>{j.AnoDeConclusao}</Text></View><Text style={s.org}>{j.Instituicao}</Text></View>)}</View>}
    {data.OutrasInformacoes&&<View style={s.section}><Text style={s.heading}>Habilidades e informações adicionais</Text><Text>{data.OutrasInformacoes}</Text></View>}
  </Page></Document>;
}
