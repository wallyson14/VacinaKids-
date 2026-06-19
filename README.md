# 💚 VacinaKids

> Aplicativo de acompanhamento da **jornada de vacinação infantil** — desenvolvido como solução para o desafio técnico da **Cyrrus** (programa de estágio).

VacinaKids ajuda pais e responsáveis a substituírem parte da dependência da carteira física de vacinação: permite acompanhar várias crianças, visualizar a situação vacinal de cada uma, identificar pendências e atrasos, consultar o histórico e ficar por dentro das campanhas de vacinação.

---

## 📑 Sumário

- [Funcionalidades](#-funcionalidades)
- [Cenários do desafio atendidos](#-cenários-do-desafio-atendidos)
- [Stack e tecnologias](#-stack-e-tecnologias)
- [Decisões de produto e arquitetura](#-decisões-de-produto-e-arquitetura)
- [Identidade visual](#-identidade-visual)
- [Como rodar localmente](#-como-rodar-localmente)
- [Modo local x Firestore](#-modo-local-x-firestore)
- [Publicação (deploy)](#-publicação-deploy)
- [Estrutura de pastas](#-estrutura-de-pastas)

---

## ✨ Funcionalidades

- **Acompanhamento de várias crianças** — cadastro, edição e remoção, cada uma com avatar e cor próprios.
- **Situação vacinal por criança** — cálculo automático cruzando a data de nascimento com o Calendário Nacional de Vacinação (PNI).
- **Classificação inteligente de cada dose**: `Aplicada` · `Na hora` · `Prevista` · `Atrasada`.
- **Indicadores visuais** — anel de cobertura (%), selos de status coloridos, faixa de alerta para atrasos e contadores agregados da família.
- **Histórico vacinal** — todas as doses já aplicadas, com data e local.
- **Registro de doses** — marque uma dose como aplicada (com data e local) ou desfaça o registro.
- **Catálogo de vacinas** — informações de cada vacina (doenças que previne, via, doses no calendário), com busca.
- **Campanhas de vacinação** — campanhas ativas e encerradas, com público-alvo e vigência.
- **Responsivo** — menu lateral fixo no desktop/tablet, gaveta no mobile; grids que se adaptam a cada tela.

---

## 🎯 Cenários do desafio atendidos

| # | Cenário | Onde ver na aplicação |
|---|---------|------------------------|
| **1** | Identificar o que já foi feito x o que precisa de atenção | Tela da criança → aba **Pendências** (separa "Atrasadas", "Na hora" e "Próximas previstas") e aba **Histórico**. |
| **2** | Dose com data prevista ultrapassada e não aplicada (pendência) | A criança **Helena** já nasce com a dose de 9 meses atrasada; aparece em vermelho/laranja na faixa de alerta e no selo **Atrasada**. |
| **3** | Campanha de vacinação ativa | Tela **Campanhas** e bloco "Campanhas ativas" no dashboard. |
| **4** | Família com mais de um filho, situações distintas | Dados de seed trazem **3 crianças** da mesma família (uma em dia, uma com pendência, um recém-nascido); cada uma tem rota e histórico próprios, sem mistura. |

> Os dados de demonstração são gerados automaticamente na primeira execução (ver [Seed](#modo-local-x-firestore)).

---

## 🧰 Stack e tecnologias

- **Ionic 8** + **Angular 20** (componentes *standalone*, *control flow* `@if`/`@for`, *signals*)
- **TypeScript** com modelagem **orientada a objetos** (classes de domínio com comportamento)
- **RxJS** para fluxo reativo de dados
- **Cloud Firestore** (`@angular/fire`) como persistência — com *fallback* local
- **SCSS** com *design tokens* e a paleta obrigatória do desafio

---

## 🧠 Decisões de produto e arquitetura

### Modelagem orientada a objetos
As entidades não são apenas interfaces: são **classes com comportamento**. Exemplos:
- `Child` calcula a própria **idade** (`ageInMonths`, `formattedAge`) e as **iniciais** do avatar.
- `Campaign` sabe dizer se está **ativa** e quantos **dias faltam**.
- `ImmunizationSummary` deriva contadores e a **cobertura (%)** a partir das doses.

### Regra de negócio isolada e testável
O coração da aplicação é o **`ImmunizationService`**: um serviço **puro** (sem dependência de UI ou banco) que cruza `Child` × calendário × histórico e classifica cada dose. Isolá-lo torna a regra fácil de entender, evoluir e testar.

### Inversão de dependência na persistência
Os *services* dependem de uma **interface `Repository<T>`**, não do Firestore diretamente. Há duas implementações intercambiáveis:
- `FirestoreRepository` — Cloud Firestore;
- `LocalRepository` — `localStorage` (para rodar sem configurar nada).

A `RepositoryFactory` decide qual usar em um único lugar. Trocar o backend **não altera nenhuma página**.

### Reuso de componentes
Componentes de apresentação reaproveitados em várias telas: `vk-child-card`, `vk-status-badge`, `vk-progress-ring`, `vk-campaign-card`, `vk-dose-item`, `vk-empty-state`.

### Camada de orquestração (facade)
A `DashboardFacade` combina crianças + calendário + histórico e expõe *streams* prontos (`overviews$`, `familyStats$`), mantendo as páginas enxutas.

---

## 🎨 Identidade visual

Paleta **obrigatória** do desafio, aplicada via *design tokens* em `src/theme/variables.scss`:

| Cor | Hex | Uso |
|-----|-----|-----|
| 🟢 Verde | `#ABC270` | Primária · sucesso · "em dia / aplicada" |
| 🟡 Amarelo | `#FEC868` | Secundária · atenção · "na hora" |
| 🟠 Laranja | `#FDA769` | Terciária · pendência · "atrasada" |
| 🟤 Marrom | `#473C33` | Texto e tons neutros |

---

## 🚀 Como rodar localmente

> Pré-requisitos: **Node 18+** e **npm**.

```bash
# 1. instalar dependências
npm install

# 2. rodar em modo desenvolvimento
npm start
# abre em http://localhost:4200
```

Outros comandos úteis:

```bash
npm run build      # build de produção (gera www/)
npm test           # testes unitários (modo watch)
npm run test:ci    # testes unitários headless (uma rodada) — 12 specs
```

> Os testes cobrem o **`ImmunizationService`** (a regra de negócio central): classificação de cada dose (Aplicada/Na hora/Prevista/Atrasada), derivação da situação da criança e o cálculo de cobertura — incluindo os 4 cenários do desafio.

> Na primeira execução o app **popula sozinho** os dados de demonstração (vacinas, calendário, campanhas e a família exemplo).

---

## 🔁 Modo local x Firestore

Por padrão o app roda **100% offline** usando `localStorage` — não precisa de conta nem credenciais para testar e avaliar.

Para usar o **Cloud Firestore** (diferencial do desafio):

1. Crie um projeto em <https://console.firebase.google.com>.
2. Em *Configurações do projeto → Seus apps*, registre um app **Web** e copie o objeto `firebaseConfig`.
3. Cole as credenciais em `src/environments/environment.ts` (e `environment.prod.ts`) e mude:
   ```ts
   useFirebase: true,
   ```
4. No console do Firebase, ative o **Firestore Database** (modo de teste serve para avaliação).

O mesmo `SeedService` popula as coleções no Firestore na primeira execução. Para limpar os dados locais, basta apagar as chaves `vacina-kids:*` do `localStorage`.

---

## 🌐 Publicação (deploy)

O build gera a pasta `www/`. Qualquer uma das opções abaixo funciona:

### Firebase Hosting (recomendado, combina com o Firestore)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting     # public dir = www  | SPA = yes
npm run build
firebase deploy
```
> Os arquivos `firebase.json` e `.firebaserc` já estão incluídos (basta ajustar o `projectId`).

### Vercel
- *Build command*: `npm run build`
- *Output directory*: `www`

### Netlify
- *Build command*: `npm run build`
- *Publish directory*: `www`
- O arquivo `netlify.toml` (incluído) já cuida do *redirect* de SPA.

---

## 📁 Estrutura de pastas

```
src/app/
├── core/
│   ├── models/         # classes de domínio (Child, Vaccine, Campaign, ...) — POO
│   ├── data/           # calendário PNI + dados de seed
│   ├── repositories/   # Repository<T> + Firestore/Local + factory
│   ├── services/       # Child/Vaccine/Campaign/Vaccination/Immunization/Seed + facade
│   └── utils/          # utilitários de data
├── shared/components/  # componentes reutilizáveis (cards, badge, ring, ...)
├── pages/              # telas standalone (lazy-loaded)
│   ├── children/         # dashboard
│   ├── child-detail/     # situação vacinal
│   ├── child-form/       # cadastro/edição
│   ├── campaigns/        # campanhas
│   ├── vaccines/         # catálogo
│   └── vaccine-detail/   # ficha da vacina
├── app.component.*     # shell com menu responsivo
└── app.routes.ts       # rotas
```

---

<p align="center">Feito com 💚 para o desafio da Cyrrus.</p>
