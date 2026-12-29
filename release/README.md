# Dragon Ball Legends — O Legado Saiyajin (HTML Independente)

Esta pasta contém a versão completa e autossuficiente do jogo em um único arquivo HTML:

- **`Dragon-Ball-Legends.html`** — jogo completo com motor, mapas, sprites procedurais, retratos, áudio sintetizado (Web Audio), missões, diálogos, cutscenes, combate, chefes, transformações, CSS e JavaScript todos incorporados.

## Como jogar

### Computador (Windows, macOS, Linux)
1. Baixe `Dragon-Ball-Legends.html`.
2. Dê um duplo clique no arquivo para abrir diretamente no navegador (Chrome, Edge, Firefox ou Safari).
3. Não precisa de Node.js, servidor local ou internet.

### Android (Chrome)
1. Baixe `Dragon-Ball-Legends.html` para o aparelho.
2. Abra o arquivo pelo gerenciador de arquivos usando o **Chrome** (ou compartilhe/acesse via link HTTPS, caso publicado).
3. O jogo já inclui controles virtuais por toque responsivos, adaptáveis em opacidade, escala e lado nas configurações do menu.

## Salvamento
- O progresso é salvo automaticamente e nos espaços manuais via `localStorage` do navegador.
- Ao abrir o arquivo localmente (`file://`) em alguns navegadores móveis mais restritivos, o armazenamento pode ficar isolado por arquivo; prefira sempre abrir o mesmo arquivo no mesmo navegador para manter seus saves.

## Como regenerar a partir do código-fonte
A partir da raiz do projeto original (mantido intacto):

```bash
node scripts/build-standalone.mjs
```

Isso recompila o projeto inteiro, otimiza e incorpora as imagens em base64, remove referências externas (como Google Fonts) e gera novamente `release/Dragon-Ball-Legends.html`.
