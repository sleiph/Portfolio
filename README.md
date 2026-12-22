# Ricardo Gomes

Taí o meu portfólio, feito com Next.js, React.js e Node.js. O que eu tenho a ver com o Windows 98? Nada... eu só pensei nesse tema enquanto estudava o Next e acabei deixando.

Pode ser acessado no [site da Vercel](https://ricardo-gomes.vercel.app/home).

Layout ~copiado~ baseado em um projeto do [Dylan Macnab](https://codepen.io/DylanMacnab/pen/xEEOyZ).

Alguns ícones de [gifCities](https://gifcities.org/).


## Comandos

Pra instalar os pacotes:
```bash
npm install
```

Pra buildar o projeto:
```bash
npm build
```

Pra compilar e rodar:
```bash
npm run dev
```

![Eu em 256x256px](/public/img/eu_16-16.gif)


## Coisas pra fazer

### Correções

- `Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:`


### Melhorias

- se a cor de fundo for clara, texto fica preto
- melhorar o protetor de tela pra ser um [texto 3d](https://www.youtube.com/watch?v=qrqcVjf1nRs)
- adicionar mais protetores de tela
- adicionar grandiente pro picker de cores
- Opção pra escolher um tema (natal, halloween, ...) nas 'config'
- Opção pra escolher um protetor de tela
- Desenhar uns fundos de tela [bem psicodélicos](https://everydaylouie.itch.io/kidpix)
- Botão nas configurações pra mudar a cor dos textos e títulos
- Adaptar os tamanhos das divs pros textos grandes
- redimensionar janelas
- adicionar os subdominios do site como icones
- gerar miniaturas menores para a galeria de desenhos. O componente exibe as imagens em apenas 48 × 46 px, mas carrega os arquivos originais — alguns têm mais de 1,5 MB, como daytona.png. Miniaturas em WebP reduziriam o carregamento da galeria; a versão original poderia abrir quando a pessoa selecionar um desenho.