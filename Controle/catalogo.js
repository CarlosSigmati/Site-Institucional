const produtos = [
    {
        id: 'pc-rx-580',
        nome: 'PC RX 580',
        descricao: 'Computador gamer com processador Intel Xeon e placa de vídeo Radeon RX 580.',
        preco: 3999,
        especificacoes: [
            'Intel Xeon E3-1230 V2 (3,30 GHz)',
            '16 GB DDR3',
            'Armazenamento: consulte as opções SSD de 250 GB, SSD de 1 TB e NVMe M.2 de 512 GB',
            'Radeon RX 580 8 GB',
            'Fonte de 500 W',
            'Windows 10 Pro',
        ],
    },
    {
        id: 'pc-gamer-rtx-4070',
        nome: 'PC Gamer RTX 4070',
        descricao: 'Computador gamer com processador Ryzen 7 e placa de vídeo GeForce RTX 4070.',
        preco: 7999,
        especificacoes: ['AMD Ryzen 7 7800X3D', '32 GB DDR5', 'SSD NVMe de 2 TB', 'GeForce RTX 4070 12 GB'],
    },
    {
        id: 'workstation-pro',
        nome: 'Workstation Pro',
        descricao: 'Estação de trabalho com memória ECC e placa de vídeo RTX A4000.',
        preco: 9999,
        especificacoes: ['Intel Xeon', '64 GB de RAM ECC', 'SSD de 2 TB', 'NVIDIA RTX A4000'],
    },
    {
        id: 'pc-corporativo',
        nome: 'PC Corporativo',
        descricao: 'Computador para rotinas de escritório, com Windows 11 Pro.',
        preco: 2899,
        especificacoes: ['Intel Core i5', '16 GB DDR4', 'SSD de 512 GB', 'Windows 11 Pro'],
    },
];

const telefoneComercial = '5511973698511';
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const listaProdutos = document.getElementById('lista-produtos');

function criarElemento(tag, texto, classe) {
    const elemento = document.createElement(tag);
    elemento.textContent = texto;
    if (classe) elemento.className = classe;
    return elemento;
}

function criarListaEspecificacoes(especificacoes) {
    const lista = document.createElement('ul');
    lista.append(...especificacoes.map(item => criarElemento('li', item)));
    return lista;
}

function normalizarBusca(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();
}

if (listaProdutos) {
    const cards = produtos.map(produto => {
        const card = criarElemento('article', '', 'card');
        const corpo = criarElemento('div', '', 'card-body');
        const detalhes = criarElemento('a', 'Ver detalhes', 'btn');
        detalhes.href = `ProdutoDetalhe.html?produto=${produto.id}`;
        detalhes.setAttribute('aria-label', `Ver detalhes de ${produto.nome}`);
        corpo.append(
            criarElemento('h2', produto.nome),
            criarElemento('p', produto.descricao, 'specs'),
            criarElemento('p', moeda.format(produto.preco), 'preco'),
            detalhes,
        );
        card.append(corpo);
        listaProdutos.append(card);
        return {
            card,
            termos: normalizarBusca([produto.nome, produto.descricao, ...produto.especificacoes].join(' ')),
        };
    });

    const busca = document.getElementById('busca-produto');
    const aviso = document.getElementById('sem-resultados');
    busca.addEventListener('input', () => {
        const palavras = normalizarBusca(busca.value).split(/\s+/);
        for (const { card, termos } of cards) {
            card.hidden = !palavras.every(palavra => termos.includes(palavra));
        }
        aviso.textContent = cards.every(({ card }) => card.hidden) ? 'Nenhum computador encontrado.' : '';
    });
} else {
    const id = new URLSearchParams(window.location.search).get('produto');
    const produto = id === null ? produtos[0] : produtos.find(item => item.id === id);
    const ficha = document.getElementById('ficha-produto');

    if (produto) {
        document.title = `${produto.nome} | SigmaTI Store`;
        const contato = criarElemento('a', 'Consultar pelo WhatsApp', 'botao-whatsapp');
        const mensagem = `Olá! Tenho interesse em: ${produto.nome}. Poderiam confirmar o preço e a disponibilidade?`;
        contato.href = `https://wa.me/${telefoneComercial}?text=${encodeURIComponent(mensagem)}`;
        ficha.append(
            criarElemento('h1', produto.nome),
            criarElemento('p', produto.descricao),
            criarElemento('p', moeda.format(produto.preco), 'preco'),
            criarElemento('h2', 'Especificações técnicas'),
            criarListaEspecificacoes(produto.especificacoes),
            contato,
        );
    } else {
        document.title = 'Produto não encontrado | SigmaTI Store';
        ficha.append(
            criarElemento('h1', 'Produto não encontrado'),
            criarElemento('p', 'Volte ao catálogo para escolher um computador.'),
        );
    }
}
