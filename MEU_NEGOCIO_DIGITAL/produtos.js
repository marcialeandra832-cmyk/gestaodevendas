// 1. Defina as suas sessões (categorias) aqui
const categorias = [
    { id: 'saude', titulo: 'Saúde & Imunidade', subtitulo: 'Seu corpo blindado na melhor versão' },
    { id: 'treino', titulo: 'Treino & Performance', subtitulo: 'Para maximizar seus resultados' },
    { id: 'beleza', titulo: 'Beleza & Skincare', subtitulo: 'Rotinas de autocuidado diário e pele perfeita' },
    { id: 'casa', titulo: 'Casa & Organização', subtitulo: 'Achados práticos que facilitam a vida' },
    { id: 'diversos', titulo: 'Achadinhos Diversos', subtitulo: 'Ofertas coringas que você vai amar' }
];

// 2. Cadastre seus produtos e aponte o 'categoria_id' para a sessão desejada
const produtos = [
    {
        title: "Vitamina D3 + K2 (MK7)",
        desc: "Kit 2 Potes Zuchetti Nutrition - 120 Cápsulas.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Vitamina+D3", // TROQUE AQUI PELA SUA FOTO
        link: "https://amzn.to/4sUj5F3",
        categoria_id: "saude"
    },
    {
        title: "Pré Treino B.O.P.E",
        desc: "Black Skull Caveira Preta sabor Frutas Vermelhas - 300g.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Pre+Treino",
        link: "https://amzn.to/4mnR0Ub",
        categoria_id: "treino"
    },
    {
        title: "Ômega 3 Melhor Forma",
        desc: "Suplint Ômega 3 EPA 340mg DHA 240mg - 60 Cápsulas.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Omega+3",
        link: "https://amzn.to/4v9Z2El",
        categoria_id: "saude"
    },
    {
        title: "Creatina 100% Pura",
        desc: "Nutrify Creatina Monohidratada Pura - 300g.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Creatina",
        link: "https://amzn.to/4mgfOxm",
        categoria_id: "treino"
    },
    {
        title: "Protetor Solar Facial FPS 70",
        desc: "Ricosol Hipoalergênico, Hidratante e Oil-free - 50g.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Protetor+Solar",
        link: "https://amzn.to/4e0SbXu",
        categoria_id: "beleza"
    },
    {
        title: "Link Suplemento Extra",
        desc: "Coloque uma descrição.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Link+Extra",
        link: "https://amzn.to/4sVnsjn",
        categoria_id: "saude"
    },
    {
        title: "Novo Achadinho 1",
        desc: "Coloque a descrição.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Achado+1",
        link: "https://amzn.to/4dxz1IE",
        categoria_id: "diversos"
    },
    {
        title: "Novo Achadinho 2",
        desc: "Coloque a descrição.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Achado+2",
        link: "https://amzn.to/4sXbZjl",
        categoria_id: "diversos"
    },
    {
        title: "Novo Achadinho 3",
        desc: "Coloque a descrição.",
        imageUrl: "https://placehold.co/400x400/fff/9a644e?text=Achado+3",
        link: "https://amzn.to/4c4l7LC",
        categoria_id: "diversos"
    }
];

function renderCatalog() {
    const mainContainer = document.getElementById('dynamic-catalog');
    mainContainer.innerHTML = '';
    
    categorias.forEach(cat => {
        const produtosCategoria = produtos.filter(p => p.categoria_id === cat.id);
        
        if (produtosCategoria.length > 0) {
            const sectionHeader = document.createElement('div');
            sectionHeader.className = 'section-heading';
            sectionHeader.innerHTML = `
                <h2>${cat.titulo}</h2>
                <span>${cat.subtitulo}</span>
            `;
            
            const listContainer = document.createElement('div');
            listContainer.className = 'products-list';
            listContainer.style.marginBottom = '4.5rem';
            
            produtosCategoria.forEach(prod => {
                const a = document.createElement('a');
                a.href = prod.link;
                a.target = '_blank';
                a.className = 'product-card-lux';
                
                a.innerHTML = `
                    <div class="lux-image-wrapper">
                        <img src="${prod.imageUrl}" alt="${prod.title}" class="lux-image">
                    </div>
                    <div class="lux-info">
                        <h3 class="lux-title">${prod.title}</h3>
                        <p class="lux-desc">${prod.desc}</p>
                    </div>
                `;
                
                listContainer.appendChild(a);
            });
            
            mainContainer.appendChild(sectionHeader);
            mainContainer.appendChild(listContainer);
        }
    });
}

document.addEventListener('DOMContentLoaded', renderCatalog);
