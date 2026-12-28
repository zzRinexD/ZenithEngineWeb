O Zenith Engine é um motor de jogos 3D de código aberto, leve e de alto desempenho, construído do zero em Rust e Vulkan com um objetivo claro: permitir que você crie jogos sem lutar contra o motor. É um software de código aberto sob a **Licença MIT**: 100% gratuito, sem royalties, tanto para projetos pessoais quanto comerciais.

Em vez de carregar décadas de ferramentas herdadas, menus intermináveis ou gigabytes de dependências desnecessárias, o Zenith Engine aposta em uma arquitetura limpa, direta e previsível, em que cada peça tem um propósito claro.

## Pilares principais

- **Cena e componentes (ECS encapsulado):** Tudo nasce vazio como uma entidade e ganha identidade por meio de componentes explícitos (`Transform`, `MeshRenderer`, `Light`, `Camera`, `UI`, `Script`, `Collider`, `Physics`). As entidades podem ter hierarquia pai-filho (`Parent`/`Children`) e os nomes são únicos por cena. O motor encapsula o `hecs` internamente sem expor seus tipos na API pública.
- **Scripting em Lua 5.4:** Os scripts também são componentes. Para dar comportamento a uma entidade, você adiciona um componente Script e aponta para o arquivo `.lua` correspondente. A partir daí, você pode escrever a lógica das suas cenas e interfaces de forma rápida e segura, com isolamento bidirecional entre scripts (`isolation` e `reach`).
- **Renderização pura em Vulkan 1.3:** Gráficos 3D rápidos com sombras dinâmicas (até 8 luzes, 4 projetando sombra ao mesmo tempo: direcional, pontual, spot e de área), modelos glTF/GLB e pipeline SDF 2D integrado, otimizado para rodar com fluidez até em hardware modesto.
- **Plataformas:** Windows x64 (versão 0.9-beta). Linux e Android estão planejados para versões futuras.









## Instalação

O Zenith Engine é distribuído como um pacote pronto para uso. Você não precisa instalar ferramentas de desenvolvimento nem compilar nada: basta baixar, extrair e executar. É um software de código aberto sob a **Licença MIT** (100% gratuito, sem royalties, para projetos pessoais e comerciais).

### Passo a passo

1. **Baixe o pacote.** Acesse [zenithengine.vercel.app](https://zenithengine.vercel.app) (ou a página de releases do GitHub) e clique no botão **Baixar**. Um arquivo `.zip` com tudo o que você precisa será baixado.
2. **Localize o arquivo.** Abra a pasta em que o `.zip` foi salvo (normalmente a pasta Downloads).
3. **Extraia o conteúdo.** Clique com o botão direito no arquivo `.zip` e escolha a opção de extração (por exemplo, "Extrair aqui" ou "Extrair em..."). Uma nova pasta será criada com o conteúdo do pacote.
4. **Abra a nova pasta.** Entre na pasta que foi criada ao extrair.
5. **Execute o Zenith Engine.** Dentro dessa pasta você encontrará o arquivo `Zenith.exe`. Dê um clique duplo nele para abrir o motor.
6. **Pronto.** O Zenith Engine será aberto e você já pode começar a criar.

> Se o Windows exibir um aviso de segurança ao executar, escolha "Mais informações" → "Executar mesmo assim".

## Requisitos mínimos

- **GPU compatível com Vulkan 1.3** (com driver atualizado).
- **Windows x64** (versão 0.9-beta).

> O pacote é autocontido: não requer runtimes adicionais nem dependências externas.









Antes de falarmos de código Lua ou física, vale a pena se orientar dentro da janela do editor. Veja como a interface está organizada, como mover a câmera e o que cada parte faz, para que você possa trabalhar sem se perder.

## Anatomia da interface (4 painéis + barra de status)

O GameDitor divide a janela de forma fixa em cinco zonas: a barra de menu no topo, a Hierarquia à esquerda, o Componentes/Inspector à direita, o Viewport no centro e o Explorador apenas abaixo do Viewport. Na parte inferior há também uma barra de status.

- **Barra de menu (topo):** comandos da aplicação (Arquivo, etc.).
- **Hierarquia (esquerda):** a árvore de entidades ativas na cena atual. Permite acompanhar relações pai-filho, criar entidades (vazia, pasta, câmera, entidade UI, Cubo, Esfera, Cápsula, Plano e Luz) e renomeá-las ou excluí-las.
- **Explorador (embaixo, abaixo do Viewport):** navegador real de arquivos das pastas do seu projeto (`scenes/`, `assets/models/`, `textures/`, `audio/`, `scripts/`) e criação rápida de prefabs primitivos (Cubo, Esfera, Cápsula, Plano).
- **Componentes / Inspector (direita):** propriedades editáveis da entidade selecionada (Transform, Mesh, Texture, Collider, Physics, Light, Camera, UI, Script), com o histórico completo de desfazer/refazer (`Ctrl+Z` / `Ctrl+Y`).
- **Viewport (centro):** a área de trabalho ao vivo, com alternadores no topo para exibir ou ocultar grade, colisões e pré-visualização de UI.

## Alternadores de exibição do Viewport

A barra superior do Viewport expõe chaves de visibilidade que são persistidas em `game.zenproj`:

- **Colisões** — exibe/oculta os gizmos de collider.
- **UI** — exibe/oculta as entidades UI.
- **Entidades lógicas** — exibe/oculta as entidades não renderizáveis (apenas lógica).
- **Iluminação** — ativa/desativa a iluminação da cena.
- **Grade** — exibe/oculta a grade de trabalho.

## Console integrado

O painel inferior alterna entre **Explorador** e **Console**; ele muda automaticamente para o Console ao entrar no modo Play (F5). O Console tem duas abas:

- **Erros / Logs:** cartões com filtros (Todos, Avisos, Erros, Informações), caixa de busca, stack traceback expansível e um botão **Abrir no editor** que pula direto para a linha do erro no arquivo `.lua`.
- **Terminal:** um terminal real do sistema (PowerShell / bash) com acesso direto ao executável da CLI `zenith`.

## Navegação e manipulação no Viewport

- **Câmera livre:** segure o `Right-click` sobre o Viewport (sem soltar) para capturar a câmera. Com as teclas, você pode se mover e mudar o ponto de vista:
  - `W` / `S`: avançar / recuar.
  - `A` / `D`: mover para a esquerda / direita.
  - `Space`: subir; `Ctrl` ou `C`: descer.
  - `Shift`: mais rápido.
  - Enquanto o botão direito estiver pressionado, arraste com o mouse para girar a câmera.

- **Gizmos interativos:** nos objetos 3D do mundo e nas entidades UI 2D da tela, os gizmos permitem mover, girar e escalar. Clique em um gizmo para atuar sobre o objeto correspondente.
- **Espaço Local / Global:** o Inspector expõe um alternador Local/Global para editar entidades filhas no espaço local ou global; os gizmos 3D operam no mesmo espaço.

## Modo Play e teste instantâneo

- **F5 (Play):** inicia a física, o áudio e os scripts Lua instantaneamente dentro do editor. Pressione `F6` para pausar.
- **Esc (Stop):** interrompe a execução e restaura a cena exatamente como estava antes de pressionar Play.
- **Controle do cursor no Viewport:** quando um script chama `input.set_cursor_locked(true)`, clique dentro do Viewport para capturar o cursor e controlar a câmera do jogo; pressione `Esc` para liberá-lo sem interromper a simulação. Quando o jogo não bloqueia o cursor, ele fica livre para interagir com a UI, e você ainda pode manter o arrasto com o botão direito dentro do Viewport para inspecionar a cena com a câmera livre enquanto o jogo roda.
- **Economia automática de GPU (modo Edição):** no modo Edição, o Viewport entra em economia automática de GPU quando ocioso e é atualizado instantaneamente a qualquer alteração no Inspector, na Hierarquia ou pela CLI `zenith`.

## Editor de código Lua integrado

Cada arquivo `.lua` do projeto (por exemplo, os das pastas `scripts/` ou `assets/scripts/`) é aberto em sua própria aba na área central, ao lado do Viewport.

- **Abas de código:** ao abrir um `.lua` (clique duplo no Explorador ou pelo menu da Hierarquia), aparece uma aba com o nome do arquivo e um ponto se houver alterações não salvas. A aba é fechada pelo botão de fechar.
- **Editor embutido:** o texto é editado pelo teclado (Tab insere quatro espaços, Enter mantém a indentação do bloco) e o realce de sintaxe colore os tokens de Lua (funções, tabelas, números etc.).
- **Salvar:** `Ctrl+S` salva o documento em seu caminho no projeto, de modo que o arquivo em disco seja atualizado.
- **Sincronização com o Inspector (Lua → Inspector/Viewport):** as alterações escritas no editor de código integrado só são aplicadas ao Inspector e à transformação da entidade ao salvar o arquivo (`Ctrl+S`), evitando alterações acidentais enquanto você digita.
- **Sincronização com o Inspector (Inspector/Gizmo 2D → Lua):** modificar uma variável no Inspector ou arrastar um Gizmo 2D atualiza o arquivo `.lua` e o salva automaticamente na hora.
- **Transformações de UI:** se um `.lua` define transformações (posição, tamanho e rotação) para entidades UI 2D, esses literais são reescritos automaticamente quando você altera a transformação no Viewport ou no Inspector.









Um mundo no Zenith Engine não é um conjunto de objetos soltos: tudo o que você vê é uma entidade, e cada entidade é basicamente um contêiner vazio ao qual você adiciona componentes.

## 1. O princípio da Entidade Única (ECS)

- Toda entidade nasce vazia na cena: não existe uma classe separada de "inimigo", "luz" ou "elemento de UI". A diferença está nos componentes que ela possui.
- Os componentes de identidade são: `Transform` (posição, rotação e escala locais), `MeshRenderer` (renderização de malha + material), `Light` (luz direcional, pontual, spot ou de área), `Camera` (câmera da cena), `UI` (entidade 2D) e `Script` (lógica em Lua). Um `Collider` (forma de colisão) e um `Physics` (dinâmica de corpo rígido) podem ser adicionados a qualquer entidade.
- Sem componentes, a entidade existe, mas não faz nada visível.

## 2. Hierarquia Pai-Filho e Herança

- As relações são gerenciadas com `Parent`/`Children`; no editor, elas são criadas arrastando entidades ou criando hierarquia pelo painel Hierarquia.
- Quando um filho é vinculado a um pai, suas transformações são interpretadas no espaço do pai: os filhos acompanham automaticamente o movimento, a rotação e a escala do pai.
- A hierarquia rejeita ciclos e auto-parentesco; `remove_parent` desvincula o filho, e `despawn` destrói recursivamente a entidade e seus descendentes.
- Pastas (entidades vazias) ajudam a organizar cenas grandes e manter a árvore legível.
- Os nomes de entidade são estritamente únicos em cada cena: criar ou renomear uma entidade para um nome existente é rejeitado.
- `Ctrl + D` duplica a entidade (ou pasta) selecionada mantendo seu pai/pasta original, com nomeação inteligente: `Plane` → `Plane 2` → `Plane 3`, e `Player` → `Player (2)` → `Player (3)`.
- Clicar com o botão direito em uma pasta oferece Renomear e Criar prefab diretamente dentro dela.

## 3. Os três espaços de coordenadas

- **Local:** a transformação da própria entidade (`Transform`).
- **Paterno/global:** a composição com o pai (`Global = parent × local`, em ordem topológica, com correção de matriz inversa do pai quando necessário).
- Em resumo: alterações em um pai se propagam para os filhos que o acompanham, de modo que a hierarquia move a cena como uma peça só.

## 4. Iluminação e câmeras da cena

- As luzes vêm em quatro tipos, selecionáveis por entidade: **direcional** (luz infinita tipo sol, sem atenuação, direção -Z no espaço local), **pontual** (emite em todas as direções a partir de sua posição, com um alcance), **spot** (cone em torno do -Z local, com ângulos interno e externo em graus mais um alcance) e **de área** (emissor quadrado de lado `size` no plano XY local, com um alcance). Cada luz tem cor, intensidade e um sinalizador `casts_shadow`. Várias luzes podem coexistir (até 8) e suas contribuições se somam; as sombras dinâmicas funcionam simultaneamente, mas apenas as **4 primeiras luzes marcadas com `casts_shadow`** projetam mapa de sombras (as demais iluminam sem sombra).
- Câmeras (`Camera`) ativas definem o que o jogador vê ao iniciar o jogo.
- **Dica prática para câmeras em primeira/terceira pessoa:** posicione a `Camera` (ou uma entidade pivô vazia) como **filha direta** da entidade do jogador. Ela herdará automaticamente a posição e a rotação do jogador, de modo que você terá uma câmera em primeira ou terceira pessoa sem escrever nenhum script de acompanhamento. Ajuste o deslocamento local do filho (por exemplo `0, 1.6, 0` para a altura dos olhos) para refinar a visão.

## 5. Arquivos de cena (.zen)

- As cenas são salvas como texto legível (JSON) dentro de `scenes/`, então você pode editar o arquivo com qualquer editor de texto.
- Um mesmo projeto pode conter várias cenas, uma por arquivo.









Depois de organizar entidades e hierarquia, o próximo passo é dar forma visual ao seu mundo 3D.

## 1. Primitivas integradas

- **Cubo, Esfera, Cápsula e Plano:** formas geométricas geradas pelo motor a partir de código; ideais para prototipar níveis em segundos.
- Elas são criadas pela Hierarquia e atribuídas ao componente `MeshRenderer`.

## 2. Importação de modelos 3D (glTF / GLB)

- Coloque arquivos `.glb` ou `.gltf` em `assets/models/`.
- Atribua o modelo ao componente `MeshRenderer` de uma entidade.
- Um modelo pode conter várias primitivas (malhas); todas são instanciadas na entidade.
- Convenções do glTF: mão direita, `Y` para cima, origem UV no canto superior esquerdo.

## 3. Texturas e gestão de VRAM (Texture)

- Aplique imagens (`.png`, `.jpg`) ao material de uma malha (seu componente `Texture`).
- Texturas embutidas em um `.glb` também são carregadas.
- A gestão de texturas é por conteúdo (hash): se 100 objetos compartilham a mesma textura, ela é carregada apenas uma vez na VRAM.
- **Mapeamento UV avançado:** o Inspector expõe controles UV por textura:
  - **Modo de mapeamento:** `Repeat` ou `Clamp`.
  - **Tiling (U/V):** contagem de repetição em cada eixo.
  - **Offset (U/V):** deslocamento das coordenadas UV.
  - **Rotação UV:** rotação em graus.
- **Compressão GPU automática:** na exportação o motor comprime as texturas para formatos nativos de blocos da GPU — **BC1 para texturas opacas (economia de 8× na VRAM)** e **BC3 para texturas com transparência (economia de 4× na VRAM)**. Os mipmaps são pré-gerados e o resultado é empacotado como `.ztex` dentro de `game.zpak`, de modo que o runtime os carrega diretamente na VRAM sem descompressão e com inicialização instantânea.

## 4. Otimização visual

- Use tamanhos de textura razoáveis: os mipmaps são gerados automaticamente a partir do tamanho (níveis de mip por dimensão), o que mantém o FPS elevado.
- Reutilize malhas e modelos idênticos (o carregamento por chave de conteúdo deduplica).
- Luzes dinâmicas com sombras (até 8 luzes, 4 projetando sombras ao mesmo tempo) para dar profundidade sem custo excessivo.









Depois que o mundo está povoado de entidades, modelos e texturas, o próximo passo é dar a eles peso, gravidade, solidez e detecção de contato.

## 1. Como funciona a física no Zenith Engine

- A simulação avança em um **passo fixo de 1/60 s**, conduzido pelo **Rapier 3D**, com gravidade apontando para baixo (9,81 m/s²).
- Física e colisores são divididos em dois componentes distintos: `Collider` (a forma de colisão) e `Physics` (a dinâmica do corpo rígido).
- O `Collider` define a forma; o componente `Physics` define como ela se move.

## 2. O componente Collider (formas de colisão)

- **Formas analíticas rápidas:** `Box` (cubo unitário), `Sphere` (esfera unitária), `Capsule` (diâmetro 0,5 e altura 1,0), `Mesh` (malha da entidade, trimesh ou convex hull) e `Plane` (quad finito).
- O tamanho real vem da multiplicação da forma unitária pela escala do `Transform`.
- **Propriedades principais:** `offset` (deslocamento local), `rotation`, `scale` (multiplicador), `friction`, `restitution` (elasticidade) e `is_trigger` (zona de detecção invisível).
- **Trigger:** detecta sobreposição sem bloquear movimento; ideal para checkpoints, armadilhas ou objetivos.

## 3. O componente Physics (corpos rígidos)

- **Três tipos de corpo:**
  - `Dynamic`: afetado por gravidade e forças.
  - `Kinematic`: movido por código, empurra outros sem receber.
  - `Static`: imóvel (pisos e paredes).
- **Parâmetros físicos:** `mass` (mínimo 0,01), `use_gravity`, `pushable` (se falso, um `Dynamic` não é empurrado por outros; move-se apenas por gravidade ou scripts) e `freeze_rotation` (trava por eixo X/Y/Z, vital para que a cápsula do personagem não caia de lado).

## 4. Eventos de contato no Lua

- `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)` e `on_trigger_exit(other)`.
  - O argumento `other` é uma **string** com o nome da outra entidade, não um objeto de entidade completo. Ele não tem `.name` nem `:send()`. Use `world.find(other)` se precisar acessar a outra entidade.
- Aplique forças e impulsos: `physics.set_velocity`, `physics.apply_impulse`, `physics.apply_force`, `physics.get_velocity`.









O som do jogo é construído disparando sons a partir de Lua quando eventos acontecem: música, efeitos e som 3D espacial vinculado a entidades.

## 1. A filosofia do áudio sob demanda

- No Zenith Engine não há entidades de áudio poluindo a Hierarquia: os sons são recursos em `assets/audio/` (`.wav`, `.ogg`, `.mp3`) disparados diretamente de Lua quando eventos acontecem.
- O motor gerencia um mixer, um cache de amostras na RAM e um listener; você não precisa posicionar "alto-falantes" na cena. As amostras são lidas uma vez do disco e reutilizadas, e sem dispositivo de saída o motor roda em modo silencioso (sem panic).
- O listener acompanha a `Camera` ativa da cena (posição e orientação), com duas orelhas separadas por 0,18 m ao longo do eixo direito da câmera.

## 2. Áudio 2D (Música e Efeitos Globais)

- **Reprodução one-shot:** `audio.play(path, volume)` para botões, alertas ou efeitos sem posição.
- **Música de fundo em loop:** `audio.play_loop(path, volume)` para loop contínuo.
- `volume` é opcional (padrão 1,0) e é limitado a 0..1.

## 3. Áudio 3D Espacial (Posicional e Vinculado a Entidades)

- **Atenuação por distância:** linear, com volume 1 no listener e 0 na distância máxima (padrão 25 m).
- **Posição fixa:** `audio.play_at(path, position, options)` dispara um som em coordenadas do mundo.
- **Vinculado a uma entidade:** `audio.play_on(path, entity, options)` (one-shot) e `audio.loop_on(path, entity, options)` (em loop), ideais para motores, tochas ou passos. O som acompanha a entidade enquanto ela se move.
- `options` é uma tabela opcional com `volume` (0..1) e `max_dist` (distância máxima audível).

## 4. Controle por canal

- Cada reprodução retorna um `id` opaco (válido dentro do modo Play) usado para controlar o canal.
- `audio.pause(id)`, `audio.resume(id)` (mantém a posição), `audio.set_volume(id, volume)` e `audio.stop(id)`.
- `audio.stop_all()` interrompe todos os canais de uma vez.
- Durante a pausa global do modo Play (`F6`), o áudio também é pausado e retoma quando o play volta.









Cada componente `Script` de uma entidade executa seu próprio código Lua 5.4 em uma máquina virtual independente. Assim, um arquivo `.lua` não pode colidir acidentalmente com outro, e cada um tem seu próprio ambiente e estado.

## 1. Arquitetura de execução

- Cada `Script` tem sua **própria máquina virtual Lua 5.4**: zero colisões acidentais entre arquivos `.lua`.
- Os scripts rodam apenas no **modo Play** (F5): pressionar Esc (Stop) restaura a cena e destrói as máquinas.

## 2. Fluxo de execução (Ciclo de vida)

- **`start()`**: chamada uma vez quando o modo Play inicia. Ideal para inicializar estado.
- **`update(dt)`**: chamada uma vez por frame. Use para movimento, entrada e lógica de jogo.
- **`fixed_update(dt)`**: chamada por passo fixo de física (1/60 s). Use para física e movimento estável.
- **Eventos:** `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)`, `on_trigger_exit(other)`, `on_message(message, data)`, mais eventos de UI (`on_click`, etc.).

## 3. Variáveis públicas no Inspector

- As variáveis públicas de um script (campos numéricos, booleanos e de string no topo) são detectadas automaticamente e exibidas no Inspector.
- Elas podem ser ajustadas no editor sem tocar no código: por exemplo `velocidad = 5.0` ou `activo = true`.
- As alterações aplicam-se ao vivo durante o modo Play e são registradas no histórico de desfazer/refazer.

## 4. Controle da própria entidade

- Cada script tem acesso a `entity` (sua entidade) e seus componentes: `entity.position`, `entity.rotation`, `entity.scale`, `entity.collider`, `entity.light`, `entity.physics`.
- Também aos namespaces como `physics`, `input`, `audio`, `world`, `time`, `log` e `game`.
- Para o catálogo completo de variáveis e funções, veja os capítulos **Referência de Variáveis** e **Referência de Funções**.









Em muitos motores de jogo, qualquer script pode localizar qualquer objeto da cena e modificar suas variáveis internas sem restrições. A princípio parece conveniente, mas em projetos médios e grandes causa bugs silenciosos, dependências ocultas e código difícil de manter. O Zenith Engine resolve isso na raiz com um modelo de segurança bidirecional baseado no princípio do menor privilégio: todo script começa completamente isolado como uma caixa preta e só permite a comunicação que você autorizar explicitamente.

## 1. O modelo de dupla chave

Para que um Script A (emissor) interaja com um Script B (receptor), duas condições independentes devem valer:

1. **Permissão de saída (`reach` no emissor):** o Script A deve estar autorizado a olhar ou agir fora de si mesmo.
2. **Permissão de entrada (`isolation` no receptor):** o Script B deve abrir sua porta ao nível necessário para essa operação.

Se qualquer lado não conceder permissão, a operação é rejeitada com segurança, sem quebrar a execução do jogo.

## 2. Permissões de entrada: `isolation(0..4)`

A função `isolation(level)` é normalmente declarada dentro de `start()` no script receptor e determina o que outros scripts podem fazer com ele:

| Nível | Nome | O que permite a scripts externos | Uso recomendado |
|---|---|---|---|
| 0 (padrão) | Hermético | Nada: ninguém pode ler suas variáveis, enviar mensagens nem chamar suas funções. | Lógica interna crítica, controladores de jogador, botões de UI que não devem ser alterados. |
| 1 | Somente leitura | Permite ler suas variáveis públicas de fora (`other.life`), mas bloqueia qualquer escrita. | Sensores, marcadores de pontuação, barras de status que outros scripts só precisam consultar. |
| 2 | Mensagens | Permite ler suas variáveis e receber ordens desacopladas via `entity:send(message, data)` em `on_message`. | Portas, inimigos, painéis de UI ou sistemas que reagem a eventos sem expor suas variáveis internas. |
| 3 | Invocação pública | Permite tudo acima mais chamar funções públicas do script diretamente (`other:activate()`), mantendo as escritas diretas de variáveis bloqueadas. | Gerenciadores de áudio, interruptores, sistemas com uma API de métodos controlada. |
| 4 | Aberto (leitura/escrita) | Acesso total: leitura e escrita direta de variáveis, mensagens e chamadas de função. | Ferramentas de depuração, prototipagem rápida ou componentes auxiliares totalmente confiáveis. |

> Se um script não chamar `isolation(...)`, seu nível padrão é sempre `0` (Hermético).

## 3. Permissões de saída: `reach(0..2)`

A função `reach(level)` é declarada no script emissor e define seu alcance em relação ao restante da cena:

| Nível | Nome | Comportamento em relação a outras entidades | Uso recomendado |
|---|---|---|---|
| 0 (padrão) | Local | Só pode operar em sua própria entidade. Qualquer tentativa de acessar scripts externos é negada. | Scripts autônomos (rotação de moeda, plataformas móveis, efeitos visuais). |
| 1 | Respeitoso | Pode localizar entidades (`world.find`), ler scripts, enviar mensagens e chamar funções, sempre respeitando a `isolation` de cada destino. | A grande maioria dos scripts de jogo (jogador, armas, botões de UI, gatilhos). |
| 2 | Soberano | Ignora as restrições de `isolation` dos scripts de destino, com acesso total a qualquer entidade da cena. | Controladores mestres de jogo, cinemáticas ou ferramentas de depuração. |

## 4. Tabela de compatibilidade (emissor vs. receptor)

Esta tabela mostra o que acontece quando um script com `reach` tenta interagir com outro script dependendo de sua `isolation`:

| Ação solicitada pelo emissor | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + qualquer `iso` |
|---|---|---|---|---|---|---|---|
| Obter referência (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Ler variável pública | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Enviar mensagem (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Chamar função pública | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Escrever variável diretamente | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. Exemplos práticos

### Exemplo A: comunicação segura por funções (`isolation(3)` + `reach(1)`)

Um gerenciador de música que permite que outros scripts o interrompam, mas sem deixar que ninguém modifique seu volume interno por acidente:

```lua
-- File: music_manager.lua (attached to the "Music" entity)
isolation(3) -- Allows reading variables, receiving messages and calling public functions

volume = 0.8
local channel_id = nil

function start()
    channel_id = audio.play_loop("assets/audio/theme.ogg", volume)
end

function stop_music()
    if channel_id ~= nil then
        audio.stop(channel_id)
        channel_id = nil
    end
end
```

Um botão de UI pede para interromper a música de forma limpa e controlada:

```lua
-- File: mute_button.lua (attached to a UI Entity)
isolation(0) -- Nobody external can alter this button
reach(1)     -- Can interact with the world respecting permissions

function on_click()
    local entity = world.find("Music")
    if entity ~= nil then
        local music = entity:get_script("music_manager.lua")
        if music ~= nil then
            music:stop_music() -- Allowed because music_manager has isolation(3)
        end
    end
end
```

### Exemplo B: desacoplamento total por mensagens (`isolation(2)`)

Quando você não quer que o emissor sequer conheça o nome do arquivo `.lua` do destino, use `send(message, data)` com `isolation(2)`:

```lua
-- File: door.lua (Receiver)
isolation(2) -- Only accepts reading and messages

function on_message(message, data)
    if message == "open" then
        entity.position.y = entity.position.y + 3.0
        log.info("Door opened by: " .. tostring(data))
    end
end
```

```lua
-- File: lever.lua (Emitter)
reach(1)

function on_trigger(other_entity)
    local door = world.find("MainDoor")
    if door ~= nil then
        door:send("open", "LeverNorth")
    end
end
```

## 6. Boas práticas

- Sempre comece com `isolation(0)` e `reach(0)`: só aumente o nível quando uma interação real precisar.
- Prefira `isolation(2)` ou `isolation(3)` em vez de `isolation(4)`: expor mensagens ou funções em vez de escritas diretas (`isolation(4)`) garante que o próprio script valide qualquer alteração em seu estado interno.
- Reserve `reach(2)` para sistemas globais: use-o apenas em gerenciadores de nível, cinemáticas ou ferramentas de depuração.









No Zenith Engine, as interfaces de usuário seguem exatamente a mesma filosofia do restante do motor: não há tipos rígidos nem widgets prefabricados como "Botão", "Barra de vida" ou "Painel" escondendo código mágico por baixo. Em vez disso, uma interface é construída combinando UI Entities (UI + Transform2D) com um script Lua onde você declara sua aparência visual, seu ancoramento responsivo e seu comportamento em cliques, teclas ou foco.

## 1. Como criar seu primeiro elemento de UI

1. No painel Hierarchy, clique em criar entidade e selecione **UI Entity** (ou adicione os componentes UI e Transform2D a uma entidade vazia).
   - Observação: uma entidade de UI é estritamente 2D e não pode ser misturada com componentes 3D como Mesh, Collider ou Physics.
2. No Inspector (ou arrastando diretamente o Gizmo 2D no Viewport), ajuste sua posição (X, Y), tamanho (Width, Height) e rotação.
3. Anexe um componente Script com um arquivo `.lua` onde você define suas propriedades visuais e eventos.

## 2. Exemplo completo: construir um botão interativo do zero

Para que um retângulo se comporte como um botão que muda de cor no hover e executa uma ação no clique, basta declarar suas propriedades e eventos em Lua:

```lua
isolation(0)
reach(0)

-- 1. Position and size (bidirectionally synced with the 2D Gizmo)
position = { 100.0, 100.0 }
size     = { 220.0, 60.0 }
rotation = 0.0

-- 2. Visual appearance (rounded SDF panel + centered text)
visible = true
enabled = true

-- Colors accept either indexed tables `{ r, g, b, a }` or named tables `{ r = ..., g = ..., b = ..., a = ... }`, values 0..1:
background_color = { 0.14, 0.18, 0.28, 0.95 }
border_color     = { 0.35, 0.55, 0.95, 1.0 }
border_width     = 2.0
corner_radius    = 12.0

text             = "Play"
font_size        = 20
color            = { r = 1, g = 1, b = 1, a = 1 }
alignment        = "center"

-- 3. Interaction events
function on_hover_enter()
    ui.background_color = { r = 0.22, g = 0.30, b = 0.48, a = 0.98 }
end

function on_hover_exit()
    ui.background_color = { 0.14, 0.18, 0.28, 0.95 }
end

function on_click()
    log.info("Button pressed!")
end
```

> Dentro dos handlers de evento (`on_hover_enter`, `on_click`, etc.) use o prefixo `ui.` (`ui.background_color = ...`). No cabeçalho do script (fora de funções) declare-os sem prefixo (`background_color = { ... }`).

> Tanto tabelas indexadas `{ r, g, b, a }` quanto tabelas nomeadas `{ r = ..., g = ..., b = ..., a = ... }` são válidas; canais ausentes usam padrão `0` (ou `1` para `a`).

## 3. Presença: Incidental (HUD) vs Diagética (Mundo 3D)

No componente UI você pode escolher como e onde a interface existe:

- **Incidental (padrão):** interface projetada diretamente na tela (HUD, menus, marcadores de vida, inventário).
  - Permanece ativa e interativa mesmo pausando o mundo 3D com `F6`.
  - Tem prioridade máxima ao receber cliques do mouse.
- **Diagética:** interface projetada como um plano real dentro do mundo 3D (XY, XZ ou ZY), ideal para telas de computador, placas, painéis de controle ou indicadores em objetos.
  - Pode ser filha de uma entidade 3D para acompanhar sua posição no mundo.
  - É ocluída por paredes e objetos 3D, responde a cliques via raycasting 3D e congela junto com o mundo ao pausar com `F6`.

## 4. Camadas, Hierarquia e Recorte (`clip_children`)

- **Camadas (`layer`):** define a ordem macro de desenho e interação (1..∞). Um elemento com `layer = 2` é sempre desenhado por cima e captura cliques antes de um com `layer = 1`. Em camada igual, o que está mais abaixo na Hierarquia vence.
- **Contêineres e recorte (`clip_children = true`):** se você tornar uma UI entity filha de outra e ativar `clip_children = true` no pai, tudo que transborda do retângulo do pai é recortado tanto visualmente quanto para cliques (ideal para listas roláveis).

## 5. Design responsivo (`anchor` e `dock`) e teclado

- **Âncoras (`anchor`):** mantém o elemento fixo a um ponto relativo da janela ou contêiner quando a resolução muda (`"top_left"`, `"top_center"`, `"top_right"`, `"center"`, `"bottom_left"`, `"bottom_right"`, etc.).
- **Encaixe (`dock`):** ajusta automaticamente o elemento a uma borda (`"top"`, `"bottom"`, `"left"`, `"right"`) ou preenche todo o contêiner (`"fill"`).
- **Navegação por teclado:** ative `tab_stop = true` e atribua `tab_index` para percorrer seus controles com Tab / Shift+Tab (disparando `on_focus()` e `on_blur()`) e ativá-los com Enter ou Space (disparando `on_click()`).

## 6. Controles rápidos no Viewport

- **Toggle global "Show UI":** na barra superior do Viewport você pode ocultar ou exibir a pré-visualização de toda a UI enquanto edita a cena 3D.
- **Visibilidade individual (Show in Viewport):** cada componente de UI tem sua própria caixa de seleção para ocultá-lo no editor sem afetar sua aparência durante o jogo.









Este capítulo é o catálogo completo das funções e variáveis que você pode usar nos scripts Lua do Zenith Engine. Cada entrada informa o que faz e um exemplo mínimo de uso.

## Ciclo de vida

| Função | Descrição | Exemplo |
|---|---|---|
| `start()` | Chamada uma vez quando o modo Play inicia. Ideal para inicializar estado. | `function start() isolation(2) end` |
| `on_hover_enter()` | Chamada quando o cursor entra na entidade (UI). | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | Chamada quando o cursor sai da entidade (UI). | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | Chamada quando a entidade é pressionada (UI). | `function on_pressed() log.info("pressed") end` |
| `on_released()` | Chamada quando a entidade é solta (UI). | `function on_released() log.info("released") end` |
| `on_click()` | Chamada quando a entidade é clicada (UI). | `function on_click() log.info("click") end` |
| `on_focus()` | Chamada quando a entidade recebe foco (UI). | `function on_focus() log.info("focus") end` |
| `on_blur()` | Chamada quando a entidade perde o foco (UI). | `function on_blur() log.info("blur") end` |
| `update(dt)` | Chamada uma vez por frame. Use para movimento, entrada e lógica de jogo. | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | Chamada por passo fixo de física (1/60 s). Use para física e movimento estável. | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | Chamada quando um contato sólido começa. | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | Chamada quando um contato sólido termina. | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | Chamada ao entrar em um gatilho. | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | Chamada ao sair de um gatilho. | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | Chamada ao receber `entity:send(message, data)`. | `function on_message(message, data) if message == "open" then ... end end` |

## Segurança

| Função | Descrição | Exemplo |
|---|---|---|
| `isolation(0..4)` | Define o nível de entrada: 0 hermético (padrão), 4 aberto. | `isolation(2)` |
| `reach(0..2)` | Define o nível de saída: 0 não interage, 1 respeita a isolation do destino, 2 ignora. | `reach(1)` |

## Entidade (`entity`)

| Função / propriedade | Descrição | Exemplo |
|---|---|---|
| `entity.position` | Posição da entidade (tabela `{x, y, z}`). | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | Rotação da entidade (tabela `{x, y, z}` em graus). | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | Escala da entidade (tabela `{x, y, z}`). | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | Obtém uma referência a outro script (sujeito a isolation/reach). | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | Envia uma mensagem desacoplada a outra entidade. | `entity:send("open", "Lever")` |

## Física (`physics`)

| Função | Descrição | Exemplo |
|---|---|---|
| `physics.set_velocity(x, y, z)` | Define a velocidade linear. | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | Retorna a velocidade atual. | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | Aplica um impulso instantâneo. | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | Aplica uma força contínua. | `physics.apply_force(0, 0, 10)` |

## Áudio (`audio`)

| Função | Descrição | Exemplo |
|---|---|---|
| `audio.play(path[, volume])` | Reproduz uma vez (2D). | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | Faz loop (2D). | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | Reproduz em uma posição fixa do mundo (3D). | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | Reproduz uma vez vinculado a uma entidade (3D). | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | Faz loop vinculado a uma entidade (3D). | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | Pausa um canal (mantém a posição). | `audio.pause(channel_id)` |
| `audio.resume(id)` | Retoma um canal pausado. | `audio.resume(channel_id)` |
| `audio.stop(id)` | Interrompe um canal. | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | Altera o volume ao vivo (0..1). | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | Interrompe todos os canais. | `audio.stop_all()` |

## Entrada (`input`)

| Função | Descrição | Exemplo |
|---|---|---|
| `input.is_key_down(key)` | A tecla está pressionada agora? Teclas válidas: letras/dígitos únicos (`"w"`, `"a"`, `"1"`), `"space"`, `"shift"`, `"control"`/`"ctrl"`, `"up"`/`"arrowup"`, `"down"`/`"arrowdown"`, `"left"`/`"arrowleft"`, `"right"`/`"arrowright"`, `"enter"`/`"return"`, `"escape"`/`"esc"`, `"tab"`, `"backspace"`. | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | A tecla foi pressionada neste frame? Mesmas teclas válidas de `is_key_down`. | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | Eixo de movimento (-1..1). | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | Deslocamento do mouse desde o último frame. | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | O botão do mouse está pressionado? Botões válidos: `"left"` (padrão), `"right"`, `"middle"`. | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | Trava o cursor no centro da janela (`true`, oculto por padrão) ou o libera (`false`). Ideal para câmeras orbital ou FPS. No editor, pausar com F6 ou parar com Esc libera o cursor automaticamente. | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | Retorna `true` se o cursor estiver capturado. | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | Mostra (`true`) ou oculta (`false`) o ponteiro do sistema explicitamente. | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | Retorna `true` se o ponteiro do sistema estiver visível. | `local vis = input.is_cursor_visible()` |

## Mundo (`world`)

| Função | Descrição | Exemplo |
|---|---|---|
| `world.find(name)` | Localiza uma entidade pelo nome; retorna a entidade ou `nil`. | `local door = world.find("MainDoor")` |

## Variáveis declarativas de UI (declaradas sem o prefixo `ui.` no cabeçalho do script)

Essas variáveis são declaradas no topo do arquivo `.lua` (fora de funções) **sem** o prefixo `ui.`, por exemplo `background_color = { r = 0.14, ... }`. Dentro de funções são lidas/escritas pelo prefixo `ui.`, por exemplo `ui.background_color`. Elas são sincronizadas com o Inspector.

| Variável (cabeçalho) | Acessada em funções | Descrição |
|---|---|---|
| `visible` | `ui.visible` | Mostra/oculta o elemento. |
| `enabled` | `ui.enabled` | Se o elemento recebe entrada. |
| `position` | `ui.position` | Posição `{ x, y }` em pixels. |
| `size` | `ui.size` | Tamanho `{ width, height }` em pixels. |
| `rotation` | `ui.rotation` | Rotação em graus. |
| `layer` | `ui.layer` | Ordem de desenho/interação (1..∞). |
| `clip_children` | `ui.clip_children` | Recorta o overflow dos elementos filhos. |
| `background_color` | `ui.background_color` | Fundo RGBA `{ r, g, b, a }` ou `{ r = ..., g = ..., b = ..., a = ... }`, 0..1. |
| `border_color` | `ui.border_color` | Borda RGBA. |
| `border_width` | `ui.border_width` | Espessura da borda em pixels. |
| `corner_radius` | `ui.corner_radius` | Raio de arredondamento dos cantos em pixels. |
| `text` | `ui.text` | Conteúdo do texto. |
| `font_size` | `ui.font_size` | Tamanho da fonte em pixels. |
| `color` | `ui.color` | Cor do texto RGBA. |
| `alignment` | `ui.alignment` | Alinhamento do texto (`"center"`, `"left"`, `"right"`). |
| `anchor` | `ui.anchor` | Nome do ponto de âncora (`"top_left"`, `"center"`, ...) ou tabela `{ x, y }`. |
| `dock` | `ui.dock` | Borda de encaixe (`"none"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"fill"`). |
| `tab_stop` | `ui.tab_stop` | Se o elemento pode receber foco por Tab. |
| `tab_index` | `ui.tab_index` | Ordem de navegação por Tab. |
| `presence` | `ui.presence` | Presença do elemento de UI (`"Incidental"` HUD ou `"Diegetic"` mundo 3D). |
| `text_key` | `ui.text_key` | Chave de texto localizável. |
| `texture` | `ui.texture` | Caminho da textura. |
| `tint_color` | `ui.tint_color` | Cor de tingimento (r, g, b, a). |

> No cabeçalho do script (fora de funções) declare-os sem o prefixo `ui.`: `background_color = { r = 0.14, ... }`. Dentro dos handlers de evento (`on_hover_enter`, `on_click`, etc.) leia/escreva com o prefixo `ui.`: `ui.background_color = { ... }`. A partir de outra entidade use `entity.ui.background_color`.

## Log (`log`)

| Função | Descrição | Exemplo |
|---|---|---|
| `log.info(text)` | Mensagem informativa. | `log.info("Hello")` |
| `log.warn(text)` | Aviso. | `log.warn("Caution")` |
| `log.error(text)` | Erro. | `log.error("Failure")` |

## Jogo (`game`)

| Função | Descrição | Exemplo |
|---|---|---|
| `game.quit()` | Pede ao editor para parar o modo Play. | `game.quit()` |









Este capítulo é o catálogo completo das variáveis e propriedades que você pode ler e modificar nos scripts Lua do Zenith Engine. Cada entrada informa o que é e um exemplo mínimo de uso.

## Entidade (`entity`)

Vetores (`position`, `rotation`, `scale`) são tabelas Lua `{x, y, z}`; não existe um tipo global `Vec3`. Você pode atribuir a tabela completa ou modificar cada eixo individualmente.

| Variável / propriedade | Descrição | Exemplo |
|---|---|---|
| `entity.name` | Nome da entidade (leitura/escrita). | `entity.name = "Player"` |
| `entity.id` | Identificador único. | `local id = entity.id` |
| `entity.position` | Posição (leitura/escrita). Suporta tabela completa `{x, y, z}` e modificação por eixo. | `entity.position = { x = 0, y = 5, z = 0 }` ou `entity.position.y = 5` |
| `entity.rotation` | Rotação (leitura/escrita). Suporta tabela completa `{x, y, z}` e modificação por eixo. | `entity.rotation = { x = 0, y = 90, z = 0 }` ou `entity.rotation.y = 90` |
| `entity.scale` | Escala (leitura/escrita). Suporta tabela completa `{x, y, z}` e modificação por eixo. | `entity.scale = { x = 2, y = 2, z = 2 }` ou `entity.scale.x = 2` |
| `entity.world_position` | Posição no espaço do mundo (leitura/escrita). Suporta tabela completa `{x, y, z}` e modificação por eixo. | `entity.world_position = { x = 0, y = 5, z = 0 }` ou `entity.world_position.y = 5` |
| `entity.world_rotation` | Rotação no espaço do mundo em graus (leitura/escrita). Suporta tabela completa `{x, y, z}` e modificação por eixo. | `entity.world_rotation = { x = 0, y = 90, z = 0 }` ou `entity.world_rotation.y = 90` |
| `entity.world_scale` | Escala no espaço do mundo (somente leitura). | `local s = entity.world_scale` |
| `entity.forward` | Vetor de direção forward normalizado (somente leitura). | `local f = entity.forward` |
| `entity.right` | Vetor de direção right normalizado (somente leitura). | `local r = entity.right` |
| `entity.up` | Vetor de direção up normalizado (somente leitura). | `local u = entity.up` |
| `entity.collider` | Subtabela do componente Collider (leitura/escrita). | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | Forma de colisão (string). Valores válidos: `"box"`, `"sphere"`, `"capsule"`, `"mesh"`, `"plane"`. | `entity.collider.shape = "box"` |
| `entity.collider.friction` | Coeficiente de atrito (número). | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | Elasticidade (0 = sem quique, 1 = quique perfeito). | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | Se o colisor é um gatilho (detecta sobreposição sem bloquear). | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | Deslocamento local `{ x, y, z }` relativo ao Transform da entidade. | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | Rotação local `[x, y, z]` em graus (Euler, ordem YXZ). | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | Multiplicador de escala local `{ x, y, z }`. | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | Margem vazia ao redor do colisor (metros). Padrão 0,01. | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Subtabela do componente Light. Expõe `color`, `intensity` e `range` (range se aplica a luzes point, spot e area). | `entity.light.intensity = 2.0` |
| `entity.physics` | Subtabela do componente Physics. | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | Tipo de corpo (string). Valores válidos: `"dynamic"`, `"static"`, `"kinematic"`. | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | Massa em kg (mínimo 0,01). | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | Se a gravidade se aplica (booleano). | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | Se outros corpos podem empurrar este (booleano). | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | Trava rotação por eixo `[x, y, z]` (array de booleanos). | `entity.physics.freeze_rotation = { false, true, false }` |

## Tempo (`time`)

| Variável / propriedade | Descrição | Exemplo |
|---|---|---|
| `time.delta` | Delta de frame em segundos. | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Tempo acumulado desde o início do modo Play. | `log.info(tostring(time.elapsed))` |

## Textura (`entity.texture`)

| Variável / propriedade | Descrição | Exemplo |
|---|---|---|
| `entity.texture.wrap_mode` | Modo de mapeamento da textura (string). Valores válidos: `"repeat"` e `"clamp"`. | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | Tiling UV (x, y). | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | Offset UV (x, y). | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | Rotação UV em graus (número). | `entity.texture.uv_rotation = 45` |

Scroll de UV animado em `update(dt)`:

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| Variável / propriedade | Descrição | Exemplo |
|---|---|---|
| `entity.ui.presence` | Presença do elemento de UI (string). Valores válidos: `"Incidental"` (HUD) e `"Diegetic"` (mundo 3D). | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | Texto exibido (string). | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | Chave de texto localizável (string). | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | Caminho da textura (string). | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | Alinhamento do texto (string). | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | Camada de renderização (número). | `entity.ui.layer = 2` |
| `entity.ui.visible` | Visibilidade (booleano). | `entity.ui.visible = true` |
| `entity.ui.enabled` | Habilitado (booleano). | `entity.ui.enabled = false` |
| `entity.ui.background_color` | Cor de fundo (r, g, b, a). | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | Cor da borda (r, g, b, a). | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | Cor de tingimento (r, g, b, a). | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | Cor principal (r, g, b, a). | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | Largura da borda (número). | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | Raio dos cantos (número). | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | Tamanho da fonte (número). | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| Variável / propriedade | Descrição | Exemplo |
|---|---|---|
| `entity.transform2d.position` | Posição 2D (x, y). | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | Tamanho 2D (x, y). | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | Rotação em graus (número). | `entity.transform2d.rotation = 45` |

> As variáveis declarativas de UI (`visible`, `background_color`, `text`, etc.) são declaradas sem o prefixo `entity.ui.` no cabeçalho de um script de UI e estão documentadas no capítulo **Referência de Funções Lua** (`## Variables declarativas de UI`).









Depois que seu jogo funciona no modo Play no editor, transformá-lo em um executável independente para distribuição leva apenas alguns segundos.

## 1. Como exportar seu projeto

1. Abra seu projeto no editor visual (`Zenith.exe`, GameDitor).
2. Na barra superior, vá em **File → Export…**.
3. Escolha uma pasta de destino limpa e confirme a exportação.

**Exportação instantânea:** se você tiver `gn-runtime.exe` ao lado do executável do editor (incluído por padrão nos downloads oficiais), a exportação copia o runtime pré-compilado e empacota suas cenas e assets em menos de um segundo, sem precisar do Rust ou de compiladores instalados na sua máquina.

## 1.1 Configuração do jogo (zen.config)

Clique no **ícone de engrenagem** no editor para abrir o painel de configuração do jogo (`zen.config`):

- **Nome do executável** (`.exe`).
- **Título da janela**.
- **Ícone** (`.ico`).
- **Modo de janela:** `Windowed`, `Maximized`, `BorderlessFullscreen` ou `Fullscreen`.
- **Resolução** e **cena inicial**.

## 1.2 Assistente de exportação

O novo **assistente de exportação** permite que você:

- **Selecione as cenas** a incluir na exportação.
- Escolha o modo de empacotamento:
  - **Pacote binário** (`game.zpak`) — padrão, empacota tudo em um único binário.
  - **Pasta aberta** — mantém `scenes/` e `assets/` como arquivos soltos (útil para mods).

## 1.3 Ferramenta de CLI `zenith`

Uma ferramenta de linha de comando (`zenith`) acompanha o editor para scripting e automação:

- `zenith create` — cria uma nova entidade.
- `zenith move` — move uma entidade.
- `zenith rotate` — rotaciona uma entidade.
- `zenith scale` — escala uma entidade.
- `zenith list` — lista entidades em uma cena.
- `zenith inspect` — inspeciona uma entidade ou componente.

## 2. Estrutura do jogo exportado

Na pasta de destino é gerada uma estrutura limpa, pronta para compactar em `.zip` e compartilhar:

```text
MyGameExported/
├─ MyGame.exe          # Standalone executable based on gn-runtime
├─ game.zenproj        # Game configuration (window title, starting scene)
├─ scenes/
│  └─ main.zen         # Game scenes
└─ assets/
   ├─ models/          # 3D models (.glb / .gltf)
   ├─ textures/        # Textures (.png / .jpg)
   ├─ audio/           # Sounds and music
   └─ scripts/         # Lua scripts of the game
```

## 3. Distribuição e Suporte a Mods

- **Sem dependências externas:** o usuário final só precisa dar duplo clique em `MyGame.exe` em qualquer PC compatível com Vulkan 1.3 (sem instaladores adicionais).
- **Compressão automática de texturas:** as texturas são pré-comprimidas para BC1 (opacas, economia de 8× na VRAM) ou BC3 (transparentes, economia de 4× na VRAM) e empacotadas como `.ztex` dentro de `game.zpak`, de modo que o jogo exportado inicia instantaneamente e usa muito menos memória de vídeo.
- **Amigável a mods:** manter `scenes/` e `assets/` em pastas padrão ao lado do executável permite que a comunidade modifique níveis, texturas ou scripts Lua facilmente se você optar por permitir.
- **Título da janela:** ao exportar, o título da janela do executável assume automaticamente o nome da cena inicial (em vez do nome interno do projeto de desenvolvimento).
- **Interações nativas no `gn-runtime`:** todas as interações de mouse, a UI 2D/3D e a captura de cursor funcionam nativamente no runtime exportado.