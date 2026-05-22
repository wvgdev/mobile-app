let users = [
    {
        id: 'user_demo',
        email: 'demo@example.com',
        nickname: 'demo',
        name: 'Aluno',
        password: 'demo123',
        keyword: 'demo'
    }
];

let languages = [
    { id: 'lang_en', name: 'Inglês', acronym: 'EN' }
];

let cards = [
    { id: 'card_1', languageId: 'lang_en', word: 'Hello', meaning: 'Saudação em inglês', translation: 'Olá' }
];

let currentUser = null;
let currentLanguageId = 'lang_en';
let currentIndex = 0;
let isFlipped = false;
let editingCardId = null;

const views = {
    login: document.getElementById('login-view'),
    register: document.getElementById('register-view'),
    main: document.getElementById('main-view')
};

const loginError = document.getElementById('login-error');
const registerError = document.getElementById('register-error');
const addCardError = document.getElementById('add-card-error');

const currentLanguageLabel = document.getElementById('current-language');
const cardWord = document.getElementById('card-word');
const cardMeaning = document.getElementById('card-meaning');
const cardTranslation = document.getElementById('card-translation');
const flashcard = document.getElementById('flashcard');
const cardListModal = document.getElementById('card-list-modal');
const addCardModal = document.getElementById('add-card-modal');
const cardList = document.getElementById('card-list');

const loginIdentifier = document.getElementById('login-identifier');
const loginPassword = document.getElementById('login-password');
const registerName = document.getElementById('register-name');
const registerEmail = document.getElementById('register-email');
const registerNickname = document.getElementById('register-nickname');
const registerPassword = document.getElementById('register-password');
const registerConfirm = document.getElementById('register-confirm');
const newCardWord = document.getElementById('new-card-word');
const newCardMeaning = document.getElementById('new-card-meaning');
const newCardTranslation = document.getElementById('new-card-translation');

const btnLogin = document.getElementById('btn-login');
const btnShowRegister = document.getElementById('btn-show-register');
const btnRegister = document.getElementById('btn-register');
const btnBackLogin = document.getElementById('btn-back-login');
const btnForgot = document.getElementById('btn-forgot');
const btnShowCardList = document.getElementById('btn-show-card-list');
const btnCloseCardList = document.getElementById('btn-close-card-list');
const btnSwitchLanguage = document.getElementById('btn-switch-language');
const languageModal = document.getElementById('language-modal');
const btnCloseLanguage = document.getElementById('btn-close-language');
const languageListEl = document.getElementById('language-list');
const btnLangAdd = document.getElementById('btn-lang-add');
const langNewName = document.getElementById('lang-new-name');
const langNewAcronym = document.getElementById('lang-new-acronym');
const langError = document.getElementById('lang-error');
const btnOpenAddCard = document.getElementById('btn-open-add-card');
const btnCloseAddCard = document.getElementById('btn-close-add-card');
const btnSaveCard = document.getElementById('btn-save-card');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnRandom = document.getElementById('btn-random');
const btnAvatar = document.getElementById('btn-avatar');
const addCardTitle = document.getElementById('add-card-title');
const avatarInitials = document.getElementById('avatar-initials');
const profileModal = document.getElementById('profile-modal');
const btnCloseProfile = document.getElementById('btn-close-profile');
const profileName = document.getElementById('profile-name');
const profileEmail = document.getElementById('profile-email');
const btnTogglePassword = document.getElementById('btn-toggle-password');
const passwordSection = document.getElementById('password-section');
const profileCurrentPassword = document.getElementById('profile-current-password');
const profileNewPassword = document.getElementById('profile-new-password');
const profileConfirmPassword = document.getElementById('profile-confirm-password');
const profileError = document.getElementById('profile-error');
const btnSavePassword = document.getElementById('btn-save-password');
const btnLogout = document.getElementById('btn-logout');

btnLogin.addEventListener('click', login);
btnShowRegister.addEventListener('click', () => showView('register'));
btnBackLogin.addEventListener('click', () => showView('login'));
btnForgot.addEventListener('click', openForgotModal);
btnForgot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openForgotModal();
    }
});
btnRegister.addEventListener('click', register);
btnShowCardList.addEventListener('click', openCardList);
btnCloseCardList.addEventListener('click', closeCardList);
btnSwitchLanguage.addEventListener('click', openLanguageManager);
btnCloseLanguage.addEventListener('click', closeLanguageManager);
btnLangAdd.addEventListener('click', addLanguage);
btnOpenAddCard.addEventListener('click', () => openAddCard());
btnCloseAddCard.addEventListener('click', closeAddCard);
btnSaveCard.addEventListener('click', saveCard);
btnPrev.addEventListener('click', showPreviousCard);
btnNext.addEventListener('click', showNextCard);
btnRandom.addEventListener('click', showRandomCard);
btnAvatar.addEventListener('click', openProfileModal);
btnCloseProfile.addEventListener('click', closeProfileModal);
btnTogglePassword.addEventListener('click', togglePasswordSection);
btnSavePassword.addEventListener('click', saveNewPassword);
btnLogout.addEventListener('click', logout);
flashcard.addEventListener('click', toggleFlip);

function showView(viewName) {
    Object.values(views).forEach(view => view.classList.remove('active'));
    views[viewName].classList.add('active');
    if (viewName === 'main') {
        updateAvatarInitials();
        renderMain();
        renderCardList();
    }
}

function openProfileModal() {
    if (!currentUser) return;
    profileName.textContent = currentUser.name;
    profileEmail.textContent = currentUser.email;
    profileError.textContent = '';
    profileCurrentPassword.value = '';
    profileNewPassword.value = '';
    profileConfirmPassword.value = '';
    passwordSection.classList.add('hidden');
    profileModal.classList.remove('hidden');
}

function closeProfileModal() {
    profileModal.classList.add('hidden');
}

function openForgotModal() {
    const forgotModal = document.getElementById('forgot-modal');
    const forgotEmail = document.getElementById('forgot-email');
    const forgotError = document.getElementById('forgot-error');
    const forgotStepEmail = document.getElementById('forgot-step-email');
    const forgotStepReset = document.getElementById('forgot-step-reset');

    forgotEmail.value = '';
    forgotError.textContent = '';
    forgotStepEmail.classList.remove('hidden');
    forgotStepReset.classList.add('hidden');
    forgotModal.classList.remove('hidden');
}
function openLanguageManager() {
    langError.textContent = '';
    langNewName.value = '';
    langNewAcronym.value = '';
    renderLanguageList();
    languageModal.classList.remove('hidden');
}

function closeLanguageManager() {
    languageModal.classList.add('hidden');
}

function renderLanguageList() {
    languageListEl.innerHTML = '';
    if (!languages.length) {
        languageListEl.innerHTML = '<p class="card-list-item">Nenhum idioma cadastrado.</p>';
        return;
    }
    languages.forEach(lang => {
        const item = document.createElement('div');
        item.className = 'card-list-item';

        const textBlock = document.createElement('div');
        textBlock.innerHTML = `<strong>${lang.name}</strong> <span style="color:var(--muted);">${lang.acronym}</span>`;
        textBlock.style.cursor = 'pointer';
        textBlock.addEventListener('click', () => {
            currentLanguageId = lang.id;
            renderMain();
            closeLanguageManager();
        });

        const actions = document.createElement('div');
        actions.className = 'card-item-actions';

        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.className = 'small-btn edit-btn';
        editButton.textContent = 'Editar';
        editButton.addEventListener('click', event => {
            event.stopPropagation();
            startEditLanguage(lang.id);
        });

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'small-btn delete-btn';
        deleteButton.textContent = 'Excluir';
        deleteButton.addEventListener('click', event => {
            event.stopPropagation();
            if (window.confirm('Deseja realmente excluir este idioma?')) {
                deleteLanguage(lang.id);
            }
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
        item.appendChild(textBlock);
        item.appendChild(actions);
        languageListEl.appendChild(item);
    });
}

let _editingLangId = null;
function startEditLanguage(langId) {
    const lang = languages.find(l => l.id === langId);
    if (!lang) return;
    langNewName.value = lang.name;
    langNewAcronym.value = lang.acronym;
    _editingLangId = langId;
    langError.textContent = 'Modo edição: altere e clique em "Adicionar idioma" para salvar.';
}

function addLanguage() {
    const name = langNewName.value.trim();
    const acronym = langNewAcronym.value.trim().toUpperCase();
    langError.textContent = '';
    if (!name || !acronym) {
        langError.textContent = 'Preencha nome e sigla.';
        return;
    }
    if (_editingLangId) {
        const lang = languages.find(l => l.id === _editingLangId);
        if (lang) {
            lang.name = name;
            lang.acronym = acronym;
        }
        _editingLangId = null;
        langError.textContent = '';
        langNewName.value = '';
        langNewAcronym.value = '';
        renderLanguageList();
        return;
    }
    const id = 'lang_' + Date.now();
    languages.push({ id, name, acronym });
    langNewName.value = '';
    langNewAcronym.value = '';
    renderLanguageList();
}

function deleteLanguage(langId) {
    languages = languages.filter(l => l.id !== langId);
    if (currentLanguageId === langId) {
        currentLanguageId = languages.length ? languages[0].id : null;
    }
    renderLanguageList();
    renderMain();
}

function closeForgotModal() {
    document.getElementById('forgot-modal').classList.add('hidden');
}

document.getElementById('btn-close-forgot').addEventListener('click', closeForgotModal);
document.getElementById('btn-forgot-send').addEventListener('click', verifyForgotEmail);
document.getElementById('btn-forgot-reset').addEventListener('click', resetForgotPassword);

let _forgotUserId = null;

function verifyForgotEmail() {
    const email = document.getElementById('forgot-email').value.trim();
    const forgotError = document.getElementById('forgot-error');
    const forgotStepEmail = document.getElementById('forgot-step-email');
    const forgotStepReset = document.getElementById('forgot-step-reset');
    const forgotResetError = document.getElementById('forgot-reset-error');

    forgotError.textContent = '';
    forgotResetError.textContent = '';
    if (!email) {
        forgotError.textContent = 'Informe o e-mail.';
        return;
    }
    if (!email.includes('@')) {
        forgotError.textContent = 'E-mail inválido.';
        return;
    }

    const user = users.find(u => u.email === email);
    if (!user) {
        forgotError.textContent = 'E-mail não cadastrado.';
        return;
    }

    // E-mail existe: mostrar formulário para redefinir senha
    _forgotUserId = user.id;
    forgotStepEmail.classList.add('hidden');
    forgotStepReset.classList.remove('hidden');
}

function resetForgotPassword() {
    const newPassword = document.getElementById('forgot-new-password').value;
    const confirm = document.getElementById('forgot-confirm-password').value;
    const forgotResetError = document.getElementById('forgot-reset-error');

    forgotResetError.textContent = '';
    if (!newPassword || !confirm) {
        forgotResetError.textContent = 'Preencha todos os campos.';
        return;
    }
    if (newPassword.length < 6 || newPassword.length > 12) {
        forgotResetError.textContent = 'Senha deve ter entre 6 e 12 caracteres.';
        return;
    }
    if (newPassword !== confirm) {
        forgotResetError.textContent = 'As senhas não coincidem.';
        return;
    }
    const user = users.find(u => u.id === _forgotUserId);
    if (!user) {
        forgotResetError.textContent = 'Erro interno. Tente novamente.';
        return;
    }
    user.password = newPassword;
    alert('Senha redefinida com sucesso! Agora faça login.');
    _forgotUserId = null;
    closeForgotModal();
}

function togglePasswordSection() {
    passwordSection.classList.toggle('hidden');
    profileError.textContent = '';
}

function saveNewPassword() {
    profileError.textContent = '';
    const currentPassword = profileCurrentPassword.value;
    const newPassword = profileNewPassword.value;
    const confirmPassword = profileConfirmPassword.value;

    if (!currentPassword || !newPassword || !confirmPassword) {
        profileError.textContent = 'Preencha todos os campos de senha.';
        return;
    }
    if (currentPassword !== currentUser.password) {
        profileError.textContent = 'Senha atual incorreta.';
        return;
    }
    if (newPassword.length < 6 || newPassword.length > 12) {
        profileError.textContent = 'Senha deve ter entre 6 e 12 caracteres.';
        return;
    }
    if (newPassword !== confirmPassword) {
        profileError.textContent = 'As senhas não coincidem.';
        return;
    }

    currentUser.password = newPassword;
    profileError.textContent = '';
    alert('Senha alterada com sucesso!');
    profileCurrentPassword.value = '';
    profileNewPassword.value = '';
    profileConfirmPassword.value = '';
    passwordSection.classList.add('hidden');
}

function logout() {
    currentUser = null;
    closeProfileModal();
    showView('login');
}

function updateAvatarInitials() {
    if (!currentUser) {
        avatarInitials.textContent = 'AB';
        return;
    }
    const names = currentUser.name.trim().split(' ');
    const initials = names.length > 1 ? `${names[0][0]}${names[names.length - 1][0]}` : names[0][0];
    avatarInitials.textContent = initials.toUpperCase();
}

function login() {
    loginError.textContent = '';
    const identifier = loginIdentifier.value.trim();
    const password = loginPassword.value;

    if (!identifier || !password) {
        loginError.textContent = 'Preencha usuário e senha.';
        return;
    }

    const user = users.find(u => u.email === identifier || u.nickname === identifier);
    if (!user || user.password !== password) {
        loginError.textContent = 'Usuário ou senha incorretos.';
        return;
    }

    currentUser = user;
    loginIdentifier.value = '';
    loginPassword.value = '';
    showView('main');
}

function register() {
    registerError.textContent = '';
    const name = registerName.value.trim();
    const email = registerEmail.value.trim();
    const nickname = registerNickname.value.trim();
    const password = registerPassword.value;
    const confirm = registerConfirm.value;

    if (!name || !email || !nickname || !password || !confirm) {
        registerError.textContent = 'Preencha todos os campos.';
        return;
    }
    if (!email.includes('@')) {
        registerError.textContent = 'E-mail inválido.';
        return;
    }
    if (password.length < 6 || password.length > 12) {
        registerError.textContent = 'Senha deve ter entre 6 e 12 caracteres.';
        return;
    }
    if (password !== confirm) {
        registerError.textContent = 'As senhas não coincidem.';
        return;
    }
    if (users.some(u => u.email === email || u.nickname === nickname)) {
        registerError.textContent = 'E-mail ou apelido já em uso.';
        return;
    }

    users.push({
        id: 'user_' + Date.now(),
        email,
        nickname,
        name,
        password,
        keyword: ''
    });

    alert('Cadastro concluído com sucesso! Agora faça login.');
    registerName.value = '';
    registerEmail.value = '';
    registerNickname.value = '';
    registerPassword.value = '';
    registerConfirm.value = '';
    showView('login');
}

function renderMain() {
    const language = languages.find(lang => lang.id === currentLanguageId);
    currentLanguageLabel.textContent = language.name;
    const languageCards = cards.filter(card => card.languageId === currentLanguageId);
    isFlipped = false;
    flashcard.classList.remove('flipped');

    if (languageCards.length === 0) {
        cardWord.textContent = 'Nenhum card ainda';
        cardMeaning.textContent = 'Adicione um novo item.';
        cardTranslation.textContent = '';
        return;
    }
    if (currentIndex >= languageCards.length) {
        currentIndex = 0;
    }
    const card = languageCards[currentIndex];
    cardWord.textContent = card.word;
    cardMeaning.textContent = card.meaning || 'Sem significado cadastrado';
    cardTranslation.textContent = card.translation;
}

function toggleFlip() {
    const languageCards = cards.filter(card => card.languageId === currentLanguageId);
    if (!languageCards.length) return;
    isFlipped = !isFlipped;
    flashcard.classList.toggle('flipped', isFlipped);
    document.body.classList.toggle('inverted', isFlipped);
}

function switchLanguage() {
    const index = languages.findIndex(lang => lang.id === currentLanguageId);
    currentLanguageId = languages[(index + 1) % languages.length].id;
    currentIndex = 0;
    renderMain();
    renderCardList();
}

function showPreviousCard() {
    const languageCards = cards.filter(card => card.languageId === currentLanguageId);
    if (!languageCards.length) return;
    currentIndex = (currentIndex - 1 + languageCards.length) % languageCards.length;
    renderMain();
}

function showNextCard() {
    const languageCards = cards.filter(card => card.languageId === currentLanguageId);
    if (!languageCards.length) return;
    currentIndex = (currentIndex + 1) % languageCards.length;
    renderMain();
}

function showRandomCard() {
    const languageCards = cards.filter(card => card.languageId === currentLanguageId);
    if (!languageCards.length) return;
    currentIndex = Math.floor(Math.random() * languageCards.length);
    renderMain();
}

function openCardList() {
    cardListModal.classList.remove('hidden');
    renderCardList();
}

function editCard(cardId) {
    const card = cards.find(item => item.id === cardId);
    if (!card) return;
    openAddCard(cardId);
    newCardWord.value = card.word;
    newCardMeaning.value = card.meaning || '';
    newCardTranslation.value = card.translation;
}

function deleteCard(cardId) {
    cards = cards.filter(card => card.id !== cardId);
    const languageCards = cards.filter(card => card.languageId === currentLanguageId);
    if (currentIndex >= languageCards.length) {
        currentIndex = Math.max(0, languageCards.length - 1);
    }
    renderCardList();
    renderMain();
}

function closeCardList() {
    cardListModal.classList.add('hidden');
}

function renderCardList() {
    cardList.innerHTML = '';
    const languageCards = cards.filter(card => card.languageId === currentLanguageId);
    if (languageCards.length === 0) {
        cardList.innerHTML = '<p class="card-list-item">Nenhum card neste idioma.</p>';
        return;
    }
    languageCards.forEach(card => {
        const item = document.createElement('div');
        item.className = 'card-list-item';

        const textBlock = document.createElement('div');
        textBlock.innerHTML = `<span><strong>${card.word}</strong></span><span>${card.translation}</span>`;
        textBlock.addEventListener('click', () => {
            currentIndex = languageCards.indexOf(card);
            renderMain();
            closeCardList();
        });

        const actions = document.createElement('div');
        actions.className = 'card-item-actions';

        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.className = 'small-btn edit-btn';
        editButton.textContent = 'Editar';
        editButton.addEventListener('click', event => {
            event.stopPropagation();
            editCard(card.id);
        });

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'small-btn delete-btn';
        deleteButton.textContent = 'Excluir';
        deleteButton.addEventListener('click', event => {
            event.stopPropagation();
            if (window.confirm('Deseja realmente excluir este card?')) {
                deleteCard(card.id);
            }
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
        item.appendChild(textBlock);
        item.appendChild(actions);
        cardList.appendChild(item);
    });
}

function openAddCard(cardId = null) {
    editingCardId = cardId;
    addCardError.textContent = '';
    if (cardId) {
        const card = cards.find(item => item.id === cardId);
        if (card) {
            addCardTitle.textContent = 'Editar card';
            btnSaveCard.textContent = 'Salvar alterações';
            newCardWord.value = card.word;
            newCardMeaning.value = card.meaning || '';
            newCardTranslation.value = card.translation;
        }
    } else {
        addCardTitle.textContent = 'Adicionar card';
        btnSaveCard.textContent = 'Salvar';
        newCardWord.value = '';
        newCardMeaning.value = '';
        newCardTranslation.value = '';
    }
    addCardModal.classList.remove('hidden');
}

function closeAddCard() {
    addCardModal.classList.add('hidden');
}

function saveCard() {
    addCardError.textContent = '';
    const word = newCardWord.value.trim();
    const meaning = newCardMeaning.value.trim();
    const translation = newCardTranslation.value.trim();
    if (!word || !meaning || !translation) {
        addCardError.textContent = 'Preencha palavra, significado e tradução.';
        return;
    }
    if (editingCardId) {
        const card = cards.find(item => item.id === editingCardId);
        if (card) {
            card.word = word;
            card.meaning = meaning;
            card.translation = translation;
        }
    } else {
        cards.push({
            id: 'card_' + Date.now(),
            languageId: currentLanguageId,
            word,
            meaning,
            translation
        });
    }
    editingCardId = null;
    addCardTitle.textContent = 'Adicionar card';
    btnSaveCard.textContent = 'Salvar';
    closeAddCard();
    renderMain();
    renderCardList();
}

showView('login');
