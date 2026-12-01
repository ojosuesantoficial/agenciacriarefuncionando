# TODO — Demos internos por categoria

- [x] **Portfólio por categoria de negócio:** a seção “Feito com Precisão. Entregue no Mundo Todo.” soma os projetos existentes aos novos demos e exibe filtros por negócio, incluindo Restaurante, Imobiliária, Designers, Cabeleireiros, Pizzarias, Hamburguerias e outras categorias úteis.
- [x] **Demos internas:** cada novo projeto baseado nos prompts/modelos gratuitos existe como uma página dentro deste site, com rota `/demo/:slug`, sem apontar para o site de origem.
- [x] **Demo ao Vivo:** o botão “Demo ao Vivo” no card e no modal abre a URL interna temporária do projeto Manus em nova aba, preservando o modal e o WhatsApp da Agência Criare.
- [x] **Experiência das demos:** cada demo tem hero, conteúdo específico do negócio, navegação, CTA e layout responsivo em português brasileiro.
- [x] **Manifesto e validação:** `manus-routes.json` está sincronizado com as rotas dinâmicas; `pnpm check` e `pnpm build:static` serão confirmados no checkpoint desta rodada.
- [x] **Ponto de restauração:** tag `restore-before-internal-demos-2026-12-01` criada no checkpoint anterior para retorno antes desta implementação.
- [x] **Sete prompts prontos:** Maison Horlogerie, Basilico, Zedian, Northline Commercial, Luxonn, Oynta e Wanderly foram transformados em novos quadrantes, projetos e demos internos 3D/motion.
- [x] **Categoria Turismo:** adicionada aos filtros e usada pelo demo Wanderly; os demais prompts foram associados a Restaurante, Imobiliária, Designers e Portfólio.
- [x] **Rota dos novos demos:** `/demo/prompt/:slug` registrada antes de `/demo/:slug`, com manifesto atualizado.
- [x] **Remoção do ORSISH:** o quadrante “Animação 3D da Coleira ORSISH” não faz mais parte do portfólio.
- [x] **Novo quadrante Basilico:** adicionar “Basilico — Restaurante Fine Dining” ao lado de Maison Horlogerie no portfólio, com categoria Restaurante e link para a demo 3D/motion interna `/demo/prompt/basilico`.
- [x] **Basilico 3D Motion imersivo:** movimento do mouse controla camadas de profundidade do hero, halo orbital, tipografia e card de vídeo; o vídeo do prato fica em destaque e o parallax retorna ao centro ao deixar a área.
- [x] **Novo quadrante Soda:** criar e adicionar “Soda — Experiência 3D de Bebida Premium” na categoria Restaurante, com lata 3D, parallax, frutas/folhas flutuantes, bolhas, troca de sabor e rota `/demo/prompt/soda`.
