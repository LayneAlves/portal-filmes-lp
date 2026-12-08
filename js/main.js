// CONFIGURAÇÃO DA API (TMDb - The Movie Database)

const IMG_BASE = "https://image.tmdb.org/t/p/w200";
const PAIS = "BR";


// LISTA DE FILMES DA SEÇÃO "ONDE ENCONTRAR"

const filmes = [
    // DESENHOS
    {
        id: 9479,
        ano: 1993,
        titulo: "O FANTÁSTICO MUNDO DE JACK",
        categoria: "desenhos",
        poster: "public/images/jack_esqueleto.png"
    },
    {
        id: 3933,
        ano: 2005,
        titulo: "A NOIVA CADÁVER",
        categoria: "desenhos",
        poster: "public/images/capa_noiva.jpg"
    },
    {
        id: 62214,
        ano: 2012,
        titulo: "FRANKENWEENIE",
        categoria: "desenhos",
        poster: "public/images/frankenweenie.desenho.jpg"
    },
    {
        id: 14836,
        ano: 2009,
        titulo: "CORALINE E O MUNDO SECRETO",
        categoria: "desenhos",
        poster: "public/images/coraline.desenho.jpg"
    },
    {
        id: 9297,
        ano: 2006,
        titulo: "CASA MONSTRO",
        categoria: "desenhos",
        poster: "public/images/casaMonstro.jpg"
    },
    {
        id: 481084,
        ano: 2019,
        titulo: "A FAMÍLIA ADDAMS",
        categoria: "desenhos",
        poster: "public/images/familiaAddamns.jpg"
    },

    // REINOS
    {
        id: 9992,
        ano: 2006,
        titulo: "ARTHUR E OS MINIMOYS",
        categoria: "reinos",
        poster: "public/images/arthur.jpg"
    },
    {
        id: 224141,
        ano: 2014,
        titulo: "CAMINHOS DA FLORESTA",
        categoria: "reinos",
        poster: "public/images/florestaEncantada.jpg"
    },
    {
        id: 1265,
        ano: 2007,
        titulo: "PONTE PARA TERABÍTIA",
        categoria: "reinos",
        poster: "public/images/capa_terabitia.jpg"
    },
    {
        id: 321612,
        ano: 2017,
        titulo: "A BELA E A FERA",
        categoria: "reinos",
        poster: "public/images/belaFera.jpg"
    },
    {
        id: 122917,
        ano: 2014,
        titulo: "O HOBBIT: A BATALHA DOS CINCO EXÉRCITOS",
        categoria: "reinos",
        poster: "public/images/hobbit.jpg"
    },
    {
        id: 426543,
        ano: 2018,
        titulo: "O QUEBRA-NOZES",
        categoria: "reinos",
        poster: "public/images/quebraNozes.jpg"
    },

    // FANTASIA
    {
        id: 283366,
        ano: 2016,
        titulo: "AS CRIANÇAS PECULIARES",
        categoria: "fantasia",
        poster: "public/images/criancas_peculiares.png"
    },
    {
        id: 10439,
        ano: 1993,
        titulo: "ABRACADABRA",
        categoria: "fantasia",
        poster: "public/images/abracadabra.jpg"
    },
    {
        id: 8204,
        ano: 2008,
        titulo: "AS CRÔNICAS DE SPIDERWICK",
        categoria: "fantasia",
        poster: "public/images/spiderwick.mobile.jpg"
    },
    {
        id: 62213,
        ano: 2012,
        titulo: "SOMBRAS DA NOITE",
        categoria: "fantasia",
        poster: "public/images/sombrasNoite.jpg"
    },
    {
        id: 11283,
        ano: 2005,
        titulo: "NANNY MCPHEE: A BABÁ ENCANTADA",
        categoria: "fantasia",
        poster: "public/images/baba.jpg"
    },
    {
        id: 102651,
        ano: 2014,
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


function ativarCatalogo() {
    const secao = document.getElementById("onde-encontrar");
    const grade = secao.querySelector("#grade-filmes");
    const busca = secao.querySelector("#catalogo-busca");
    const contagem = secao.querySelector("#catalogo-contagem");
    const vazio = secao.querySelector("#catalogo-vazio");
    const filtros = [...secao.querySelectorAll(".filtro")];
    const categorias = new Map(filtros.map(botao => [botao.dataset.categoria, botao.textContent]));
    let categoria = "todos";

    const normalizar = texto => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
    grade.innerHTML = filmes.map(filme => `
        <article class="catalogo-card">
            <button type="button" class="catalogo-poster" data-modal-id="${filme.id}" aria-haspopup="dialog" aria-label="Conhecer o filme ${filme.titulo}">
                <img src="${filme.poster}" alt="" loading="lazy">
                <span class="catalogo-acao">Conhecer o filme <span aria-hidden="true">&#8594;</span></span>
            </button>
            <h3 title="${filme.titulo}">${filme.titulo}</h3>
            <p class="catalogo-dados">${filme.ano} <span aria-hidden="true">&middot;</span> ${categorias.get(filme.categoria)}</p>
        </article>`).join("");
    const cards = Array.from(grade.children, (elemento, indice) => ({
        elemento,
        filme: filmes[indice],
        titulo: normalizar(filmes[indice].titulo)
    }));

    function atualizarCatalogo() {
        const termo = normalizar(busca.value);
        let total = 0;
        for (const { elemento, filme, titulo } of cards) {
            const mostrar = (categoria === "todos" || filme.categoria === categoria) && titulo.includes(termo);
            elemento.hidden = !mostrar;
            total += Number(mostrar);
        }
        contagem.textContent = total === 1 ? "1 filme" : `${total} filmes`;
        vazio.hidden = total > 0;
    }

    for (const filtro of filtros) {
        filtro.addEventListener("click", () => {
            categoria = filtro.dataset.categoria;
            for (const botao of filtros) {
                const ativo = botao === filtro;
                botao.classList.toggle("ativo", ativo);
                botao.setAttribute("aria-pressed", String(ativo));
            }
            atualizarCatalogo();
        });
    }
    busca.addEventListener("input", atualizarCatalogo);
    atualizarCatalogo();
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
        const card = botao.closest(".filme, .mundos-card, .catalogo-card");
        const filme = { id: botao.dataset.modalId };
        filmeAtual = filme;
        capa.src = card.querySelector("img").src;
        titulo.textContent = card.querySelector("h3").textContent;
        dados.textContent = card.querySelector(".filme-dados, .mundos-dados, .catalogo-dados").textContent;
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

    document.querySelectorAll(".mais_assistidos .filme-seta, .entre-mundos .mundos-poster, .onde-encontrar .catalogo-poster").forEach(botao => {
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

function ativarCarrossel(id) {
    const trilho = document.getElementById(id);
    if (!trilho) return;

    const anterior = document.querySelector(`[aria-controls="${id}"][data-direcao="-1"]`);
    const proximo = document.querySelector(`[aria-controls="${id}"][data-direcao="1"]`);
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
    ativarCatalogo();
    ativarModalFilmes();
    ativarCarrossel("destaques-filmes");
    ativarCarrossel("mundos-filmes");
});
