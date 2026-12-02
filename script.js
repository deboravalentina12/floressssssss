const formulario = document.getElementById("formCadastro");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    const mensagem = document.getElementById("mensagem");

    mensagem.style.color = "red";

    
    if (nome === "" || email === "" || senha === "" || confirmarSenha === "") {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    
    if (senha.length < 8) {
        mensagem.textContent = "A senha precisa ter pelo menos 8 caracteres.";
        return;
    }

    
    if (senha !== confirmarSenha) {
        mensagem.textContent = "As senhas não são iguais!";
        return;
    }

    
    const usuario = {
        nome: nome,
        email: email
    };

    
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios.push(usuario);

    
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensagem.style.color = "green";
    mensagem.textContent = "Cadastro realizado com sucesso!";

    formulario.reset();

});