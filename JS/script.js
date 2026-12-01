document.addEventListener("DOMContentLoaded", () => {
    const btnEnviar = document.querySelector('input[type="submit"]');
    const inputNome = document.getElementById("nome");
    const inputEmail = document.getElementById("email");
    const inputMensagem = document.getElementById("mensagem");
    
    document.querySelector("form").addEventListener("submit", function(event) {
    const jogo = document.getElementById("jogo").value;

    if (jogo === "") {
        event.preventDefault();
        alert("Por favor, selecione um jogo!");
    }
});


    btnEnviar.addEventListener("click", (event) => {
        event.preventDefault();

        const nome = inputNome.value.trim();
        const email = inputEmail.value.trim();
        const mensagem = inputMensagem.value.trim();

        if (!nome || !email || !mensagem) {
            alert("Por favor, preencha todos os campos antes de enviar.");
            return;
        }
        alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi enviada com sucesso.`);
        
        inputNome.value = "";
        inputEmail.value = "";
        inputMensagem.value = "";
    });
});