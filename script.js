let users = [];
let currentUser = null;
let failedLoginAttempts = 0;
let loginBlockedUntil = null;

let languages = [
    { id: 'lang_default', name: 'Inglês', acronym: 'EN', isPublic: true }
];
let currentLanguageId = 'lang_default'; 

let cards = [
    {
        id: 'card_default',
        languageId: 'lang_default',
        word: 'Hello',
        meaning: 'A greeting or expression of goodwill',
        translation: 'Olá'
    }
];

const galleryView = document.getElementById('gallery-view');
const creatorView = document.getElementById('creator-view');
const detailView = document.getElementById('detail-view');

const mainGrid = document.getElementById('main-grid');
const galleryTitle = document.getElementById('gallery-title');

const creatorCard = document.getElementById('creator-card');
const detailCard = document.getElementById('detail-card');

const loginView = document.getElementById('login-view');
const registerView = document.getElementById('register-view');
const forgotView = document.getElementById('forgot-view');
const userProfileView = document.getElementById('user-profile-view');

const btnLanguageSelector = document.getElementById('btn-language-selector');
const currentLanguageDisplay = document.getElementById('current-language-display');
const btnUserProfile = document.getElementById('btn-user-profile');
const cardListBody = document.getElementById('card-list-body');

const modalLanguages = document.getElementById('modal-languages');
const modalAddLanguage = document.getElementById('modal-add-language');
const modalAddCard = document.getElementById('modal-add-card');

const languageList = document.getElementById('language-list');

document.getElementById('btn-user-profile').addEventListener('click', showUserProfile);

function hideAllViews() {
    loginView.classList.remove('active');
    registerView.classList.remove('active');
    forgotView.classList.remove('active');
    userProfileView.classList.remove('active');
    galleryView.classList.remove('active');
    creatorView.classList.remove('active');
    detailView.classList.remove('active');
}

function showLogin() {
    hideAllViews();
    loginView.classList.add('active');
}

function showRegister() {
    hideAllViews();
    registerView.classList.add('active');
}

function showForgot() {
    hideAllViews();
    forgotView.classList.add('active');
}

function showUserProfile() {
    hideAllViews();
    document.getElementById('profile-name-display').innerText = `Nome: ${currentUser.name}`;
    document.getElementById('profile-email-display').innerText = `E-mail: ${currentUser.email}`;
    userProfileView.classList.add('active');
}

document.getElementById('btn-login-register').addEventListener('click', showRegister);
document.getElementById('btn-reg-cancel').addEventListener('click', showLogin);
document.getElementById('btn-login-forgot').addEventListener('click', showForgot);
document.getElementById('btn-forgot-cancel').addEventListener('click', showLogin);
document.getElementById('btn-profile-close').addEventListener('click', showGallery);

document.getElementById('btn-forgot-submit').addEventListener('click', () => {
    const userIdentifier = document.getElementById('input-forgot-user').value.trim();
    const keyword = document.getElementById('input-forgot-keyword').value.trim();
    const newPassword = document.getElementById('input-forgot-new-password').value;
    const errorMsg = document.getElementById('forgot-error-msg');

    errorMsg.style.display = 'none';

    const user = users.find(u => u.email === userIdentifier || u.nickname === userIdentifier);

    if (!user || user.keyword !== keyword) {
        errorMsg.innerText = "Usuário ou palavra-chave incorretos.";
        errorMsg.style.display = 'block';
        return;
    }

    if (!validatePassword(newPassword)) {
        errorMsg.innerText = "A nova senha deve ter entre 6 e 12 caracteres.";
        errorMsg.style.display = 'block';
        return;
    }

    user.password = newPassword;
    
    document.getElementById('input-forgot-user').value = '';
    document.getElementById('input-forgot-keyword').value = '';
    document.getElementById('input-forgot-new-password').value = '';
    
    alert("Senha redefinida com sucesso!");
    showLogin();
});

document.getElementById('btn-profile-change-password').addEventListener('click', () => {
    const currentPassword = document.getElementById('input-profile-current-password').value;
    const newPassword = document.getElementById('input-profile-new-password').value;

    if (currentPassword !== currentUser.password) {
        alert("Senha atual incorreta.");
        return;
    }

    if (!validatePassword(newPassword)) {
        alert("A nova senha deve ter entre 6 e 12 caracteres alfanuméricos.");
        return;
    }

    currentUser.password = newPassword;
    alert("Senha alterada com sucesso!");
    
    document.getElementById('input-profile-current-password').value = '';
    document.getElementById('input-profile-new-password').value = '';
});

document.getElementById('btn-profile-logout').addEventListener('click', () => {
    currentUser = null;
    currentLanguageId = 'lang_default';
    showLogin();
});

function validatePassword(password) {
    const regex = /^[a-zA-Z0-9]{6,12}$/;
    return regex.test(password);
}

function validateUserField(userStr) {
    const hasNoSpaces = !/\s/.test(userStr);
    const isEmail = userStr.includes('@');
    const isAlphaNumeric = /^[a-zA-Z0-9]+$/.test(userStr);
    return hasNoSpaces && (isEmail || isAlphaNumeric);
}

document.getElementById('btn-reg-submit').addEventListener('click', () => {
    const email = document.getElementById('input-reg-email').value.trim();
    const nickname = document.getElementById('input-reg-nickname').value.trim();
    const name = document.getElementById('input-reg-name').value.trim();
    const password = document.getElementById('input-reg-password').value;
    const confirm = document.getElementById('input-reg-confirm').value;
    const keyword = document.getElementById('input-reg-keyword').value.trim();

    if (!email || !nickname || !name || !password || !confirm || !keyword) {
        alert("Preencha todos os campos.");
        return;
    }

    if (!email.includes('@')) {
        alert("E-mail inválido.");
        return;
    }

    if (!validateUserField(nickname) || nickname.includes('@')) {
        alert("Apelido deve ser alfanumérico e sem espaços.");
        return;
    }

    if (!validatePassword(password)) {
        alert("A senha deve ter entre 6 e 12 caracteres alfanuméricos.");
        return;
    }

    if (password !== confirm) {
        alert("As senhas não coincidem.");
        return;
    }

    const emailExists = users.some(u => u.email === email);
    if (emailExists) {
        alert("E-mail já cadastrado. Tente logar ou utilize outro e-mail.");
        return;
    }

    const nicknameExists = users.some(u => u.nickname === nickname);
    if (nicknameExists) {
        alert("Apelido já em uso. Utilize outro apelido.");
        return;
    }

    users.push({
        id: 'user_' + Date.now(),
        email,
        nickname,
        name,
        password,
        keyword
    });

    alert("Cadastro concluído com sucesso!");
    showLogin();
});

function handleFailedLogin(errorElement) {
    failedLoginAttempts++;
    if (failedLoginAttempts >= 3) {
        loginBlockedUntil = Date.now() + 3600000;
        errorElement.innerText = "Múltiplas tentativas falhas. Acesso bloqueado por 1 hora.";
    } else {
        errorElement.innerText = "Usuário/senha inválidos. Tente novamente";
    }
    errorElement.style.display = 'block';
}

document.getElementById('btn-login-enter').addEventListener('click', () => {
    const loginErrorMsg = document.getElementById('login-error-msg');
    loginErrorMsg.style.display = 'none';

    if (loginBlockedUntil && Date.now() < loginBlockedUntil) {
        const remaining = Math.ceil((loginBlockedUntil - Date.now()) / 60000);
        loginErrorMsg.innerText = `Tentativas bloqueadas. Tente novamente em ${remaining} minutos.`;
        loginErrorMsg.style.display = 'block';
        return;
    } else if (loginBlockedUntil && Date.now() >= loginBlockedUntil) {
        loginBlockedUntil = null;
        failedLoginAttempts = 0;
    }

    const userIdentifier = document.getElementById('input-login-user').value;
    const passwordStr = document.getElementById('input-login-password').value;

    if (!validateUserField(userIdentifier) || !validatePassword(passwordStr)) {
        handleFailedLogin(loginErrorMsg);
        return;
    }

    const user = users.find(u => u.email === userIdentifier || u.nickname === userIdentifier);

    if (!user || user.password !== passwordStr) {
        handleFailedLogin(loginErrorMsg);
        return;
    }

    failedLoginAttempts = 0;
    loginBlockedUntil = null;
    currentUser = user;
    
    document.getElementById('input-login-user').value = '';
    document.getElementById('input-login-password').value = '';
    
    showGallery(); 
});

function showGallery() {
    hideAllViews();
    galleryView.classList.add('active');
    renderGallery();
}

