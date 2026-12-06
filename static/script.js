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

        return userData;

    } catch (error) {
        console.error('Greška:', error);
        return null;
    }
}

const loginBtn = document.querySelector('#login-btn');
const passwordInput = document.getElementById('password');

async function handleLogin() {
    const userData = await provjera();

    if (userData !== null) {
        console.log('Podaci korisnika:', userData);
        updateGiftBoxes(userData);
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

function updateGiftBoxes(userData) {
    const giftBoxes = document.querySelectorAll('.gift-box');

    userData.pokloni.forEach((poklon, index) => {
        const gift = giftBoxes[index];

        if (!gift) return;

        if (poklon.status === "otvoren") {
            gift.classList.remove('zatvoren');
            gift.classList.add('otvoren');
            gift.classList.add('selectedGift');

            gift.onclick = () => {
                document.getElementById('gift-message').textContent =
                    userData.poruka;

                modal.showModal();
            };

        } else if (poklon.status === "zatvoren") {
            gift.classList.remove('otvoren');
            gift.classList.remove('selectedGift');
            gift.classList.add('zatvoren');

            gift.onclick = null;
        }
    });
}

const giftBoxes = document.querySelectorAll('.gift-box');

giftBoxes.forEach(gift => {
    gift.addEventListener('mouseenter', () => {
        if (gift.classList.contains('otvoren')) {
            gift.classList.add('your_gift');
        }
    });
});

const modal = document.getElementById('gift-modal');
const closeModal = document.getElementById('close-modal');

closeModal.addEventListener('click', () => {
    modal.close();
});
