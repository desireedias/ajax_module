document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.getElementById('name');
    const usernameElement = document.getElementById('username');
    const avatarElement = document.getElementById('avatar');
    const reposElement = document.getElementById('repos');
    const seguidoresElement = document.getElementById('seguidores');
    const seguindoElement = document.getElementById('seguindo');
    const linkElement = document.getElementById('link');


    fetch('https://api.github.com/users/desireedias')
    .then(function(resposta) {
        return resposta.json();
    })
    .then(function(json) {
        nameElement.innerText = json.name;
        usernameElement.innerText = json.login;
        avatarElement.src = json.avatar_url;
        reposElement.innerText = json.public_repos;
        seguidoresElement.innerText = json.following;
        seguindoElement.innerText = json.followers;
        linkElement.href = json.html_url
    })
})