// Variáveis globais
let currentTab = 'home';
let loadingTimeouts = {};

// Função para mostrar toast
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Função para trocar de aba
function showTab(tabName) {
    // Limpar timeout anterior se existir
    if (loadingTimeouts[tabName]) {
        clearTimeout(loadingTimeouts[tabName]);
    }

    // Remover active dos botões
    document.querySelectorAll('.nav-pill button').forEach(btn => {
        btn.classList.remove('active');
    });

    // Adicionar active no botão clicado
    document.getElementById(tabName + '-btn').classList.add('active');

    // Esconder todas as abas
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Mostrar aba selecionada
    const targetTab = document.getElementById(tabName);
    targetTab.classList.add('active');

    // Mostrar spinner
    const spinner = document.getElementById(`spinner-${tabName}`);
    const content = document.getElementById(`content-${tabName}`);

    spinner.style.display = 'block';
    content.style.display = 'none';

    // Simular carregamento
    loadingTimeouts[tabName] = setTimeout(() => {
        spinner.style.display = 'none';
        content.style.display = 'block';

        // Mostrar toast de acordo com a seção
        const messages = {
            'home': '🏠 Bem-vindo à página inicial!',
            'noticias': '📰 Notícias carregadas com sucesso!',
            'fotos': '📸 Galeria de fotos atualizada!',
            'perfil': '👤 Perfil carregado!',
            'config': '⚙️ Configurações disponíveis!'
        };

        showToast(messages[tabName], 'success');
    }, 1500); // 1.5 segundos de loading

    currentTab = tabName;
}

// Função para alternar configurações
function toggleSetting(toggle) {
    toggle.classList.toggle('active');
    showToast('Configuração alterada!', 'info');
}

// Timer para mostrar hora a cada 10 segundos
function startTimeToast() {
    setInterval(() => {
        const now = new Date();
        const time = now.toLocaleTimeString('pt-BR');
        showToast(`⏰ Hora atual: ${time}`, 'info');
    }, 10000); // 10 segundos
}

// Inicializar quando a página carregar
window.addEventListener('load', () => {
    // Mostrar toast de boas-vindas
    setTimeout(() => {
        showToast('🎉 App carregado com sucesso!', 'success');
    }, 1000);

    // Iniciar timer da hora
    startTimeToast();

    // Carregar conteúdo inicial (home)
    showTab('home');
});

// Prevenir zoom no iOS
document.addEventListener('gesturestart', function (e) {
    e.preventDefault();
});