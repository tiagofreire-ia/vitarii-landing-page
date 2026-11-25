/**
 * Vitarii Toldos e Coberturas — Script Principal
 * Inclui:
 * 1. Rastreamento de Conversão do Google Ads (AW-18548058129) e cliques de WhatsApp
 * 2. Balão interativo do WhatsApp com 8 variações de chamada rotativas a cada visita/atualização
 * 3. Componente Alpine.js do Portfólio / Carrossel
 * 4. Menu Mobile, Navbar Scroll, FAQ Accordion e Modal de Imagens
 */

// ============================================================================
// 1. GOOGLE ADS — RASTREAMENTO DE CONVERSÕES ("Solicitar cotação" & WhatsApp)
// ============================================================================
window.trackWhatsAppConversion = function (url, originLabel) {
    const label = originLabel || 'whatsapp_geral';

    if (typeof window.gtag === 'function') {
        // 1. Dispara evento de conversão direto para a conta principal do cliente (AW-18548058129)
        window.gtag('event', 'conversion', {
            send_to: 'AW-18548058129',
            value: 1.0,
            currency: 'BRL',
            transport_type: 'beacon'
        });

        // Mantém compatibilidade com a tag anterior de produção caso ainda monitore
        window.gtag('event', 'conversion', {
            send_to: 'AW-18500635300/XNojCLup_5QdEKSV5fVE',
            value: 1.0,
            currency: 'BRL',
            transport_type: 'beacon'
        });

        // 2. Eventos semânticos de Solicitação de Cotação e Clique no WhatsApp
        window.gtag('event', 'generate_lead', {
            event_category: 'engagement',
            event_label: label,
            value: 1.0,
            currency: 'BRL',
            transport_type: 'beacon'
        });

        window.gtag('event', 'request_quote', {
            event_category: 'conversion',
            event_label: label,
            destination_url: url || '',
            transport_type: 'beacon'
        });

        window.gtag('event', 'whatsapp_click', {
            event_category: 'contact',
            event_label: label,
            destination_url: url || '',
            transport_type: 'beacon'
        });
    }

    // Permite que o link <a target="_blank"> abra normalmente sem bloqueio de popup
    return true;
};

// Compatibilidade com chamadas legadas gtag_report_conversion(url)
window.gtag_report_conversion = function (url) {
    window.trackWhatsAppConversion(url, 'whatsapp_cta');
    return true;
};

// ============================================================================
// 2. COMPONENTE DO CARROSSEL DE SERVIÇOS (Alpine.js)
// ============================================================================
window.portfolioCarousel = function () {
    return {
        abaAtiva: 'toldos',
        slideAtual: 0,
        loop: null,
        touchStartX: 0,
        touchEndX: 0,

        portfolio: {
            toldos: [
                {
                    img: 'img/toldo1.jpg',
                    titulo: 'Toldo Retrátil de Enrolar',
                    desc: 'Sombra ideal, garantindo conforto e um visual sofisticado para sua área de convivência ao ar livre.'
                },
                {
                    img: 'img/toldo2.jpg',
                    titulo: 'Toldo Retrátil',
                    desc: 'Ideal para áreas gourmet, deixando a circulação livre.'
                },
                {
                    img: 'img/toldo3.jpg',
                    titulo: 'Climatização',
                    desc: 'Controle solar inteligente e privacidade total.'
                },
                {
                    img: 'img/toldo4.jpg',
                    titulo: 'Privacidade',
                    desc: 'Proteção solar eficiente, reduzindo o calor e protegendo móveis, sem bloquear a vista.'
                },
                {
                    img: 'img/toldo5.jpg',
                    titulo: 'Articulado Premium',
                    desc: 'Sistema de braços invisíveis que deixam a área de circulação totalmente livre.'
                },
                {
                    img: 'img/toldo6.jpg',
                    titulo: 'Comerciais',
                    desc: 'Proteção para os clientes, mantendo a fachada livre e o ambiente aconchegante.'
                }
            ],
            coberturas: [
                {
                    img: 'img/cob1.jpg',
                    titulo: 'Cobertura Sombrite',
                    desc: 'Design curvo e pilares laterais que deixam a área de manobra totalmente livre.'
                },
                {
                    img: 'img/cob2.jpg',
                    titulo: 'Cobertura Metálica com Estrutura em Madeira',
                    desc: 'A combinação ideal entre resistência e sofisticação.'
                },
                {
                    img: 'img/cob3.jpg',
                    titulo: 'Estrutura Treliçada',
                    desc: 'Estrutura metálica reforçada com acabamento escuro.'
                },
                {
                    img: 'img/cob4.jpg',
                    titulo: 'Cobertura Metálica Translúcida',
                    desc: 'Cobertura que garante abrigo, sem bloquear a iluminação natural do seu ambiente.'
                }
            ]
        },

        get listaAtual() {
            return this.portfolio[this.abaAtiva];
        },

        proximo() {
            if (this.slideAtual === this.listaAtual.length - 1) {
                this.abaAtiva = this.abaAtiva === 'toldos' ? 'coberturas' : 'toldos';
                this.slideAtual = 0;
            } else {
                this.slideAtual++;
            }
            this.resetTimer();
        },

        anterior() {
            if (this.slideAtual === 0) {
                this.abaAtiva = this.abaAtiva === 'toldos' ? 'coberturas' : 'toldos';
                this.slideAtual = this.listaAtual.length - 1;
            } else {
                this.slideAtual--;
            }
            this.resetTimer();
        },

        mudarAba(novaAba) {
            this.abaAtiva = novaAba;
            this.slideAtual = 0;
            this.resetTimer();
        },

        resetTimer() {
            clearInterval(this.loop);
            this.loop = setInterval(() => {
                this.proximo();
            }, 8000);
        },

        handleSwipe() {
            const threshold = 50;
            if (this.touchStartX - this.touchEndX > threshold) this.proximo();
            if (this.touchEndX - this.touchStartX > threshold) this.anterior();
        }
    };
};

// ============================================================================
// 3. MODAL DE IMAGENS (Escopo Global para chamadas inline onclick)
// ============================================================================
window.abrirModal = function (imageSrc) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    if (!modal || !modalImg) return;

    modalImg.src = imageSrc;
    modal.classList.remove('hidden');

    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modalImg.classList.remove('scale-95');
        modalImg.classList.add('scale-100');
    }, 10);
};

window.fecharModal = function () {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    if (!modal || !modalImg) return;

    modal.classList.add('opacity-0');
    modalImg.classList.remove('scale-100');
    modalImg.classList.add('scale-95');

    setTimeout(() => {
        modal.classList.add('hidden');
        modalImg.src = '';
    }, 300);
};

// ============================================================================
// 4. FAQ ACCORDION
// ============================================================================
window.toggleFaq = function (button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('i');
    const allContents = document.querySelectorAll('.faq-content');
    const allIcons = document.querySelectorAll('.faq-button i');

    allContents.forEach((item, index) => {
        if (item !== content) {
            item.style.maxHeight = null;
            if (allIcons[index]) {
                allIcons[index].style.transform = 'rotate(0deg)';
            }
        }
    });

    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        if (icon) icon.style.transform = 'rotate(0deg)';
    } else {
        content.style.maxHeight = content.scrollHeight + 'px';
        if (icon) icon.style.transform = 'rotate(180deg)';
    }
};

// ============================================================================
// 5. INICIALIZAÇÃO DO DOM (Menu, Scroll, WhatsApp Tooltip 8 Variações e Tracking)
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    // --- 5.1 Menu Mobile ---
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (btn && menu) {
        const icon = btn.querySelector('i');

        function toggleMenu() {
            menu.classList.toggle('open');
            if (menu.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }

        btn.addEventListener('click', toggleMenu);

        mobileLinks.forEach((link) => {
            link.addEventListener('click', () => {
                if (menu.classList.contains('open')) {
                    toggleMenu();
                }
            });
        });
    }

    // --- 5.2 Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    if (navbar) {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                navbar.classList.add('shadow-md', 'py-0');
                navbar.classList.remove('py-2');
            } else {
                navbar.classList.add('py-2');
                navbar.classList.remove('shadow-md', 'py-0');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    // --- 5.3 Fechar Modal com tecla ESC ---
    document.addEventListener('keydown', (event) => {
        const modal = document.getElementById('imageModal');
        if (event.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            window.fecharModal();
        }
    });

    // --- 5.4 Vincular Rastreamento de Conversão a todos os botões de WhatsApp ---
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach((link) => {
        link.addEventListener('click', () => {
            const origin = link.getAttribute('data-conversion-origin') || 'whatsapp_link';
            window.trackWhatsAppConversion(link.href, origin);
        });
    });

    // --- 5.5 Balão Flutuante do WhatsApp com 8 Variações de Chamada ---
    const whatsappMessages = [
        '💬 Olá! Precisa de um orçamento rápido? Fale conosco agora!',
        '☀️ Quer proteger sua área do sol e da chuva? Peça seu orçamento grátis!',
        '📐 Fazemos visita técnica gratuita em todo o DF. Vamos agendar?',
        '🛠️ Seu toldo precisa de reforma ou troca de lona? Fale com um especialista!',
        '⭐ Toldos e coberturas sob medida com garantia. Tire suas dúvidas aqui!',
        '⚡ Atendimento rápido pelo WhatsApp! Clique e solicite sua cotação.',
        '🏡 Valorize seu imóvel ou comércio com a Vitarii. Peça seu orçamento!',
        '👋 Oi! Estamos online. Como podemos ajudar no seu projeto hoje?'
    ];

    const tooltip = document.getElementById('whatsapp-tooltip');
    const tooltipText = document.getElementById('whatsapp-tooltip-text');
    const tooltipClose = document.getElementById('whatsapp-tooltip-close');

    if (tooltip && tooltipText) {
        // Seleciona a próxima variação a cada atualização/visita garantindo que sempre mude
        const STORAGE_KEY = 'vitarii_wpp_msg_index';
        let currentIndex = 0;

        try {
            const lastIndexRaw = localStorage.getItem(STORAGE_KEY);
            if (lastIndexRaw !== null) {
                const lastIndex = parseInt(lastIndexRaw, 10);
                currentIndex = Number.isNaN(lastIndex)
                    ? 0
                    : (lastIndex + 1) % whatsappMessages.length;
            } else {
                currentIndex = Math.floor(Math.random() * whatsappMessages.length);
            }
            localStorage.setItem(STORAGE_KEY, String(currentIndex));
        } catch (e) {
            currentIndex = Math.floor(Math.random() * whatsappMessages.length);
        }

        tooltipText.textContent = whatsappMessages[currentIndex];

        // Exibe o balão suavemente após 1.2s do carregamento
        let isClosedByUser = false;
        setTimeout(() => {
            if (!isClosedByUser) {
                tooltip.classList.remove('hidden-tooltip');
                tooltip.classList.add('visible');
            }
        }, 1200);

        // Alterna automaticamente a mensagem a cada 12 segundos enquanto o usuário navega
        const rotationInterval = setInterval(() => {
            if (isClosedByUser) {
                clearInterval(rotationInterval);
                return;
            }
            tooltip.classList.remove('visible');
            tooltip.classList.add('hidden-tooltip');

            setTimeout(() => {
                if (isClosedByUser) return;
                currentIndex = (currentIndex + 1) % whatsappMessages.length;
                tooltipText.textContent = whatsappMessages[currentIndex];
                try {
                    localStorage.setItem(STORAGE_KEY, String(currentIndex));
                } catch (e) {
                    // ignore storage errors
                }
                tooltip.classList.remove('hidden-tooltip');
                tooltip.classList.add('visible');
            }, 400);
        }, 12000);

        // Botão para fechar o balão
        if (tooltipClose) {
            tooltipClose.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                isClosedByUser = true;
                tooltip.classList.remove('visible');
                tooltip.classList.add('hidden-tooltip');
                clearInterval(rotationInterval);
            });
        }
    }
});
