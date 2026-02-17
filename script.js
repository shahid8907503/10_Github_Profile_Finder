const APIURL = 'https://api.github.com/users/';

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

// 1. Fetch User Data
async function getUser(username) {
    try {
        const { data } = await fetchData(APIURL + username);
        createUserCard(data);
        getRepos(username);
    } catch(err) {
        if(err == 404) {
            createErrorCard('No profile with this username');
        }
    }
}

// 2. Fetch Repos (Sorted by newest)
async function getRepos(username) {
    try {
        const { data } = await fetchData(APIURL + username + '/repos?sort=created');
        addReposToCard(data);
    } catch(err) {
        createErrorCard('Problem fetching repos');
    }
}

// Helper to simulate axios-like response
async function fetchData(url) {
    const res = await fetch(url);
    if (!res.ok) throw res.status;
    const data = await res.json();
    return { data };
}

// 3. Create the Profile HTML
function createUserCard(user) {
    const userID = user.name || user.login;
    const userBio = user.bio ? `<p>${user.bio}</p>` : '';
    
    const cardHTML = `
    <div class="card">
        <div>
            <img src="${user.avatar_url}" alt="${user.name}" class="avatar">
        </div>
        <div class="user-info">
            <h2>${userID}</h2>
            ${userBio}
            <ul>
                <li>${user.followers} <strong>Followers</strong></li>
                <li>${user.following} <strong>Following</strong></li>
                <li>${user.public_repos} <strong>Repos</strong></li>
            </ul>
            <div id="repos"></div>
        </div>
    </div>
    `;
    main.innerHTML = cardHTML;
}

// 4. Create Error Card
function createErrorCard(msg) {
    const cardHTML = `
        <div class="card">
            <h1>${msg}</h1>
        </div>
    `;
    main.innerHTML = cardHTML;
}

// 5. Add Repos to the Card
function addReposToCard(repos) {
    const reposEl = document.getElementById('repos');

    // Slice to show only top 5 repos
    repos
        .slice(0, 5)
        .forEach(repo => {
            const repoEl = document.createElement('a');
            repoEl.classList.add('repo');
            repoEl.href = repo.html_url;
            repoEl.target = '_blank';
            repoEl.innerText = repo.name;

            reposEl.appendChild(repoEl);
        });
}

// 6. Event Listener
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = search.value;

    if(user) {
        getUser(user);
        search.value = '';
    }
});