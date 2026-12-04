let userStatus = [];

async function fetchData() {
    const response = await fetch('../instance/korisnici.json');

    if (!response.ok) {
        throw new Error('Ne mogu dohvatiti korisnike.');
    }

    return await response.json();
}

async function provjera() {
    const password = document.getElementById('password').value;

    if (!password) {
        console.log('Unesi svoj kod!');
        return null;
    }

    try {
        // 1. Dohvati korisnike
        const data = await fetchData();

        console.log("Dohvaćeni podaci:", data);
        console.log("Je li data niz?", Array.isArray(data));
        console.log("Tip podatka:", typeof data);

        // 2. Pronađi korisnika s odgovarajućim kodom
        const user = data.users.find(user => user.password === password);

        if (!user) {
            console.log('Neispravan kod!');
            return null;
        }

        // 3. Dohvati JSON pronađenog korisnika
        const response = await fetch(`../instance/${encodeURIComponent(user.username)}.json`);

        if (!response.ok) {
            throw new Error('Ne mogu dohvatiti poklone.');
        }

        const userData = await response.json();

        // 4. Izdvoji statuse poklona
        userStatus = userData.pokloni.map(poklon => poklon.status);

        // 5. Vrati rezultat
        return userStatus;

    } catch (error) {
        console.error('Greška:', error);
        return null;
    }
}

const loginBtn = document.querySelector('#login-btn');
const passwordInput = document.getElementById('password');

async function handleLogin() {
    const statuses = await provjera();

    if (statuses !== null) {
        console.log('Statusi poklona:', statuses);
    }

    passwordInput.value = '';
}

// Prijava klikom
loginBtn.addEventListener('click', handleLogin);

// Prijava tipkom Enter
passwordInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        handleLogin();
    }
});