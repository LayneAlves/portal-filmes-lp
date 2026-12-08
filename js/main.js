// CONFIGURAÇÃO DA API (TMDb - The Movie Database)

const IMG_BASE = "https://image.tmdb.org/t/p/w200";
const PAIS = "BR";


// LISTA DE FILMES DA SEÇÃO "ONDE ENCONTRAR"

const filmes = [
    // DESENHOS
    {
        id: 9479,
        titulo: "O FANTÁSTICO MUNDO DE JACK",
        categoria: "desenhos",
        poster: "public/images/jack_esqueleto.png"
    },
    {
        id: 3933,
        titulo: "A NOIVA CADÁVER",
        categoria: "desenhos",
        poster: "public/images/capa_noiva.jpg"
    },
    {
        id: 62214,
        titulo: "FRANKENWEENIE",
        categoria: "desenhos",
        poster: "public/images/frankenweenie.desenho.jpg"
    },
    {
        id: 14836,
        titulo: "CORALINE E O MUNDO SECRETO",
        categoria: "desenhos",
        poster: "public/images/coraline.desenho.jpg"
    },
    {
        id: 9297,
        titulo: "CASA MONSTRO",
        categoria: "desenhos",
        poster: "public/images/casaMonstro.jpg"
    },
    {
        id: 481084,
        titulo: "A FAMÍLIA ADDAMS",
        categoria: "desenhos",
        poster: "public/images/familiaAddamns.jpg"
    },

    // REINOS
    {
        id: 9992,
        titulo: "ARTHUR E OS MINIMOYS",
        categoria: "reinos",
        poster: "public/images/arthur.jpg"
    },
    {
        id: 224141,
        titulo: "CAMINHOS DA FLORESTA",
        categoria: "reinos",
        poster: "public/images/florestaEncantada.jpg"
    },
    {
        id: 1265,
        titulo: "PONTE PARA TERABÍTIA",
        categoria: "reinos",
        poster: "public/images/capa_terabitia.jpg"
    },
    {
        id: 321612,
        titulo: "A BELA E A FERA",
        categoria: "reinos",
        poster: "public/images/belaFera.jpg"
    },
    {
        id: 122917,
        titulo: "O HOBBIT: A BATALHA DOS CINCO EXÉRCITOS",
        categoria: "reinos",
        poster: "public/images/hobbit.jpg"
    },
    {
        id: 426543,
        titulo: "O QUEBRA-NOZES",
        categoria: "reinos",
        poster: "public/images/quebraNozes.jpg"
    },

    // FANTASIA
    {
        id: 283366,
        titulo: "AS CRIANÇAS PECULIARES",
        categoria: "fantasia",
        poster: "public/images/criancas_peculiares.png"
    },
    {
        id: 10439,
        titulo: "ABRACADABRA",
        categoria: "fantasia",
        poster: "public/images/abracadabra.jpg"
    },
    {
        id: 8204,
        titulo: "AS CRÔNICAS DE SPIDERWICK",
        categoria: "fantasia",
        poster: "public/images/spiderwick.mobile.jpg"
    },
    {
        id: 62213,
        titulo: "SOMBRAS DA NOITE",
        categoria: "fantasia",
        poster: "public/images/sombrasNoite.jpg"
    },
    {
        id: 11283,
        titulo: "NANNY MCPHEE: A BABÁ ENCANTADA",
        categoria: "fantasia",
        poster: "public/images/baba.jpg"
    },
    {
        id: 102651,
        titulo: "MALEVOLA",
        categoria: "fantasia",
        poster: "public/images/malevola.jpg"
    }
];


async function irParaPlataforma(tmdbId) {
    if (!tmdbId || tmdbId === "0") {
        console.warn("Este elemento ainda não tem um TMDb ID configurado.");
        return;
    }

    try {
        const res = await fetch(`/api/watch-providers/${tmdbId}`);
        if (!res.ok) throw new Error(`Erro na API: ${res.status}`);

        const data = await res.json();
        const linkBR = data.results?.[PAIS]?.link;

        if (linkBR) {
            window.open(linkBR, "_blank", "noopener");
        } else {
            alert("Não encontramos onde assistir esse filme no Brasil no momento.");
        }
    } catch (erro) {
        console.error(`Erro ao buscar link de streaming do filme ${tmdbId}:`, erro);
        alert("Não foi possível abrir a plataforma agora. Tente novamente.");
    }
}

function ativarRedirecionamentoFilmes() {
    document.querySelectorAll("[data-tmdb-id]").forEach(elemento => {
        elemento.addEventListener("click", () => {
            irParaPlataforma(elemento.dataset.tmdbId);
        });
    });
}


// BUSCA AS PLATAFORMAS DE STREAMING DE UM FILME

async function buscarProvedores(tmdbId) {
    if (!tmdbId) return { provedores: [], link: null };

    try {
        const res = await fetch(`/api/watch-providers/${tmdbId}`);

        if (!res.ok) throw new Error(`Erro na API: ${res.status}`);

        const data = await res.json();
        return {
            provedores: data.results?.[PAIS]?.flatrate || [],
            link: data.results?.[PAIS]?.link || null
        };
    } catch (erro) {
        console.error(`Erro ao buscar provedores do filme ${tmdbId}:`, erro);
        return { provedores: [], link: null, erro: true };
    }
}


// MONTA O HTML DE UM CARD

function criarCardHTML(filme, provedores, link) {
    const icones = provedores
        .map(p => {
            const img = `<img src="${IMG_BASE}${p.logo_path}" alt="${p.provider_name}" title="Assistir na ${p.provider_name}">`;
            return link
                ? `<a href="${link}" target="_blank" rel="noopener">${img}</a>`
                : img;
        })
        .join("");

    return `
        <div class="card" data-categoria="${filme.categoria}">
            <div class="frente">
                <img src="${filme.poster}" alt="${filme.titulo}">
                <h3>${filme.titulo}</h3>
            </div>
            <div class="verso">
                <p>DISPONÍVEL EM :</p>
                <section class="icones">
                    ${icones || "<p>Sem streaming disponível</p>"}
                </section>
            </div>
        </div>
    `;
}


// BUSCA TODOS OS FILMES E RENDERIZA A GRADE

async function renderizarFilmes() {
    const container = document.getElementById("grade-filmes");
    if (!container) return;

    const cardsHTML = await Promise.all(
        filmes.map(async filme => {
            const { provedores, link } = await buscarProvedores(filme.id);
            return criarCardHTML(filme, provedores, link);
        })
    );

    container.innerHTML = cardsHTML.join("");
}


// SCROLL SUAVE + DESTAQUE (PULSO) NUM ELEMENTO

// function destacarElemento(elemento) {
//     if (!elemento) return;

//     elemento.scrollIntoView({ behavior: "smooth", block: "center" });

//     // espera o scroll suave terminar antes de pulsar
//     setTimeout(() => {
//         elemento.classList.add("destaque-filme");
//         elemento.addEventListener(
//             "animationend",
//             () => elemento.classList.remove("destaque-filme"),
//             { once: true }
//         );
//     }, 700);
// }

// Cada categoria "aponta" pra um elemento específico da página
// const alvoPorCategoria = {
//     desenhos: () => document.getElementById("capa-noiva"),
//     reinos: () => document.querySelector(".narnia-section"),
//     fantasia: () => document.getElementById("capa-fabrica"),
// };


// FILTRO POR CATEGORIA (botões TODOS/DESENHOS/REINOS/FANTASIA)

function ativarFiltros() {
    const botoes = document.querySelectorAll(".filtro");
    const container = document.getElementById("grade-filmes");

    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            botoes.forEach(b => b.classList.remove("ativo"));
            botao.classList.add("ativo");

            const categoria = botao.dataset.categoria;
            const cards = container.querySelectorAll(".card");

            cards.forEach(card => {
                const mostrar = categoria === "todos" || card.dataset.categoria === categoria;
                card.style.display = mostrar ? "" : "none";
            });

            // const obterAlvo = alvoPorCategoria[categoria];
            // if (obterAlvo) destacarElemento(obterAlvo());
        });
    });
}


// POP-UP DE AVISO INICIAL

function ativarPopUp() {
    const popUp = document.getElementById("popUpOverlay");
    const botaoFechar = document.getElementById("fecharPopUp");

    if (botaoFechar && popUp) {
        botaoFechar.addEventListener("click", () => {
            popUp.classList.add("escondido");
        });
    }
}


async function buscarDetalhesFilme(tmdbId) {
    try {
        const res = await fetch(`/api/movie-details/${tmdbId}`);
        if (!res.ok) throw new Error(`Erro na API: ${res.status}`);
        return await res.json();
    } catch (erro) {
        console.error(`Erro ao buscar detalhes do filme ${tmdbId}:`, erro);
        return null;
    }
}

function ativarModalFilmes() {
    const modal = document.getElementById("modalFilme");
    const capa = modal.querySelector(".modalFilme-poster");
    const titulo = modal.querySelector("#modalFilmeTitulo");
    const dados = modal.querySelector(".modalFilme-dados");
    const sinopse = modal.querySelector(".modalFilme-sinopse");
    const status = modal.querySelector(".modalFilme-status");
    const icones = modal.querySelector(".modalFilme-icones");
    const tentar = modal.querySelector(".modalFilme-tentar");
    const linkTmdb = modal.querySelector(".modalFilme-link");
    let filmeAtual;

    async function carregarDisponibilidade(filme) {
        status.textContent = "Consultando disponibilidade…";
        icones.replaceChildren();
        tentar.hidden = true;

        const { provedores, link, erro } = await buscarProvedores(filme.id);
        if (!modal.open || filmeAtual !== filme) return;

        if (erro) {
            status.textContent = "Não foi possível consultar a disponibilidade agora.";
            tentar.hidden = false;
            return;
        }

        status.textContent = provedores.length
            ? ""
            : "Nenhuma opção por assinatura encontrada no Brasil.";

        for (const provedor of provedores) {
            const logo = document.createElement("img");
            logo.src = IMG_BASE + provedor.logo_path;
            logo.alt = provedor.provider_name;
            logo.title = provedor.provider_name;
            icones.append(logo);
        }

        if (link) {
            const disponibilidade = document.createElement("a");
            disponibilidade.className = "modalFilme-link";
            disponibilidade.href = link;
            disponibilidade.target = "_blank";
            disponibilidade.rel = "noopener noreferrer";
            disponibilidade.textContent = "Ver opções no TMDb";
            icones.append(disponibilidade);
        }
    }

    async function abrirModalFilme(botao) {
        const card = botao.closest(".filme");
        const filme = { id: botao.dataset.modalId };
        filmeAtual = filme;
        capa.src = card.querySelector("img").src;
        titulo.textContent = card.querySelector("h3").textContent;
        dados.textContent = card.querySelector(".filme-dados").textContent;
        sinopse.textContent = "Carregando sinopse…";
        linkTmdb.href = `https://www.themoviedb.org/movie/${filme.id}?language=pt-BR`;

        modal.showModal();
        modal.scrollTop = 0;
        modal.querySelector(".modalFilme-info").scrollTop = 0;
        carregarDisponibilidade(filme);

        const detalhes = await buscarDetalhesFilme(filme.id);
        if (!modal.open || filmeAtual !== filme) return;

        sinopse.textContent = detalhes
            ? detalhes.overview || "Sinopse não disponível."
            : "Não foi possível carregar a sinopse agora.";
    }

    document.querySelectorAll(".mais_assistidos .filme-seta").forEach(botao => {
        botao.addEventListener("click", () => abrirModalFilme(botao));
    });

    tentar.addEventListener("click", () => {
        modal.querySelector(".modalFilme-fechar").focus();
        carregarDisponibilidade(filmeAtual);
    });
    modal.querySelector(".modalFilme-fechar").addEventListener("click", () => modal.close());
    modal.addEventListener("click", evento => {
        if (evento.target !== modal) return;
        const caixa = modal.getBoundingClientRect();
        const fora = evento.clientX < caixa.left || evento.clientX > caixa.right
            || evento.clientY < caixa.top || evento.clientY > caixa.bottom;
        if (fora) modal.close();
    });
}

// ROLAGEM AUTOMÁTICA E 6 BOLINHAS POR BLOCOS (ENTRE MUNDOS - TABLET)

function ativarCarrosselEntreMundos() {
    const container = document.querySelector('.entre-mundos .cards-container');
    if (!container) return;

    // Cria ou reutiliza o container das bolinhas
    let indicadores = container.parentNode.querySelector('.entre-mundos-indicadores');
    if (!indicadores) {
        indicadores = document.createElement('div');
        indicadores.className = 'entre-mundos-indicadores';
        container.parentNode.appendChild(indicadores);
    }
    indicadores.innerHTML = '';

    const totalBolinhas = 6;
    let currentIndex = 0;

    // Cria as bolinhas e já adiciona o evento de clique
    const dots = Array.from({ length: totalBolinhas }, (_, i) => {
        const dot = document.createElement('span');
        if (i === 0) dot.classList.add('ativo');
        
        dot.addEventListener('click', () => irParaBloco(i));
        indicadores.appendChild(dot);
        return dot;
    });

    function irParaBloco(index) {
        currentIndex = index;
        const maxScroll = container.scrollWidth - container.clientWidth;
        
        if (maxScroll > 0) {
            container.scrollTo({
                left: (maxScroll / (totalBolinhas - 1)) * currentIndex,
                behavior: 'smooth'
            });
        }

        dots.forEach((dot, i) => dot.classList.toggle('ativo', i === currentIndex));
    }

    // Rolagem automática a cada 3 segundos (apenas em tablets)
    setInterval(() => {
        if (window.innerWidth >= 768 && window.innerWidth <= 1024) {
            irParaBloco((currentIndex + 1) % totalBolinhas);
        }
    }, 3000);
}

function ativarCarrosselDestaques() {
    const trilho = document.getElementById("destaques-filmes");
    if (!trilho) return;

    const anterior = document.querySelector('.destaques-controles [data-direcao="-1"]');
    const proximo = document.querySelector('.destaques-controles [data-direcao="1"]');
    const [primeiro, segundo] = trilho.children;

    function atualizarControles() {
        anterior.disabled = trilho.scrollLeft <= 1;
        proximo.disabled = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 1;
    }

    function navegar(direcao) {
        const passo = segundo.offsetLeft - primeiro.offsetLeft;
        const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        trilho.scrollBy({ left: direcao * passo, behavior: movimentoReduzido ? "instant" : "smooth" });
    }

    anterior.addEventListener("click", () => navegar(-1));
    proximo.addEventListener("click", () => navegar(1));
    trilho.addEventListener("scroll", atualizarControles, { passive: true });
    new ResizeObserver(atualizarControles).observe(trilho);
    atualizarControles();
}

// INICIALIZAÇÃO

document.addEventListener("DOMContentLoaded", () => {
    ativarPopUp();
    ativarRedirecionamentoFilmes();
    ativarModalFilmes();
    ativarCarrosselDestaques();
    ativarCarrosselEntreMundos();
    renderizarFilmes().then(ativarFiltros);
});
