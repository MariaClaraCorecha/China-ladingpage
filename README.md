# China — Landing Page

Landing page educativa sobre a China (história, cultura, geografia, comidas, clima e dinheiro), feita com **React 19 + TypeScript + Vite**.

## Scripts

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # typecheck + build de produção
npm run lint     # oxlint
npm run preview  # pré-visualiza o build
```

## Arquitetura

```
src/
├── app/App.tsx            # composição da página
├── config/sections.ts     # registro único das seções (navegação + ordem da página)
├── components/
│   ├── layout/            # Header, Footer
│   └── ui/                # componentes genéricos: Section, Card, CardGrid, StatGrid
├── features/              # um módulo por tema
│   ├── hero/
│   ├── history/           # History.tsx · history.data.ts · history.types.ts · components/
│   ├── culture/
│   ├── geography/
│   ├── food/              # inclui hooks/useDishFilter.ts (filtro por culinária)
│   ├── climate/
│   └── currency/
└── styles/global.css      # tokens de design (cores, fontes, espaçamentos)
```

### Convenções

- **Cada feature é autocontida**: componente da seção, dados (`*.data.ts`), tipos (`*.types.ts`) e subcomponentes próprios. Exporta apenas o componente principal via `index.ts`.
- **Conteúdo separado da apresentação**: textos ficam nos arquivos `*.data.ts`, tipados e `readonly`.
- **Componentes de UI genéricos** em `components/ui` não conhecem nada sobre a China.
- **CSS Modules** para estilos com escopo por componente; variáveis globais em `styles/global.css`.
- Imports absolutos com o alias `@/` → `src/`.

### Adicionar uma nova seção

1. Crie `src/features/<tema>/` com o componente recebendo `{ id: string }` e usando `<Section>`.
2. Exporte-o em `src/features/<tema>/index.ts`.
3. Adicione uma entrada em `src/config/sections.ts` — o menu e a página se atualizam sozinhos.
