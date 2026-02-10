// Aponte para onde seus arquivos PHP estão. 
// Exemplo: se estiverem na mesma pasta do index.html, use apenas o nome do arquivo.
const URL_API = "usuarios.php"; 
const LOGIN_URL = "login.php"; 

function isLoggedIn() {
  return localStorage.getItem("token") !== null;
}

function checkAuth() {
  if (!isLoggedIn()) {
    // Se estiver na página index.html e não logado, manda pro login
    // Ajuste o nome do arquivo se necessário
    if (!window.location.href.includes("login.html")) {
        window.location.href = "login.html";
    }
  }
}

// Verifica login apenas se não estivermos na tela de login
if (!window.location.href.includes("login.html")) {
    window.onload = function () {
        checkAuth();
    };
}

async function cadastrar() {
  const nome = document.getElementById("addUsuario").value;
  const email = document.getElementById("addEmail").value;
  const senha = document.getElementById("addSenha").value;

  if (!nome || !email || !senha) {
    document.getElementById("errorMessage").innerText = "Preencha todos os campos!";
    return;
  }

  try {
    const res = await fetch(URL_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email, senha })
    });
    
    if (!res.ok) throw new Error(`Erro: ${res.status}`);

    document.getElementById("successMessage").innerText = "Usuário cadastrado com sucesso!";
    // Limpar campos
    document.getElementById("addUsuario").value = "";
    document.getElementById("addEmail").value = "";
    document.getElementById("addSenha").value = "";
    show(); // Atualiza a lista se estiver visível
  } catch (err) {
    console.error("Erro ao cadastrar:", err);
    document.getElementById("errorMessage").innerText = "Falha ao cadastrar.";
  }
}

async function edit() {
  if (!isLoggedIn()) {
    alert("Você precisa estar logado!");
    return;
  }

  const id = document.getElementById("editPos").value;
  const name = document.getElementById("editUsuario").value;
  const email = document.getElementById("editEmail").value;
  const senha = document.getElementById("editSenha").value;

  if (!id || (!name && !email && !senha)) {
    alert("Por favor, preencha o ID e pelo menos um campo para editar.");
    return;
  }

  try {
    // ALTERAÇÃO IMPORTANTE: Passando ID via Query String (?id=...) para o PHP
    const response = await fetch(`${URL_API}?id=${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, senha })
    });

    if (!response.ok) throw new Error(`Erro ${response.status}`);
    alert("Usuário editado com sucesso!");
    
    // Limpar campos
    document.getElementById("editPos").value = "";
    document.getElementById("editUsuario").value = "";
    document.getElementById("editEmail").value = "";
    document.getElementById("editSenha").value = "";
    show();
  } catch (error) {
    console.error("Erro ao editar:", error);
    alert("Erro ao editar usuário.");
  }
}

async function delItem() {
  if (!isLoggedIn()) {
    alert("Você precisa estar logado!");
    return;
  }

  const id = document.getElementById("delPos").value;

  if (!id) {
    alert("Por favor, preencha o ID do usuário a ser deletado.");
    return;
  }

  try {
    // ALTERAÇÃO IMPORTANTE: Passando ID via Query String
    const response = await fetch(`${URL_API}?id=${id}`, { method: "DELETE" });
    
    if (!response.ok) throw new Error(`Erro ${response.status}`);
    alert("Usuário deletado com sucesso!");
    
    document.getElementById("delPos").value = "";
    show();
  } catch (error) {
    console.error("Erro ao deletar:", error);
    alert("Erro ao deletar usuário.");
  }
}

async function show() {
  if (!isLoggedIn()) return;

  try {
    const response = await fetch(URL_API);
    if (!response.ok) throw new Error(`Erro ${response.status}`);
    const usuarios = await response.json();

    let lista = "Lista de Usuários:\n\n";
    // Verificando se retornou array, caso contrário pode ser mensagem de erro
    if (Array.isArray(usuarios)) {
        usuarios.forEach(usuario => {
        lista += `ID: ${usuario.id} | Nome: ${usuario.nome} | Email: ${usuario.email}\n\n`;
        });
    } else {
        lista = "Nenhum usuário encontrado ou erro na resposta.";
    }

    document.getElementById("lista").textContent = lista;
  } catch (error) {
    console.error("Erro ao carregar usuários:", error);
    // Não alertar sempre para não travar a tela se falhar ao carregar
  }
}

function goToLogin() {
  window.location.href = "login.html";
}

function logout() {
  localStorage.removeItem("token");
  alert("Logout realizado!");
  window.location.href = "login.html";
}