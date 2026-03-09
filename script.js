// Selecionando os elementos do HTML
const botao = document.getElementById('btnAcao');
const mensagem = document.getElementById('mensagemAcao');

// Lista de frases baseadas nos seus slides [cite: 34, 35]
const dicas = [
    "Reduza o uso de plásticos no seu dia a dia! 🥤",
    "Já pensou em plantar uma árvore hoje? O impacto é gigante! 🌳",
    "Apoie marcas que têm práticas sustentáveis. 🛍️",
    "Reutilize suas garrafas de água. O planeta agradece! 💧",
    "Recicle seu papel! Pequenas ações geram grandes mudanças. 📄"
];

// Função que acontece quando clica no botão
botao.addEventListener('click', function() {
    // Escolhe uma dica aleatória da lista
    const dicaAleatoria = dicas[Math.floor(Math.random() * dicas.length)];
    
    // Mostra a dica na tela
    mensagem.textContent = dicaAleatoria;
    
    // Efeito visual: muda a cor do texto da dica
    mensagem.style.color = "#2e7d32";
    mensagem.style.fontWeight = "bold";
});