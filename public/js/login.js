// Define o endereco base da API de login.
const API_URL = 'http://localhost:3000/api/usuarios/login';

// Guarda referencias dos elementos HTML.
const formLogin = document.getElementById('formLogin');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const mensagem = document.getElementById('mensagem');

// Exibe uma mensagem na pagina.
function mostrarMensagem(texto, tipo = 'sucesso') {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

// POST: envia os dados para o Back-end realizar o login.
formLogin.addEventListener('submit', async (evento) => {

    evento.preventDefault(); // Impede o recarregamento da pagina.

    // Monta o objeto com os dados digitados.
    const dadosLogin = {
        email: email.value.trim(),
        senha: senha.value
    };

    try {

        // Envia os dados para a API.
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosLogin)
        });

        // Converte a resposta para JSON.
        const resultado = await resposta.json();

        // Verifica se o login foi realizado.
        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'E-mail ou senha incorretos.');
        }

        // Exibe a mensagem de sucesso.
        mostrarMensagem(resultado.mensagem || 'Login realizado com sucesso!');

        // Redireciona para a pagina principal.
        // Ajustaremos esse caminho conforme a estrutura do projeto.
        window.location.href = 'index.html';

    } catch (erro) {

        // Exibe a mensagem de erro.
        mostrarMensagem(erro.message, 'erro');

    }

});
