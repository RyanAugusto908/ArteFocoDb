// Se os arquivos PHP estiverem na mesma pasta do HTML:
const URL_API = "usuarios.php"; 
const LOGIN_URL = "login.php";

// Se estiverem em uma pasta 'api':
// const URL_API = "api/usuarios.php";

// Função para login
async function login() {
  const email = document.getElementById("loginEmail").value;
  const senha = document.getElementById("loginSenha").value;
  
  if (!email || !senha) {
    document.getElementById("errorMessage").textContent = "Por favor, preencha email e senha.";
    return;
  }
  
  try {
    console.log("Tentando login com:", { email, senha }); // Log para depuração
    const response = await fetch(LOGIN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha })
    });
    console.log("Resposta da API:", response.status, response.statusText); // Log da resposta
    if (response.ok) {
      const data = await response.json();
      localStorage.setItem("token", data.token || "logged_in");
      window.location.href = "index.html";
    } else {
      document.getElementById("errorMessage").textContent = "Email ou senha incorretos.";
    }
  } catch (error) {
    console.error("Erro ao fazer login:", error); // Log do erro
    document.getElementById("errorMessage").textContent = "Erro ao fazer login: " + error.message;
  }
}

// Função para ir ao cadastro
function goToCadastro() {
  window.location.href = "cadastro.html";
}