import stylesArtigo from '../../src/components/Artigos/Artigo.module.css';
import Projetos from '../../src/components/Artigos/Projetos';
import Conhecimentos from '../../src/components/Artigos/Conhecimentos';
import Desenhos from '../../src/components/Artigos/Desenhos';
import Formacao from '../../src/components/Artigos/Formacao';
import Sobre from '../../src/components/Artigos/Sobre';
import Lixeira from '../../src/components/Artigos/Lixeira';

export const POSTS_DATA = {
    projetos: {
        nome: 'projetos',
        icone: '/img/pasta.png',
        conteudo: <Projetos />,
        isRaiz: true
    },
    conhecimentos: {
        nome: 'conhecimentos',
        icone: '/img/janela.png',
        conteudo: <Conhecimentos />,
        isRaiz: true
    },
    desenhos: {
        nome: 'desenhos',
        icone: '/img/icn/paint.png',
        conteudo: <Desenhos />,
        isRaiz: false
    },
    formacao: {
        nome: 'formacao',
        icone: '/img/doc.png',
        conteudo: <Formacao />,
        isRaiz: true
    },
    contatos: {
        nome: 'contatos',
        icone: '/img/doc.png',
        conteudo: <Sobre />,
        isRaiz: true
    },
    nedankinde: {
        nome: 'nedankinde',
        icone: '/img/dsn/thumbs/nedankinde.webp',
        conteudo: <img src='/img/dsn/nedankinde.png' />,
        isRaiz: false
    },
    mutarelli: {
        nome: 'mutarelli',
        icone: '/img/dsn/thumbs/mutarelli.webp',
        conteudo:
            <a href='https://www.behance.net/gallery/59384263/Quero-ser-Lourenco-Mutarelli'>
                <img src='/img/dsn/mutarelli.jpg' />
            </a>,
        isRaiz: false
    },
    h2: {
        nome: 'h2',
        icone: '/img/dsn/thumbs/h2.webp',
        conteudo: <img src='/img/dsn/h2.jpg' />,
        isRaiz: false
    },
    vikings: {
        nome: 'vikings',
        icone: '/img/dsn/thumbs/vikings.webp',
        conteudo:
            <a href='https://www.deviantart.com/sleiph/art/Vikings-605260538'>
                <img src='/img/dsn/vikings.jpg' />
            </a>,
        isRaiz: false
    },
    daytona: {
        nome: 'daytona',
        icone: '/img/dsn/thumbs/daytona.webp',
        conteudo:
            <a href='https://www.deviantart.com/sleiph/art/Daytona-845558314'>
                <img src='/img/dsn/daytona.png' />
            </a>,
        isRaiz: false
    },
    iguacu: {
        nome: 'iguacu',
        icone: '/img/dsn/thumbs/iguacu.webp',
        conteudo:
            <a href='https://www.artstation.com/artwork/YdaEK'>
                <img src='/img/dsn/iguacu.jpg' />
            </a>,
        isRaiz: false
    },
    lupus: {
        nome: 'lupus',
        icone: '/img/dsn/thumbs/lupus.webp',
        conteudo:
            <a href='https://www.deviantart.com/sleiph/art/Lupus-dei-606614577'>
                <img src='/img/dsn/lupus.jpg' />
            </a>,
        isRaiz: false
    },
    caliban: {
        nome: 'caliban',
        icone: '/img/dsn/thumbs/caliban.webp',
        conteudo:
            <a href='https://www.deviantart.com/sleiph/art/Dreadful-Caliban-482397424'>
                <img src='/img/dsn/caliban.jpg' />
            </a>,
        isRaiz: false
    },
    thomassons: {
        nome: 'thomassons',
        icone: '/img/dsn/thumbs/thomassons.webp',
        conteudo:
            <a href='https://www.deviantart.com/sleiph/art/Thomassons-483662972'>
                <img src='/img/dsn/thomassons.jpg' />
            </a>,
        isRaiz: false
    },
    expressionist: {
        nome: 'expressionist',
        icone: '/img/dsn/thumbs/expressionist.webp',
        conteudo:
            <a href='https://www.deviantart.com/sleiph/art/Expressionist-482396606'>
                <img src='/img/dsn/expressionist.jpg' />
            </a>,
        isRaiz: false
    },
    bitsMarseilles: {
        nome: 'bitsMarseilles',
        icone: '/img//icn/paint.png',
        conteudo:
            <a href='https://dribbble.com/shots/16692392-Paus-de-Marseilles'>
                <img src='https://cdn.dribbble.com/users/1016047/screenshots/16692392/media/75bfc073d531286106202a5159774830.png?compress=1&resize=1200x900' alt='tarot de Marseilles' />
            </a>,
        isRaiz: false
    },
    php: {
        nome: 'php',
        icone: '/img/icn/php.png',
        conteudo: <a href="https://www.reddit.com/r/PHP/comments/1fy71s/why_do_so_many_developers_hate_php/">
            <img src="/img/php.jpeg" alt="meme de php" />
        </a>,
        isRaiz: false
    },
    linkedin: {
        nome: 'linkedin',
        icone: '/img/icn/linkedin.png',
        conteudo: <a href="https://www.rhnossa.com.br/linkedisney-excesso-de-positividade-pode-prejudicar-reputacao-profissional/">
            <img src="/img/linkedisney.jpeg" alt="meme de LinkeDisney" />
        </a>,
        isRaiz: false
    },
    config: {
        nome: 'config',
        icone: '/img/config.png',
        conteudo: <></>,
        isRaiz: true
    },
    pickerbg: {
        nome: 'pickerbg',
        icone: '/img/config.png',
        conteudo: <></>,
        isRaiz: false
    },
    pickerbt: {
        nome: 'pickerbt',
        icone: '/img/config.png',
        conteudo: <></>,
        isRaiz: false
    },
    pickerft: {
        nome: 'pickerft',
        icone: '/img/config.png',
        conteudo: <></>,
        isRaiz: false
    },
    lixeira: {
        nome: 'lixeira',
        icone: '/img/icn/lixeira-cheia.png',
        conteudo: <Lixeira />,
        isRaiz: true
    },
    design: {
        nome: 'design',
        icone: '/img/icn/paint.png',
        conteudo: <div className={stylesArtigo.descricaodiv}>
            <h3>Design impresso e digital</h3>
            <br></br>
            <p>7 anos de experiência desenvolvendo websites, ícones, landingpages e outros produtos digitais. Também livros, jornais, todo tipo de mídia impressa.</p>
        </div>,
        isRaiz: false
    },
    elinduxusEstagiario: {
        nome: 'elinduxusEstagiario',
        icone: '/img/doc.png',
        conteudo: <div className={stylesArtigo.descricaodiv}>
            <a href="https://www.duxus.com.br"><h3>Élin Duxus - Estagiário</h3></a>
            <br></br>
            <p>Manutenção de aplicações Java de risco bancário. Criação de testes, refatoração de código, backend, frontend, banco de dados, tudo que é problema.</p>
        </div>,
        isRaiz: false
    },
    elinduxusProgramador: {
        nome: 'elinduxusProgramador',
        icone: '/img/doc.png',
        conteudo: <div className={stylesArtigo.descricaodiv}>
            <a href="https://www.duxus.com.br"><h3>Élin Duxus - Programador</h3></a>
            <br></br>
            <p>Manutenção de aplicações Java de risco bancário. Debugar o sistema, leitura e criação de arquivos de logs, refatoração de código, backend, frontend, banco de dados, o mesmo que eu fazia como estagiário, mas agora 8 horas por dia.</p>
        </div>,
        isRaiz: false
    },
    elinduxusJunior: {
        nome: 'elinduxusJunior',
        icone: '/img/doc.png',
        conteudo: <div className={stylesArtigo.descricaodiv}>
            <a href="https://www.duxus.com.br"><h3>Élin Duxus - Analista Júnior</h3></a>
            <br></br>
            <p>Desenvolvimento e Manutenção de aplicações Java de risco bancário. Passei a revisar o código de outros desenvolvedores, testar soluções, sugerir melhoras e era também responsável por entregar funcionalidades aos clientes.</p>
        </div>,
        isRaiz: false
    },
    elinduxusPleno: {
        nome: 'elinduxusPleno',
        icone: '/img/doc.png',
        conteudo: <div className={stylesArtigo.descricaodiv}>
            <a href="https://www.duxus.com.br"><h3>Élin Duxus - Analista Pleno</h3></a>
            <br></br>
            <p>Desenvolvimento e Manutenção de aplicações Java de risco ambiental para bancos. Fiquei responsável por uma equipe de desenvolvedores, criava novas tarefas, alinhava entregas com a diretoria e equipes de negócio e infraestrutura, organizava Sprints e coordenava a integração com os outros times de desenvolvimento.</p>
        </div>,
        isRaiz: false
    },
    avataresGmail: {
        nome: 'avataresGmail',
        icone: '/img/doc.png',
        conteudo: <div className={stylesArtigo.descricaodiv}>
            <h3>Avatares do Gmail</h3>
            <br></br>
            <p>tecnologia: C#, .NET Framework</p>
            <a href="https://github.com/sleiph/GmailAvatar"><h3>link pro Github</h3></a>
        </div>,
        isRaiz: false
    },
    miltonio: {
        nome: 'miltonio',
        icone: '/img/doc.png',
        conteudo: <div className={stylesArtigo.descricaodiv}>
            <h3>Milton.io</h3>
            <br></br>
            <p>tecnologia: Kotlin, Android Studio</p>
            <a href="https://github.com/sleiph/Miltonio"><h3>link pro Github</h3></a>
        </div>,
        isRaiz: false
    }
};