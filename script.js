const username = "gustavo962"; // <-- COLOCA SEU USER AQUI (ex: gustavo962)

const avatar = document.querySelector("#avatar");
const nameEl = document.querySelector("#name");
const userEl = document.querySelector("#username");
const reposEl = document.querySelector("#repos");
const followersEl = document.querySelector("#followers");
const followingEl = document.querySelector("#following");
const profileLink = document.querySelector("#profileLink");
const status = document.querySelector("#status");

async function buscarPerfil() {
  status.textContent = "Carregando perfil...";

  try {
    // cache: "no-store" evita pegar resposta antiga
    const response = await fetch(`https://api.github.com/users/${username}`, {
      cache: "no-store",
    });

    // Tratamento de erros mais específico
    if (response.status === 404) {
      throw new Error("Usuário não encontrado (404).");
    }

    if (response.status === 403) {
      throw new Error("Limite da API do GitHub atingido (403). Tente mais tarde.");
    }

    if (!response.ok) {
      throw new Error(`Erro na API do GitHub: ${response.status}`);
    }

    const data = await response.json();

    // Preenche dados
    avatar.src = data.avatar_url || "https://via.placeholder.com/180x180";
    avatar.alt = data.name ? `Foto de ${data.name}` : `Foto de ${data.login}`;

    nameEl.textContent = data.name || data.login || "Sem nome";
    userEl.textContent = `@${data.login || username}`;

    reposEl.textContent = data.public_repos ?? "-";
    followersEl.textContent = data.followers ?? "-";
    followingEl.textContent = data.following ?? "-";

    profileLink.href = data.html_url || "#";
    profileLink.textContent = "Ver no GitHub";

    status.textContent = ""; // limpa erro
  } catch (erro) {
    // Mostra o erro real na tela (bem melhor pra debugar)
    status.textContent = erro.message || "Erro ao carregar dados do GitHub.";
    console.error(erro);
  } finally {
    console.log("Requisição finalizada");
  }
}

buscarPerfil();
