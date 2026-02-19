const username = "ogiansouza"; // pode trocar pelo usuário que quiser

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
        const response = await fetch(`https://api.github.com/users/${username}`);

        if (!response.ok) {
            throw new Error("Usuário não encontrado");
        }

        const data = await response.json();

        avatar.src = data.avatar_url;
        nameEl.textContent = data.name || data.login;
        userEl.textContent = `@${data.login}`;

        reposEl.textContent = data.public_repos;
        followersEl.textContent = data.followers;
        followingEl.textContent = data.following;

        profileLink.href = data.html_url;

        status.textContent = "";
    } catch (erro) {
        status.textContent = "Erro ao carregar dados do GitHub.";
        console.error(erro);
    } finally {
        console.log("Requisição finalizada");
    }
}

buscarPerfil();
