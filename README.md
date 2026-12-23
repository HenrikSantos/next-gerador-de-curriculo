# Currículo Studio

Editor de currículos em português (Brasil), com formulários de dados pessoais, experiências, formação e informações adicionais.

- Prévia em tempo real, com quatro cores de destaque.
- Exportação de PDF A4 pelo próprio navegador e impressão.
- Rascunho editável armazenado apenas no navegador (localStorage).
- Currículo fictício de exemplo; use **Novo currículo** para começar do zero.
- Layout responsivo com navegação por etapas, campos acessíveis e validação.

## Desenvolvimento
```bash
bun install --frozen-lockfile
bun run dev
```

## Verificação
```bash
bun run test --runInBand
bun run build
bun run start
```

O projeto utiliza Next.js (15.x), React, TypeScript, Zod e React PDF. Não exige credenciais, servidor de dados nem serviço externo para gerar um currículo.
