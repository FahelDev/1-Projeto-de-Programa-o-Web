// cadastro.js
document.addEventListener("DOMContentLoaded", () => {
  const formCadastro = document.getElementById("formCadastro");

  formCadastro.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("cadEmail").value.trim();
    const senha = document.getElementById("cadSenha").value.trim();
    const confirmar = document.getElementById("cadConfirmar").value.trim();

    // Validação
    if (senha !== confirmar) {
      alert("As senhas não estão parecidas!");
      return;
    }

    const novoUsuario = { nome, email, senha };
    localStorage.setItem("xxl_user", JSON.stringify(novoUsuario));

    alert("Conta criada com sucesso! Redirecionando para o login...");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  });
});
