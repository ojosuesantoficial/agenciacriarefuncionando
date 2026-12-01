# Demos internos por categoria — Agência Criare

## Objetivo

Ampliar a seção **Feito com Precisão. Entregue no Mundo Todo.** com sites criados internamente a partir das referências gratuitas já pesquisadas e dos sete prompts fornecidos pelo usuário, sem exibir prompts nem enviar visitantes para GetLayers, Vibran, Origem Digital, Profitize ou qualquer outro catálogo. Cada projeto terá uma rota interna e o botão **Demo ao Vivo** abrirá essa rota no próprio projeto Manus. O projeto “Animação 3D da Coleira ORSISH” foi removido conforme solicitado.

## Implementação

- Adicionar `businessCategory` aos projetos para separar a categoria de negócio da disciplina técnica.
- Trocar os filtros da seção de portfólio para categorias de negócio: Todos, Restaurante, Imobiliária, Designers, Cabeleireiros, Pizzarias, Hamburguerias, Academia, E-commerce, Portfólio, Automotivo, Fotografia e Turismo.
- Criar uma página reutilizável `InternalDemo` que renderiza demos completas e independentes para os slugs de Restaurante, Imobiliária, Design, Cabeleireiro, Pizzaria, Hamburgueria, Academia, E-commerce de bebidas, Portfólio e Fotografia.
- Criar `PromptDemo` com sete experiências 3D/motion internas: Maison Horlogerie, Basilico, Zedian, Northline Commercial, Luxonn, Oynta e Wanderly, respectivamente nas categorias Designers, Restaurante, Portfólio, Imobiliária, Imobiliária, Designers e Turismo.
- Manter as interações principais dos prompts: cards arrastáveis/empilhados, carrossel de coleções, modal de menu/destino, cards de propriedades, elementos orbitais e fundos com vídeo quando disponíveis.
- Manter os projetos existentes na mesma seção e transformar os novos links `liveUrl` em rotas internas relativas `/demo/<slug>` ou `/demo/prompt/<slug>`.
- Demos terão navegação própria, hero, conteúdo de negócio, chamadas para ação e responsividade; os CTAs de orçamento apontam para o WhatsApp da Agência Criare.
- Atualizar `manus-routes.json` com as rotas dinâmicas `/demo/prompt/:slug` e `/demo/:slug`.

## Design

O design reutiliza a direção visual já aprovada da referência: editorial premium, tipografia forte, espaços generosos, microinterações discretas e cartões de alta qualidade. Cada demo recebe uma paleta própria para refletir o negócio, enquanto a navegação de retorno e os CTAs mantêm a identidade azul da Criare.

Princípios: cada site deve parecer uma entrega independente; conteúdo em pt-BR; imagens e fundos existentes ou gradientes/ilustrações CSS planejados, sem usar links de catálogo externo; interface funcional no celular; carregamento leve.

Posicionamento: a Criare transforma uma ideia ou referência em um site publicável e navegável, com acabamento de produto real. Personalidade: precisa, criativa e direta.

## Estrutura

`client/src/data/site.ts` concentra os projetos e categorias; `client/src/data/promptDemos.ts` concentra as configurações dos sete prompts; `client/src/components/Portfolio.tsx` concentra os filtros e cards; `client/src/pages/InternalDemo.tsx` e `client/src/pages/PromptDemo.tsx` renderizam as demos internas; `client/src/App.tsx` registra as rotas; `client/public/manus-routes.json` declara as rotas navegáveis.

## Continuação — novo quadrante

O projeto `Basilico — Restaurante Fine Dining` é cadastrado como um novo quadrante imediatamente após `Maison Horlogerie`, sem substituir o projeto existente. Ele usa a categoria de negócio `Restaurante`, a disciplina `Sites 3D Animados` e abre a demo interna `/demo/prompt/basilico`, já renderizada pela variante cinematográfica de restaurante.

A hero do Basilico agora usa camadas com profundidade real: o movimento do mouse desloca o fundo, o halo orbital, a tipografia e o card de vídeo em velocidades diferentes, criando parallax 3D imersivo. O vídeo de prato funciona como camada focal e a interface volta ao centro ao sair do hero.

O projeto `Soda — Experiência 3D de Bebida Premium` é o quadrante seguinte da categoria `Restaurante`. Sua demo usa `model-viewer` para a lata 3D, frutas e folhas flutuantes, bolhas em loop, inclinação guiada pelo cursor, parallax em camadas e troca interativa entre os sabores Classic e Zero Lime.
