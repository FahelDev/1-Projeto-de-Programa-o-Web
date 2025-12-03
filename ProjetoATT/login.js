// login.js
document.addEventListener("DOMContentLoaded", () => {
  const formLogin = document.getElementById("formLogin");

  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value.trim();

    const user = JSON.parse(localStorage.getItem("xxl_user"));

    if (user && email === user.email && senha === user.senha) {
      alert("Login efetuado com sucesso!");
      window.location.href = "index.html"; 
    } else {
      alert("E-mail ou senha incorretos!");
    }
  });
});
