// ===== FUNCIONALIDADE DE ALTERNÂNCIA DE TEMA =====
const botaoAlternarTema = document.getElementById('botaoAlternarTema');
const elementoHtml = document.documentElement;

// Verificar preferência salva ou usar modo claro como padrão
const temaSalvo = localStorage.getItem('preferenciaTemaUsuario') || 'claro';

// Aplicar tema salvo ao carregar a página
if (temaSalvo === 'escuro') {
    elementoHtml.classList.add('dark');
    botaoAlternarTema.classList.add('alternador-tema--escuro');
}

// Event listener para alternância de tema
botaoAlternarTema.addEventListener('click', () => {
    elementoHtml.classList.toggle('dark');
    botaoAlternarTema.classList.toggle('alternador-tema--escuro');
    
    // Salvar preferência do usuário
    const temaAtual = elementoHtml.classList.contains('dark') ? 'escuro' : 'claro';
    localStorage.setItem('preferenciaTemaUsuario', temaAtual);
});

// ===== NAVEGAÇÃO SUAVE PARA LINKS INTERNOS =====
const linksNavegacao = document.querySelectorAll('a[href^="#"]');

linksNavegacao.forEach(link => {
    link.addEventListener('click', function(evento) {
        evento.preventDefault();
        
        const idDestino = this.getAttribute('href');
        const elementoDestino = document.querySelector(idDestino);
        
        if (elementoDestino) {
            elementoDestino.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const botaoVoltarAoTopo = document.getElementById('botaoVoltarAoTopo');

// Mostrar/esconder botão baseado na posição do scroll
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        botaoVoltarAoTopo.classList.add('visivel');
    } else {
        botaoVoltarAoTopo.classList.remove('visivel');
    }
});

// Funcionalidade de voltar ao topo
botaoVoltarAoTopo.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== DESTACAR LINK ATIVO NA NAVEGAÇÃO =====
const secoes = document.querySelectorAll('section[id]');
const linksNav = document.querySelectorAll('.link-nav');

window.addEventListener('scroll', () => {
    let secaoAtual = '';
    
    // Determinar qual seção está visível
    secoes.forEach(secao => {
        const topoSecao = secao.offsetTop;
        const alturaSecao = secao.clientHeight;
        
        if (window.scrollY >= (topoSecao - 200)) {
            secaoAtual = secao.getAttribute('id');
        }
    });
    
    // Atualizar links de navegação
    linksNav.forEach(link => {
        link.classList.remove('link-nav--ativo');
        
        if (link.getAttribute('href') === `#${secaoAtual}`) {
            link.classList.add('link-nav--ativo');
        }
    });
});

// ===== ANIMAÇÃO DAS BARRAS DE PROGRESSO DAS HABILIDADES =====
const observadorHabilidades = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            const barrasProgresso = entrada.target.querySelectorAll('.preenchimento-progresso-habilidade');
            
            barrasProgresso.forEach(barra => {
                const largura = barra.style.width;
                barra.style.width = '0%';
                
                setTimeout(() => {
                    barra.style.transition = 'width 1.5s ease-in-out';
                    barra.style.width = largura;
                }, 200);
            });
            
            // Parar de observar após animar
            observadorHabilidades.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.5
});

// Observar seção de habilidades
const secaoHabilidades = document.querySelector('.secao-habilidades');
if (secaoHabilidades) {
    observadorHabilidades.observe(secaoHabilidades);
}

// ===== ANIMAÇÃO DE ENTRADA DOS CARTÕES =====
const observadorCartoes = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.style.opacity = '1';
            entrada.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Aplicar animação inicial e observar cartões
const cartoes = document.querySelectorAll('.cartao-elevar-hover');
cartoes.forEach(cartao => {
    cartao.style.opacity = '0';
    cartao.style.transform = 'translateY(30px)';
    cartao.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observadorCartoes.observe(cartao);
});

// ===== VALIDAÇÃO DO FORMULÁRIO DE CONTATO =====
const formularioContato = document.querySelector('.formulario-contato');

if (formularioContato) {
    formularioContato.addEventListener('submit', function(evento) {
        const nome = this.querySelector('input[name="name"]').value.trim();
        const email = this.querySelector('input[name="email"]').value.trim();
        const mensagem = this.querySelector('textarea[name="message"]').value.trim();
        
        if (!nome || !email || !mensagem) {
            evento.preventDefault();
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }
        
        
        // Mostrar feedback visual
        const botao = this.querySelector('.botao-enviar-formulario');
        botao.textContent = 'Enviando...';
        botao.disabled = true;
    });
}

// ===== FUNÇÕES AUXILIARES PARA MENSAGENS =====
function mostrarMensagemSucesso() {
    const mensagem = criarElementoMensagem(
        'Mensagem enviada com sucesso! Entrarei em contato em breve.',
        'sucesso'
    );
    exibirMensagem(mensagem);
}

function mostrarMensagensErro(erros) {
    const textoErros = erros.join('<br>');
    const mensagem = criarElementoMensagem(textoErros, 'erro');
    exibirMensagem(mensagem);
}

function criarElementoMensagem(texto, tipo) {
    const mensagem = document.createElement('div');
    mensagem.innerHTML = texto;
    mensagem.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        color: white;
        font-weight: 600;
        z-index: 1000;
        max-width: 400px;
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${tipo === 'sucesso' 
            ? 'background: linear-gradient(135deg, #10b981, #059669);' 
            : 'background: linear-gradient(135deg, #ef4444, #dc2626);'
        }
    `;
    
    return mensagem;
}

function exibirMensagem(mensagem) {
    document.body.appendChild(mensagem);
    
    // Animar entrada
    setTimeout(() => {
        mensagem.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 5 segundos
    setTimeout(() => {
        mensagem.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (mensagem.parentNode) {
                mensagem.parentNode.removeChild(mensagem);
            }
        }, 300);
    }, 5000);
}

// ===== MENU MOBILE (HAMBURGER) =====
const botaoMenuMobile = document.querySelector('.botao-menu-mobile');
const menuNavegacao = document.querySelector('.menu-navegacao');

if (botaoMenuMobile && menuNavegacao) {
    botaoMenuMobile.addEventListener('click', () => {
        menuNavegacao.classList.toggle('menu-mobile-ativo');
        
        // Alterar ícone do botão
        const icone = botaoMenuMobile.querySelector('i');
        if (menuNavegacao.classList.contains('menu-mobile-ativo')) {
            icone.classList.remove('fa-bars');
            icone.classList.add('fa-times');
        } else {
            icone.classList.remove('fa-times');
            icone.classList.add('fa-bars');
        }
    });
    
    // Fechar menu ao clicar em um link
    const linksMenuMobile = menuNavegacao.querySelectorAll('.link-nav');
    linksMenuMobile.forEach(link => {
        link.addEventListener('click', () => {
            menuNavegacao.classList.remove('menu-mobile-ativo');
            const icone = botaoMenuMobile.querySelector('i');
            icone.classList.remove('fa-times');
            icone.classList.add('fa-bars');
        });
    });
}

// ===== EFEITO PARALLAX SUTIL NO HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const imagemPerfil = document.querySelector('.container-imagem-perfil');
    
    if (imagemPerfil && scrolled < window.innerHeight) {
        const velocidade = scrolled * 0.5;
        imagemPerfil.style.transform = `translateY(${velocidade}px)`;
    }
});

// ===== CONTADOR ANIMADO PARA ESTATÍSTICAS =====
const observadorContadores = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            const numero = entrada.target;
            const valorFinal = parseInt(numero.textContent);
            const duracao = 2000; // 2 segundos
            const incremento = valorFinal / (duracao / 16); // 60 FPS
            
            let valorAtual = 0;
            const timer = setInterval(() => {
                valorAtual += incremento;
                if (valorAtual >= valorFinal) {
                    numero.textContent = valorFinal + '+';
                    clearInterval(timer);
                } else {
                    numero.textContent = Math.floor(valorAtual) + '+';
                }
            }, 16);
            
            observadorContadores.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.5
});

// Observar números das estatísticas
const numerosEstatisticas = document.querySelectorAll('.numero-estatistica');
numerosEstatisticas.forEach(numero => {
    observadorContadores.observe(numero);
});

// ===== LAZY LOADING PARA IMAGENS =====
const observadorImagens = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            const imagem = entrada.target;
            
            if (imagem.dataset.src) {
                imagem.src = imagem.dataset.src;
                imagem.classList.remove('lazy');
                observadorImagens.unobserve(imagem);
            }
        }
    });
});

// Aplicar lazy loading a todas as imagens com data-src
const imagensLazy = document.querySelectorAll('img[data-src]');
imagensLazy.forEach(imagem => {
    imagem.classList.add('lazy');
    observadorImagens.observe(imagem);
});

// ===== DETECÇÃO DE DISPOSITIVO MÓVEL =====
function ehDispositivoMovel() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Aplicar classe específica para mobile
if (ehDispositivoMovel()) {
    document.body.classList.add('dispositivo-movel');
}

// ===== PREVENÇÃO DE SCROLL DURANTE ANIMAÇÕES =====
let animandoScroll = false;

function scrollSuavePersonalizado(destino, duracao = 1000) {
    if (animandoScroll) return;
    
    animandoScroll = true;
    const inicio = window.pageYOffset;
    const distancia = destino - inicio;
    let tempoInicio = null;
    
    function animacao(tempoAtual) {
        if (tempoInicio === null) tempoInicio = tempoAtual;
        const tempoDecorrido = tempoAtual - tempoInicio;
        const progresso = Math.min(tempoDecorrido / duracao, 1);
        
        // Função de easing (ease-in-out)
        const progressoSuave = progresso < 0.5 
            ? 2 * progresso * progresso 
            : -1 + (4 - 2 * progresso) * progresso;
        
        window.scrollTo(0, inicio + distancia * progressoSuave);
        
        if (tempoDecorrido < duracao) {
            requestAnimationFrame(animacao);
        } else {
            animandoScroll = false;
        }
    }
    
    requestAnimationFrame(animacao);
}

// ===== INICIALIZAÇÃO QUANDO DOM ESTIVER PRONTO =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Portfólio da Gisele carregado com sucesso!');
    
    // Adicionar classe de carregamento concluído
    document.body.classList.add('carregado');
    
    // Verificar se há hash na URL e navegar para seção
    if (window.location.hash) {
        setTimeout(() => {
            const elemento = document.querySelector(window.location.hash);
            if (elemento) {
                elemento.scrollIntoView({ behavior: 'smooth' });
            }
        }, 500);
    }
});

// ===== TRATAMENTO DE ERROS GLOBAIS =====
window.addEventListener('error', function(evento) {
    console.error('Erro capturado:', evento.error);
    // Aqui você pode implementar um sistema de relatório de erros
});

// ===== PERFORMANCE E OTIMIZAÇÃO =====
// Debounce para eventos de scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplicar debounce aos eventos de scroll mais pesados
const scrollOtimizado = debounce(() => {
    // Código de scroll otimizado aqui
}, 10);

window.addEventListener('scroll', scrollOtimizado);

// ===== ACESSIBILIDADE =====
// Navegação por teclado
document.addEventListener('keydown', function(evento) {
    // ESC para fechar menu mobile
    if (evento.key === 'Escape') {
        const menuMobile = document.querySelector('.menu-navegacao.menu-mobile-ativo');
        if (menuMobile) {
            menuMobile.classList.remove('menu-mobile-ativo');
            const botao = document.querySelector('.botao-menu-mobile');
            const icone = botao.querySelector('i');
            icone.classList.remove('fa-times');
            icone.classList.add('fa-bars');
        }
    }
});

// ===== ANALYTICS E TRACKING (OPCIONAL) =====
function rastrearEvento(categoria, acao, rotulo) {
    // Implementar tracking de eventos aqui
    console.log(`Evento: ${categoria} - ${acao} - ${rotulo}`);
}

// Rastrear cliques nos botões principais
document.querySelectorAll('.botao--primario').forEach(botao => {
    botao.addEventListener('click', () => {
        rastrearEvento('Botão', 'Clique', 'CTA Principal');
    });
});

// ===== MODO DE DESENVOLVIMENTO =====
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('🔧 Modo de desenvolvimento ativo');
    
    // Adicionar informações de debug
    window.debugPortfolio = {
        tema: () => elementoHtml.classList.contains('dark') ? 'escuro' : 'claro',
        secaoAtual: () => {
            let secaoAtual = '';
            secoes.forEach(secao => {
                const topoSecao = secao.offsetTop;
                if (window.scrollY >= (topoSecao - 200)) {
                    secaoAtual = secao.getAttribute('id');
                }
            });
            return secaoAtual;
        },
        recarregarCSS: () => {
            const linkCSS = document.querySelector('link[href*="estilos.css"]');
            if (linkCSS) {
                linkCSS.href = linkCSS.href.split('?')[0] + '?v=' + Date.now();
            }
        }
    };
}