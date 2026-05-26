const API_KEY = '1abe46afd96ba619415448b26789c86d';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p/';
let currentLang = 'pt';

const TMDB_LANG = {
    pt: 'pt-BR',
    en: 'en-US',
    es: 'es-ES'
};

// ==================== STATE ====================
let myList = [];
let currentUser = null;

let allMovies = [];
let allSeries = [];
let heroMovies = [];
let currentHeroIndex = 0;
let heroInterval = null;
let currentModalMovie = null;
let currentVideoKey = '';

// ==================== UTILS ====================
function safeSetText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text || '';
}

function safeSetHTML(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html || '';
}

function safeSetSrc(id, src) {
    const el = document.getElementById(id);
    if (el) el.src = src || '';
}

function safeSetOnClick(id, fn) {
    const el = document.getElementById(id);
    if (el) el.onclick = fn;
}

// ==================== I18N ====================
const I18N = {
    pt: {
        ui: {
            loginTitle: 'Entrar',
            registerTitle: 'Criar Conta',
            forgotTitle: 'Esqueceu a senha?',
            settingsTitle: 'Configurações',
            listTitle: 'Minha Lista',
            genresPlay: 'Ver Detalhes',
            notifications: 'Notificações',
            markRead: 'Marcar como lidas',
            editProfile: 'Editar Perfil',
            settingsLabel: 'Configurações',
            logout: 'Sair',
            profile: 'Perfil',
            playback: 'Reprodução',
            autoplay: 'Autoplay',
            autoplaySub: 'Próximo episódio automático',
            dangerZone: 'Zona de Perigo',
            viewDetails: 'Ver Detalhes',
            cast: 'Elenco:',
            director: 'Direção:',
            searchPlaceholder: 'Títulos, gêneros, pessoas...',
            themeDark: 'Tema Escuro',
            themeLight: 'Tema Claro',
            watchTrailer: 'Ver Trailer',
            noTrailer: 'Trailer não disponível',
            recommended: 'Semelhantes',
            clickAvatarHint: 'Clique no avatar para mudar',
            chooseAvatar: 'Escolha um avatar:',
            labelName: 'Nome',
            labelEmail: 'Email',
            labelCurrentPassword: 'Senha atual',
            labelNewPassword: 'Nova senha',
            passwordChangeNote: 'Deixe em branco para não alterar a senha',
            saveChanges: 'Guardar Alterações',
            cancel: 'Cancelar',
            profileUpdated: 'Perfil actualizado com sucesso! ✅'
        },
        auth: {
            loginTitle: 'Entrar',
            loginEmail: 'Email ou número de telefone',
            password: 'Senha',
            loginBtn: 'Entrar',
            rememberMe: 'Lembrar de mim',
            newHere: 'Novo por aqui? <span class="auth-link text-white cursor-pointer" onclick="showPage(\'register\')">Inscreva-se agora</span>',
            forgotLink: 'Esqueceu a senha?',
            registerTitle: 'Criar Conta',
            registerSub: 'Comece sua jornada hoje.',
            yourName: 'Seu nome',
            email: 'Email',
            createPassword: 'Crie uma senha',
            confirmPassword: 'Confirmar senha',
            registerBtn: 'Criar Conta',
            haveAccount: 'Já tem conta? <span class="auth-link text-white cursor-pointer" onclick="showPage(\'login\')">Entrar</span>',
            forgotTitle: 'Esqueceu a senha?',
            forgotSub: 'Insira seu email para receber um link de recuperação.',
            sendLink: 'Enviar Link',
            backBtn: 'Voltar'
        },
        toast: {
            fillAllFields: 'Preencha todos os campos',
            welcome: 'Bem-vindo! 🎬',
            createdAccount: 'Conta criada!  🎉',
            invalidCreds: 'Credenciais inválidas',
            emailInvalid: 'Email inválido',
            passwordTooShort: 'Senha deve ter pelo menos 8 caracteres',
            noMatch: 'Senhas não coincidem',
            linkSent: 'Link enviado para',
            loggedOut: 'Você saiu',
            needLoginList: 'Faça login para usar a lista',
            listAdded: 'Adicionado à lista',
            listRemoved: 'Removido da lista',
            loadMoviesError: 'Erro ao carregar dados. Verifique sua conexão ou use um servidor local.',
            loadDetailsError: 'Erro ao carregar detalhes do filme',
            searchPrompt: 'Digite para buscar...',
            searchMinChars: 'Digite para buscar...',
            noResults: 'Nenhum resultado encontrado',
            searchError: 'Erro na busca',
            loadingData: 'Carregando filmes populares...',
            loadingTMDB: 'Buscando filmes do TMDB...'
        },
        pages: {
            home: 'Início',
            series: 'Séries',
            movies: 'Filmes',
            list: 'Minha Lista',
            settings: 'Configurações',
            trending: 'Bombando',
            trendingFull: '🔥 Bombando Hoje'
        },
        rows: {
            trendingThisWeek: '🔥 Em Alta Esta Semana',
            popularMovies: 'Filmes Populares',
            topRatedMovies: 'Melhor Avaliados',
            popularSeries: 'Séries Populares',
            releases: 'Lançamentos',
            actionMovies: 'Filmes de Ação',
            comedyMovies: 'Comédia',
            dramaMovies: 'Drama',
            horrorMovies: 'Terror',
            sciFiMovies: 'Ficção Científica',
            popularTV: 'Séries Populares',
            airingTV: 'Em Exibição',
            topTV: 'Top Séries',
            nowPlayingMovies: 'Em Cartaz',
            top10Today: '🔥 Top 10 Hoje',
            weekTrends: 'Tendências da Semana',
            newReleases: 'Lançamentos',
            emptyList: 'Sua lista está vazia',
            emptyListSub: 'Adicione filmes para assistir depois',
            listItems: 'Minha Lista ({count} itens)'
        }
    },
    en: {
        ui: {
            loginTitle: 'Sign in',
            registerTitle: 'Create Account',
            forgotTitle: 'Forgot your password?',
            settingsTitle: 'Settings',
            listTitle: 'My List',
            genresPlay: 'View Details',
            notifications: 'Notifications',
            markRead: 'Mark all as read',
            editProfile: 'Edit Profile',
            settingsLabel: 'Settings',
            logout: 'Sign out',
            profile: 'Profile',
            playback: 'Playback',
            autoplay: 'Autoplay',
            autoplaySub: 'Auto-play next episode',
            dangerZone: 'Danger Zone',
            viewDetails: 'View Details',
            cast: 'Cast:',
            director: 'Director:',
            searchPlaceholder: 'Titles, genres, people...',
            themeDark: 'Dark Theme',
            themeLight: 'Light Theme',
            watchTrailer: 'Watch Trailer',
            noTrailer: 'Trailer not available',
            recommended: 'More Like This',
            clickAvatarHint: 'Click avatar to change',
            chooseAvatar: 'Choose an avatar:',
            labelName: 'Name',
            labelEmail: 'Email',
            labelCurrentPassword: 'Current password',
            labelNewPassword: 'New password',
            passwordChangeNote: 'Leave blank to keep your current password',
            saveChanges: 'Save Changes',
            cancel: 'Cancel',
            profileUpdated: 'Profile updated successfully! ✅'
        },
        auth: {
            loginTitle: 'Sign in',
            loginEmail: 'Email or phone number',
            password: 'Password',
            loginBtn: 'Sign in',
            rememberMe: 'Remember me',
            newHere: 'New to MovDimma? <span class="auth-link text-white cursor-pointer" onclick="showPage(\'register\')">Sign up now</span>',
            forgotLink: 'Forgot password?',
            registerTitle: 'Create Account',
            registerSub: 'Start your journey today.',
            yourName: 'Your name',
            email: 'Email',
            createPassword: 'Create a password',
            confirmPassword: 'Confirm password',
            registerBtn: 'Create Account',
            haveAccount: 'Already have an account? <span class="auth-link text-white cursor-pointer" onclick="showPage(\'login\')">Sign in</span>',
            forgotTitle: 'Forgot your password?',
            forgotSub: 'Enter your email to receive a recovery link.',
            sendLink: 'Send Link',
            backBtn: 'Back'
        },
        toast: {
            fillAllFields: 'Fill in all fields',
            welcome: 'Welcome! 🎬',
            createdAccount: 'Account created! 🎉',
            invalidCreds: 'Invalid credentials',
            emailInvalid: 'Invalid email',
            passwordTooShort: 'Password must be at least 8 characters',
            noMatch: 'Passwords do not match',
            linkSent: 'Link sent to',
            loggedOut: 'You have signed out',
            needLoginList: 'Please sign in to use the list',
            listAdded: 'Added to list',
            listRemoved: 'Removed from list',
            loadMoviesError: 'Error loading data. Check your connection or use a local server.',
            loadDetailsError: 'Error loading details',
            searchPrompt: 'Type to search...',
            searchMinChars: 'Type to search...',
            noResults: 'No results found',
            searchError: 'Search error',
            loadingData: 'Loading popular movies...',
            loadingTMDB: 'Searching TMDB...'
        },
        pages: {
            home: 'Home',
            series: 'Series',
            movies: 'Movies',
            list: 'My List',
            settings: 'Settings',
            trending: 'Trending',
            trendingFull: '🔥 Trending Today'
        },
        rows: {
            trendingThisWeek: '🔥 Trending This Week',
            popularMovies: 'Popular Movies',
            topRatedMovies: 'Top Rated',
            popularSeries: 'Popular Series',
            releases: 'Releases',
            actionMovies: 'Action Movies',
            comedyMovies: 'Comedy',
            dramaMovies: 'Drama',
            horrorMovies: 'Horror',
            sciFiMovies: 'Science Fiction',
            popularTV: 'Popular Series',
            airingTV: 'Airing Now',
            topTV: 'Top Series',
            nowPlayingMovies: 'Now Playing',
            top10Today: '🔥 Top 10 Today',
            weekTrends: 'Weekly Trends',
            newReleases: 'New Releases',
            emptyList: 'Your list is empty',
            emptyListSub: 'Add titles to watch later',
            listItems: 'My List ({count} items)'
        }
    },
    es: {
        ui: {
            loginTitle: 'Iniciar sesión',
            registerTitle: 'Crear cuenta',
            forgotTitle: '¿Olvidaste tu contraseña?',
            settingsTitle: 'Configuración',
            listTitle: 'Mi lista',
            genresPlay: 'Ver detalles',
            notifications: 'Notificaciones',
            markRead: 'Marcar como leídas',
            editProfile: 'Editar perfil',
            settingsLabel: 'Configuración',
            logout: 'Cerrar sesión',
            profile: 'Perfil',
            playback: 'Reproducción',
            autoplay: 'Autoplay',
            autoplaySub: 'Siguiente episodio automático',
            dangerZone: 'Zona de Peligro',
            viewDetails: 'Ver detalles',
            cast: 'Reparto:',
            director: 'Dirección:',
            searchPlaceholder: 'Títulos, géneros, personas...',
            themeDark: 'Tema Oscuro',
            themeLight: 'Tema Claro',
            watchTrailer: 'Ver Tráiler',
            noTrailer: 'Tráiler no disponible',
            recommended: 'Más Como Esto',
            clickAvatarHint: 'Haz clic en el avatar para cambiar',
            chooseAvatar: 'Elige un avatar:',
            labelName: 'Nombre',
            labelEmail: 'Correo',
            labelCurrentPassword: 'Contraseña actual',
            labelNewPassword: 'Nueva contraseña',
            passwordChangeNote: 'Deja en blanco para no cambiar la contraseña',
            saveChanges: 'Guardar Cambios',
            cancel: 'Cancelar',
            profileUpdated: '¡Perfil actualizado con éxito! ✅'
        },
        auth: {
            loginTitle: 'Iniciar sesión',
            loginEmail: 'Email o número de teléfono',
            password: 'Contraseña',
            loginBtn: 'Iniciar sesión',
            rememberMe: 'Recuérdame',
            newHere: '¿Nuevo aquí? <span class="auth-link text-white cursor-pointer" onclick="showPage(\'register\')">Regístrate ahora</span>',
            forgotLink: '¿Olvidaste tu contraseña?',
            registerTitle: 'Crear cuenta',
            registerSub: 'Comienza tu viaje hoy.',
            yourName: 'Tu nombre',
            email: 'Email',
            createPassword: 'Crea una contraseña',
            confirmPassword: 'Confirmar contraseña',
            registerBtn: 'Crear cuenta',
            haveAccount: '¿Ya tienes cuenta? <span class="auth-link text-white cursor-pointer" onclick="showPage(\'login\')">Iniciar sesión</span>',
            forgotTitle: '¿Olvidaste tu contraseña?',
            forgotSub: 'Ingresa tu email para recibir un enlace de recuperación.',
            sendLink: 'Enviar enlace',
            backBtn: 'Volver'
        },
        toast: {
            fillAllFields: 'Completa todos los campos',
            welcome: '¡Bienvenido! 🎬',
            createdAccount: '¡Cuenta creada! 🎉',
            invalidCreds: 'Credenciales inválidas',
            emailInvalid: 'Correo inválido',
            passwordTooShort: 'La contraseña debe tener al menos 8 caracteres',
            noMatch: 'Las contraseñas no coinciden',
            linkSent: 'Enlace enviado a',
            loggedOut: 'Has cerrado sesión',
            needLoginList: 'Inicia sesión para usar la lista',
            listAdded: 'Añadido a la lista',
            listRemoved: 'Eliminado de la lista',
            loadMoviesError: 'Error al cargar datos. Revisa tu conexión o usa un servidor local.',
            loadDetailsError: 'Error al cargar detalles',
            searchPrompt: 'Escribe para buscar...',
            searchMinChars: 'Escribe para buscar...',
            noResults: 'No se encontraron resultados',
            searchError: 'Error en la búsqueda',
            loadingData: 'Cargando películas populares...',
            loadingTMDB: 'Buscando en TMDB...'
        },
        pages: {
            home: 'Inicio',
            series: 'Series',
            movies: 'Películas',
            list: 'Mi lista',
            settings: 'Configuración',
            trending: 'Tendencias',
            trendingFull: '🔥 Tendencias de Hoy'
        },
        rows: {
            trendingThisWeek: '🔥 Tendencias Esta Semana',
            popularMovies: 'Películas Populares',
            topRatedMovies: 'Mejor Valoradas',
            popularSeries: 'Series Populares',
            releases: 'Lanzamientos',
            actionMovies: 'Películas de Acción',
            comedyMovies: 'Comedia',
            dramaMovies: 'Drama',
            horrorMovies: 'Terror',
            sciFiMovies: 'Ciencia Ficción',
            popularTV: 'Series Populares',
            airingTV: 'En Emisión',
            topTV: 'Top Series',
            nowPlayingMovies: 'En Cartelera',
            top10Today: '🔥 Top 10 Hoy',
            weekTrends: 'Tendencias de la Semana',
            newReleases: 'Nuevos Lanzamientos',
            emptyList: 'Tu lista está vacía',
            emptyListSub: 'Añade títulos para verlos más tarde',
            listItems: 'Mi lista ({count} elementos)'
        }
    }
}; // <-- Esta chave fecha o objeto principal I18N!

function getSelectedLang() {
    const saved = localStorage.getItem('movdimma_lang');
    return saved === 'en' || saved === 'es' ? saved : 'pt';
}

// ---- Helper: resolve "section.key" from I18N[lang] ----
function t(key) {
    const lang = currentLang || 'pt';
    const parts = key.split('.');
    let obj = I18N[lang] || I18N['pt'];
    for (const p of parts) {
        if (!obj) break;
        obj = obj[p];
    }
    // fallback to pt
    if (obj === undefined) {
        let fb = I18N['pt'];
        for (const p of parts) { if (!fb) break; fb = fb[p]; }
        obj = fb;
    }
    return obj !== undefined ? String(obj) : key;
}

// ---- Apply i18n to all data-i18n / data-i18n-html / data-i18n-placeholder elements ----
function applyI18n() {
    // text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });
    // innerHTML (for HTML strings with links etc)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        el.innerHTML = t(key);
    });
    // placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    // Update html lang attribute
    const langMap = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };
    document.documentElement.lang = langMap[currentLang] || 'pt-BR';

    // Update theme icon aria-label
    const themeBtn = document.getElementById('theme-toggle-header');
    if (themeBtn) {
        const isLight = document.body.classList.contains('light-theme');
        themeBtn.title = t(isLight ? 'ui.themeLight' : 'ui.themeDark');
    }
}

function applyLanguageUI() {
    const lang = currentLang || 'pt';
    const label = document.getElementById('language-label');
    if (label) label.textContent = lang.toUpperCase();

    const dropdown = document.getElementById('language-dropdown');
    if (dropdown) dropdown.classList.add('hidden');

    // Highlight the active language button
    document.querySelectorAll('#language-dropdown button').forEach(btn => {
        btn.classList.remove('text-white', 'font-semibold');
        if (btn.getAttribute('onclick')?.includes(`'${lang}'`)) {
            btn.classList.add('text-white', 'font-semibold');
        }
    });

    applyI18n();
}

function setLanguage(lang) {
    const safeLang = (lang === 'en' || lang === 'es') ? lang : 'pt';
    currentLang = safeLang;
    localStorage.setItem('movdimma_lang', safeLang);
    applyLanguageUI();
    // Re-render pages that have dynamic text built via JS
    if (typeof renderHome === 'function' && document.getElementById('page-home')?.classList.contains('active')) renderHome();
    if (typeof renderSeries === 'function' && document.getElementById('page-series')?.classList.contains('active')) renderSeries();
    if (typeof renderMovies === 'function' && document.getElementById('page-movies')?.classList.contains('active')) renderMovies();
    if (typeof renderTrending === 'function' && document.getElementById('page-new')?.classList.contains('active')) renderTrending();
    if (typeof renderList === 'function' && document.getElementById('page-list')?.classList.contains('active')) renderList();
    // Reload TMDB data in new language
    if (typeof loadAllData === 'function') {
        loadAllData().catch(() => {});
    }
}

function toggleLanguageDropdown() {
    const dropdown = document.getElementById('language-dropdown');
    if (!dropdown) return;
    const profileDropdown = document.getElementById('profile-dropdown');
    if (profileDropdown) profileDropdown.style.display = 'none';
    const notifDropdown = document.getElementById('notifications-dropdown');
    if (notifDropdown) notifDropdown.style.display = 'none';
    const isOpen = dropdown.style.display === 'block';
    dropdown.style.display = isOpen ? 'none' : 'block';
}

async function fetchTMDB(endpoint, params = '') {
    try {
const url = `${BASE_URL}/${endpoint}?api_key=${API_KEY}&language=${TMDB_LANG[currentLang] || TMDB_LANG.pt}&${params}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('API Error: ' + res.status);
        return await res.json();
    } catch (e) {
        console.error('TMDB Error:', e);
        // Show CORS warning if opening from file://
        if (location.protocol === 'file:') {
            document.getElementById('cors-warning')?.classList.remove('hidden');
        }
        return null;
    }
}



// ==================== THEME ====================
function toggleTheme(e) {
    if (e) e.stopPropagation();
    const body = document.body;
    if (!body) return;

    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    localStorage.setItem('movdimma_theme', isLight ? 'light' : 'dark');
    _updateThemeIcon(isLight);
    applyI18n(); // refresh theme label
}

function _updateThemeIcon(isLight) {
    const icon = document.getElementById('theme-toggle-icon');
    if (icon) {
        icon.classList.toggle('fa-sun', isLight);
        icon.classList.toggle('fa-moon', !isLight);
    }
}

function applySavedTheme() {
    const body = document.body;
    if (!body) return;
    const saved = localStorage.getItem('movdimma_theme');
    const isLight = saved === 'light';
    body.classList.toggle('light-theme', isLight);
    _updateThemeIcon(isLight);
}


// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', async () => {
    currentLang = getSelectedLang();
    applyLanguageUI(); // also calls applyI18n()
    applySavedTheme();

    setTimeout(async () => {
        await syncUserFromServer();
        if (currentUser) {
            safeSetText('loading-text', t('toast.loadingTMDB'));
            await loadAllData();
            await showApp();
        } else {
            document.getElementById('loading-screen')?.classList.add('fade');
            setTimeout(() => {
                const ls = document.getElementById('loading-screen');
                if (ls) ls.style.display = 'none';
            }, 500);
            showPage('login');
        }
    }, 1000);
});





async function loadAllData() {
    safeSetText('loading-text', t('toast.loadingData'));
    
    try {
        const [popular, trending, topRated, nowPlaying, upcoming, tvPopular, tvAiring] = await Promise.all([
            fetchTMDB('movie/popular'),
            fetchTMDB('trending/all/week'),
            fetchTMDB('movie/top_rated'),
            fetchTMDB('movie/now_playing'),
            fetchTMDB('movie/upcoming'),
            fetchTMDB('tv/popular'),
            fetchTMDB('tv/airing_today')
        ]);

        allMovies = [];
        allSeries = [];

        if (popular?.results) {
            popular.results.forEach(m => {
                m.media_type = 'movie';
                m.title = m.title || m.name;
                if (m.poster_path) allMovies.push(m);
            });
        }
        if (trending?.results) {
            trending.results.forEach(m => {
                if (m.poster_path && !allMovies.find(x => x.id === m.id)) {
                    m.title = m.title || m.name;
                    if (m.media_type === 'tv') { m.media_type = 'tv'; allSeries.push(m); }
                    else if (m.poster_path) allMovies.push(m);
                }
            });
        }
        if (topRated?.results) {
            topRated.results.forEach(m => {
                m.media_type = 'movie';
                m.title = m.title || m.name;
                if (m.poster_path && !allMovies.find(x => x.id === m.id)) allMovies.push(m);
            });
        }
        if (nowPlaying?.results) {
            nowPlaying.results.forEach(m => {
                m.media_type = 'movie';
                m.title = m.title || m.name;
                if (m.poster_path && !allMovies.find(x => x.id === m.id)) allMovies.push(m);
            });
        }
        if (upcoming?.results) {
            upcoming.results.forEach(m => {
                m.media_type = 'movie';
                m.title = m.title || m.name;
                if (m.poster_path && !allMovies.find(x => x.id === m.id)) allMovies.push(m);
            });
        }
        if (tvPopular?.results) {
            tvPopular.results.forEach(m => {
                m.media_type = 'tv';
                m.title = m.name || m.title;
                if (m.poster_path && !allSeries.find(x => x.id === m.id)) allSeries.push(m);
            });
        }
        if (tvAiring?.results) {
            tvAiring.results.forEach(m => {
                m.media_type = 'tv';
                m.title = m.name || m.title;
                if (m.poster_path && !allSeries.find(x => x.id === m.id)) allSeries.push(m);
            });
        }

        heroMovies = allMovies.slice(0, 5);
        
        document.getElementById('loading-screen')?.classList.add('fade');
        setTimeout(() => {
            const ls = document.getElementById('loading-screen');
            if (ls) ls.style.display = 'none';
        }, 500);
        
    } catch (e) {
        console.error('Load error:', e);
        showToast('Erro ao carregar dados. Verifique sua conexão ou use um servidor local.', 'error');
        document.getElementById('loading-screen')?.classList.add('fade');
        setTimeout(() => {
            const ls = document.getElementById('loading-screen');
            if (ls) ls.style.display = 'none';
        }, 500);
    }
}

// ==================== PAGE NAVIGATION ====================
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.style.opacity = '0'; });
    const target = document.getElementById('page-' + page);
    if (target) { target.classList.add('active'); setTimeout(() => target.style.opacity = '1', 50); }
    
    if (['home','series','movies','new','list','settings'].includes(page)) {
        const nav = document.getElementById('app-nav');
        const mobNav = document.getElementById('mobile-nav-bar');
        if (nav) nav.classList.remove('hidden');
        if (mobNav) mobNav.classList.remove('hidden');
        window.addEventListener('scroll', handleNavScroll);
    } else {
        const nav = document.getElementById('app-nav');
        const mobNav = document.getElementById('mobile-nav-bar');
        if (nav) nav.classList.add('hidden');
        if (mobNav) mobNav.classList.add('hidden');
        window.removeEventListener('scroll', handleNavScroll);
    }
    window.scrollTo(0, 0);
}

function navigateTo(page) {
    showPage(page);
    document.querySelectorAll('.nav-link').forEach(l => { l.classList.remove('active'); if (l.dataset.page === page) l.classList.add('active'); });
    document.querySelectorAll('.mobile-nav-item').forEach(l => { l.classList.remove('active'); if (l.dataset.page === page) l.classList.add('active'); });
    closeDropdowns();
    
    if (page === 'home') renderHome();
    if (page === 'series') renderSeries();
    if (page === 'movies') renderMovies();
    if (page === 'new') renderTrending();
    if (page === 'list') renderList();
    if (page === 'settings') initAvatarPicker();
}

async function syncMyList() {
    const token = localStorage.getItem('movdimma_token');
    if (!token) { myList = []; return; }
    try {
        const data = await apiFetch('/api/list', 'GET', null, token);
        myList = (data.items || []).map(it => Number(it.media_id));
    } catch {
        myList = [];
    }
}

async function showApp() {
    if (!currentUser) {
        await syncUserFromServer();
    }
    if (currentUser) {
        // Avatar: 1º caractere do nome (ignorando espaços à esquerda)
        const seed = (currentUser.name || '').trim().charAt(0).toUpperCase() || 'U';
        const avatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`;

        safeSetText('nav-username', currentUser.name);
        safeSetText('settings-name', currentUser.name);
        safeSetText('settings-email', currentUser.email);

        // Atualiza avatares
        safeSetSrc('nav-avatar', avatarUrl);
        safeSetSrc('header-avatar-img', avatarUrl);
        safeSetSrc('settings-avatar', avatarUrl);

        // Populate edit form
        const editName = document.getElementById('edit-name');
        const editEmail = document.getElementById('edit-email');
        if (editName) editName.value = currentUser.name || '';
        if (editEmail) editEmail.value = currentUser.email || '';
        selectedAvatarSeed = seed;
    }
    await syncMyList();
    navigateTo('home');
}


// ==================== AUTH (Flask + SQLite) ====================
async function apiFetch(path, method = 'GET', body = null, token = null) {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = 'Bearer ' + token;

    const res = await fetch('http://127.0.0.1:5000' + path, {
        method,
        headers,
        body: body ? JSON.stringify(body) : null
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        const msg = data?.error || ('Erro ' + res.status);
        throw new Error(msg);
    }
    return data;
}

async function syncUserFromServer() {
    const token = localStorage.getItem('movdimma_token');
    if (!token) return null;
    try {
        const me = await apiFetch('/api/me', 'GET', null, token);
        currentUser = me.user;
        return currentUser;
    } catch (e) {
        localStorage.removeItem('movdimma_token');
        currentUser = null;
        return null;
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email')?.value;
    const password = document.getElementById('login-password')?.value;
    if (!email || !password) { showToast(t('toast.fillAllFields'), 'error'); return; }

    try {
        const data = await apiFetch('/api/login', 'POST', { email, password });
        localStorage.setItem('movdimma_token', data.token);
        currentUser = data.user;
        showToast(t('toast.welcome'), 'success');

        await syncMyList();
        await loadAllData();
        showApp();
    } catch (err) {
        showToast(err.message || 'Erro ao entrar', 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name')?.value;
    const email = document.getElementById('reg-email')?.value;
    const password = document.getElementById('reg-password')?.value;
    const confirm = document.getElementById('reg-confirm')?.value;

    const cleanedName = (name || '').trim();
    const cleanedEmail = (email || '').trim();

    // Validações de obrigatoriedade
    if (!cleanedName) { showToast(t('toast.fillAllFields'), 'error'); return; }
    if (cleanedName.length < 2) { showToast(t('toast.fillAllFields'), 'error'); return; }

    if (!cleanedEmail) { showToast(t('toast.fillAllFields'), 'error'); return; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanedEmail)) { showToast(t('toast.emailInvalid'), 'error'); return; }

    if (!password) { showToast(t('toast.fillAllFields'), 'error'); return; }
    if (password.length < 8) { showToast(t('toast.passwordTooShort'), 'error'); return; }
    if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) { showToast(t('toast.passwordTooShort'), 'error'); return; }

    if (!confirm) { showToast(t('toast.fillAllFields'), 'error'); return; }
    if (password !== confirm) { showToast(t('toast.noMatch'), 'error'); return; }

    try {
        const data = await apiFetch('/api/register', 'POST', { name: cleanedName, email: cleanedEmail, password });
        localStorage.setItem('movdimma_token', '');
        showToast(t('toast.createdAccount'), 'success');
        // login automático
        const loginData = await apiFetch('/api/login', 'POST', { email: cleanedEmail, password });
        localStorage.setItem('movdimma_token', loginData.token);
        currentUser = loginData.user;

        await syncMyList();
        await loadAllData();
        showApp();
    } catch (err) {
        showToast(err.message || 'Erro ao criar conta', 'error');
    }
}



function handleForgot(e) {
    e.preventDefault();
    const email = document.getElementById('forgot-email')?.value;
    if (!email) { showToast(t('toast.fillAllFields'), 'error'); return; }
    showToast(t('toast.linkSent') + ' ' + email + ' 📧', 'success');
    setTimeout(() => showPage('login'), 2000);
}

// ==================== PROFILE EDITING ====================
const AVATAR_SEEDS = ['Felix','Liam','Aria','Zoe','Max','Luna','Kai','Nova','Ace','Iris','Rex','Mia','Leo','Eva','Nyx','Sam'];

let selectedAvatarSeed = null;

function initAvatarPicker() {
    const container = document.getElementById('avatar-options');
    if (!container) return;
    const currentSeed = (currentUser?.name || '').trim().charAt(0).toUpperCase() || 'U';
    selectedAvatarSeed = currentSeed;
    container.innerHTML = AVATAR_SEEDS.map(seed => `
        <div onclick="selectAvatar('${seed}')" id="avatar-opt-${seed}"
             class="cursor-pointer rounded-lg border-2 ${seed === currentSeed ? 'border-[#E50914]' : 'border-transparent'} hover:border-[#E50914] transition-all p-0.5">
          <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}" class="w-12 h-12 rounded-md">
        </div>
    `).join('');
}

function selectAvatar(seed) {
    selectedAvatarSeed = seed;
    // Update border highlight
    document.querySelectorAll('[id^="avatar-opt-"]').forEach(el => el.classList.remove('border-[#E50914]'));
    const opt = document.getElementById('avatar-opt-' + seed);
    if (opt) opt.classList.add('border-[#E50914]');
    // Live preview
    const avatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`;
    safeSetSrc('settings-avatar', avatarUrl);
}

function resetProfileForm() {
    if (!currentUser) return;
    const el = n => document.getElementById(n);
    if (el('edit-name')) el('edit-name').value = currentUser.name || '';
    if (el('edit-email')) el('edit-email').value = currentUser.email || '';
    if (el('edit-current-password')) el('edit-current-password').value = '';
    if (el('edit-new-password')) el('edit-new-password').value = '';
    // Reset avatar preview
    selectedAvatarSeed = (currentUser.name || '').trim().charAt(0).toUpperCase() || 'U';
    const avatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(selectedAvatarSeed)}`;
    safeSetSrc('settings-avatar', avatarUrl);
    document.getElementById('avatar-seed-picker')?.classList.add('hidden');
}

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        input.type = 'password';
        btn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

async function handleSaveProfile() {
    const token = localStorage.getItem('movdimma_token');
    if (!token) { showToast(t('toast.needLoginList'), 'error'); return; }

    const newName = (document.getElementById('edit-name')?.value || '').trim();
    const newEmail = (document.getElementById('edit-email')?.value || '').trim();
    const currentPw = document.getElementById('edit-current-password')?.value || '';
    const newPw = document.getElementById('edit-new-password')?.value || '';

    if (!newName || newName.length < 2) { showToast(t('toast.fillAllFields'), 'error'); return; }

    const payload = { name: newName, email: newEmail };
    if (newPw) {
        payload.current_password = currentPw;
        payload.password = newPw;
    }

    try {
        const data = await apiFetch('/api/me', 'PUT', payload, token);
        currentUser = data.user;

        // Update avatar with selected seed or name initial
        const seed = selectedAvatarSeed || newName.charAt(0).toUpperCase() || 'U';
        const avatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}`;

        safeSetText('settings-name', currentUser.name);
        safeSetText('settings-email', currentUser.email);
        safeSetText('nav-username', currentUser.name);
        safeSetSrc('settings-avatar', avatarUrl);
        safeSetSrc('nav-avatar', avatarUrl);
        safeSetSrc('header-avatar-img', avatarUrl);

        // Clear password fields
        if (document.getElementById('edit-current-password')) document.getElementById('edit-current-password').value = '';
        if (document.getElementById('edit-new-password')) document.getElementById('edit-new-password').value = '';

        document.getElementById('avatar-seed-picker')?.classList.add('hidden');
        showToast(t('ui.profileUpdated'), 'success');
    } catch (err) {
        showToast(err.message || 'Erro ao actualizar perfil', 'error');
    }
}

async function handleLogout() {
    currentUser = null;
    localStorage.removeItem('movdimma_token');
    showToast(t('toast.loggedOut'), 'info');
    showPage('login');
}


// ==================== RENDER HOME ====================
function renderHome() {
    if (heroMovies.length > 0) {
        currentHeroIndex = 0;
        updateHero();
        if (heroInterval) clearInterval(heroInterval);
        heroInterval = setInterval(() => {
            currentHeroIndex = (currentHeroIndex + 1) % heroMovies.length;
            updateHero();
        }, 8000);
    }
    
    const container = document.getElementById('rows-container');
    if (!container) return;
    container.innerHTML = '';
    
    const rowConfigs = [
        { title: t('rows.trendingThisWeek'), items: allMovies.slice(0, 20), type: 'movie' },
        { title: t('rows.popularMovies'), items: shuffleArray([...allMovies]).slice(0, 20), type: 'movie' },
        { title: t('rows.topRatedMovies'), items: [...allMovies].sort((a,b) => (b.vote_average||0) - (a.vote_average||0)).slice(0, 20), type: 'movie' },
        { title: t('rows.popularSeries'), items: allSeries.slice(0, 20), type: 'tv' },
        { title: t('rows.releases'), items: allMovies.filter(m => m.release_date && m.release_date > '2024-01-01').slice(0, 20), type: 'movie' },
        { title: t('rows.actionMovies'), items: allMovies.filter(m => m.genre_ids && (m.genre_ids.includes(28) || m.genre_ids.includes(53))).slice(0, 20), type: 'movie' },
        { title: t('rows.comedyMovies'), items: allMovies.filter(m => m.genre_ids && m.genre_ids.includes(35)).slice(0, 20), type: 'movie' },
        { title: t('rows.dramaMovies'), items: allMovies.filter(m => m.genre_ids && m.genre_ids.includes(18)).slice(0, 20), type: 'movie' },
        { title: t('rows.horrorMovies'), items: allMovies.filter(m => m.genre_ids && m.genre_ids.includes(27)).slice(0, 20), type: 'movie' },
        { title: t('rows.sciFiMovies'), items: allMovies.filter(m => m.genre_ids && m.genre_ids.includes(878)).slice(0, 20), type: 'movie' },
    ];
    
    rowConfigs.forEach((cfg, i) => {
        if (cfg.items.length === 0) return;
        const rowId = 'row-' + i;
        const row = document.createElement('div');
        row.className = 'row';
        row.innerHTML = `
            <div class="row-header">
                <h3 class="row-title">${cfg.title}</h3>
                <div class="row-arrows">
                    <div class="row-arrow" onclick="slideRow('${rowId}',-1)"><i class="fas fa-chevron-left"></i></div>
                    <div class="row-arrow" onclick="slideRow('${rowId}',1)"><i class="fas fa-chevron-right"></i></div>
                </div>
            </div>
            <div class="row-container">
                <div id="${rowId}" class="row-slider">
                    ${cfg.items.map(m => createCard(m)).join('')}
                </div>
            </div>`;
        container.appendChild(row);
    });
}

function renderSeries() {
    const container = document.getElementById('series-rows');
    if (!container) return;
    container.innerHTML = '';
    const configs = [
        { title: t('rows.popularSeries'), items: allSeries.slice(0, 20) },
        { title: t('rows.airingTV'), items: allSeries.filter(s => s.first_air_date && s.first_air_date > '2024-01-01').slice(0, 20) },
        { title: t('rows.topTV'), items: [...allSeries].sort((a,b) => (b.vote_average||0) - (a.vote_average||0)).slice(0, 20) },
    ];
    configs.forEach((cfg, i) => {
        if (cfg.items.length === 0) return;
        const rowId = 'series-row-' + i;
        const row = document.createElement('div');
        row.className = 'row';
        row.innerHTML = `
            <div class="row-header">
                <h3 class="row-title">${cfg.title}</h3>
                <div class="row-arrows">
                    <div class="row-arrow" onclick="slideRow('${rowId}',-1)"><i class="fas fa-chevron-left"></i></div>
                    <div class="row-arrow" onclick="slideRow('${rowId}',1)"><i class="fas fa-chevron-right"></i></div>
                </div>
            </div>
            <div class="row-container"><div id="${rowId}" class="row-slider">${cfg.items.map(m => createCard(m)).join('')}</div></div>`;
        container.appendChild(row);
    });
}

function renderMovies() {
    const container = document.getElementById('movies-rows');
    if (!container) return;
    container.innerHTML = '';
    const configs = [
        { title: t('rows.popularMovies'), items: allMovies.slice(0, 20) },
        { title: t('rows.topRatedMovies'), items: [...allMovies].sort((a,b) => (b.vote_average||0) - (a.vote_average||0)).slice(0, 20) },
        { title: t('rows.nowPlayingMovies'), items: allMovies.filter(m => m.release_date && m.release_date > '2024-01-01').slice(0, 20) },
    ];
    configs.forEach((cfg, i) => {
        if (cfg.items.length === 0) return;
        const rowId = 'movies-row-' + i;
        const row = document.createElement('div');
        row.className = 'row';
        row.innerHTML = `
            <div class="row-header">
                <h3 class="row-title">${cfg.title}</h3>
                <div class="row-arrows">
                    <div class="row-arrow" onclick="slideRow('${rowId}',-1)"><i class="fas fa-chevron-left"></i></div>
                    <div class="row-arrow" onclick="slideRow('${rowId}',1)"><i class="fas fa-chevron-right"></i></div>
                </div>
            </div>
            <div class="row-container"><div id="${rowId}" class="row-slider">${cfg.items.map(m => createCard(m)).join('')}</div></div>`;
        container.appendChild(row);
    });
}

function renderTrending() {
    const container = document.getElementById('trending-rows');
    if (!container) return;
    container.innerHTML = '';
    const configs = [
        { title: t('rows.top10Today'), items: allMovies.slice(0, 10), wide: true },
        { title: t('rows.weekTrends'), items: shuffleArray([...allMovies]).slice(0, 20) },
        { title: t('rows.newReleases'), items: allMovies.filter(m => m.release_date && m.release_date > '2024-06-01').slice(0, 20) },
    ];
    configs.forEach((cfg, i) => {
        if (cfg.items.length === 0) return;
        const rowId = 'trend-row-' + i;
        const row = document.createElement('div');
        row.className = 'row';
        row.innerHTML = `
            <div class="row-header">
                <h3 class="row-title">${cfg.title}</h3>
                <div class="row-arrows">
                    <div class="row-arrow" onclick="slideRow('${rowId}',-1)"><i class="fas fa-chevron-left"></i></div>
                    <div class="row-arrow" onclick="slideRow('${rowId}',1)"><i class="fas fa-chevron-right"></i></div>
                </div>
            </div>
            <div class="row-container"><div id="${rowId}" class="row-slider">${cfg.items.map(m => cfg.wide ? createWideCard(m) : createCard(m)).join('')}</div></div>`;
        container.appendChild(row);
    });
}

function renderList() {
    const container = document.getElementById('list-content');
    if (!container) return;
    if (myList.length === 0) {
        container.innerHTML = `<div class="text-center py-20"><i class="fas fa-bookmark text-5xl text-gray-600 mb-4"></i><p class="text-gray-400 text-lg">${t('rows.emptyList')}</p><p class="text-gray-600 text-sm mt-2">${t('rows.emptyListSub')}</p></div>`;
        return;
    }
    const items = myList.map(id => allMovies.find(m => m.id === id) || allSeries.find(s => s.id === id)).filter(Boolean);
    const rowId = 'list-row';
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = `
        <div class="row-header"><h3 class="row-title">${t('rows.listItems').replace('{count}', items.length)}</h3></div>
        <div class="row-container"><div id="${rowId}" class="row-slider">${items.map(m => createCard(m)).join('')}</div></div>`;
    container.innerHTML = '';
    container.appendChild(row);
}

// ==================== CARD GENERATION ====================
function createCard(movie) {
    const inList = myList.includes(movie.id);
    const year = (movie.release_date || movie.first_air_date || '').split('-')[0] || '';
    const rating = movie.vote_average ? (movie.vote_average * 10).toFixed(0) + '%' : '';
    const title = (movie.title || movie.name || 'Sem título').replace(/'/g, "\\'");
    const mediaType = movie.media_type || 'movie';
    const poster = movie.poster_path ? IMG_BASE + 'w500' + movie.poster_path : '';

    return `<div class="card" onclick="openModal(${movie.id}, '${mediaType}')">
        <img src="${poster}" class="card-img" alt="${title}" loading="lazy" onerror="this.src='image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 170%22><rect fill=%22%23111%22 width=%22300%22 height=%22170%22/><text fill=%22%23555%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-size=%2214%22>Sem imagem</text></svg>'">
        <div class="card-info">
            <p class="card-title">${title}</p>
            <div class="card-meta">
                ${rating ? `<span style="color:#46d369">${rating}</span>` : ''}
                ${year ? `<span>${year}</span>` : ''}
            </div>
        <div class="card-actions">
                <div class="card-action ${inList?'border-[#E50914] text-[#E50914]':''}" onclick="event.stopPropagation();toggleList(${movie.id},this)" title="Minha Lista"><i class="fas ${inList?'fa-check':'fa-plus'}"></i></div>
                <div class="card-action" onclick="event.stopPropagation();showToast('👍 Curtiu ${title}','success')" title="Curtir"><i class="fas fa-thumbs-up"></i></div>
            </div>

        </div>
    </div>`;
}


function createWideCard(movie) {
    const inList = myList.includes(movie.id);
    const year = (movie.release_date || movie.first_air_date || '').split('-')[0] || '';
    const rating = movie.vote_average ? (movie.vote_average * 10).toFixed(0) + '%' : '';
    const title = (movie.title || movie.name || 'Sem título').replace(/'/g, "\\'");
    const mediaType = movie.media_type || 'movie';
    const poster = movie.poster_path ? IMG_BASE + 'w780' + movie.poster_path : '';
    
    return `<div class="card-wide" onclick="openModal(${movie.id}, '${mediaType}')">
        <img src="${poster}" class="card-wide-img" alt="${title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 350 200%22><rect fill=%22%23111%22 width=%22350%22 height=%22200%22/><text fill=%22%23555%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-size=%2214%22>Sem imagem</text></svg>'">
        <div class="card-wide-overlay">
            <p class="card-wide-title">${title}</p>
            <p class="card-wide-meta"><span style="color:#46d369">${rating}</span> • ${year}</p>
            <div class="flex gap-2 mt-2">
                <div class="card-action play" onclick="event.stopPropagation();openModal(${movie.id}, '${mediaType}')" title="Ver Detalhes"><i class="fas fa-info-circle"></i></div>
                <div class="card-action ${inList?'border-[#E50914]':''}" onclick="event.stopPropagation();toggleList(${movie.id},this)"><i class="fas ${inList?'fa-check':'fa-plus'}"></i></div>
            </div>
        </div>
    </div>`;
}


// ==================== HERO ====================
function updateHero() {
    if (heroMovies.length === 0) return;
    const movie = heroMovies[currentHeroIndex];
    const year = (movie.release_date || '').split('-')[0] || '';
    
    safeSetSrc('hero-img', movie.backdrop_path ? IMG_BASE + 'original' + movie.backdrop_path : '');
    safeSetText('hero-title', movie.title || 'Sem título');
    safeSetText('hero-desc', movie.overview || 'Sem descrição disponível.');
    
    const genreNames = {28:'Ação',12:'Aventura',16:'Animação',35:'Comédia',80:'Crime',99:'Documentário',18:'Drama',10751:'Família',14:'Fantasia',36:'Histórico',27:'Terror',10402:'Música',9648:'Mistério',10749:'Romance',878:'Ficção Científica',53:'Suspense',10752:'Guerra',37:'Western'};
    safeSetHTML('hero-tags', (movie.genre_ids||[]).slice(0,3).map(g => `<span class="px-3 py-1 bg-white/10 border border-white/20 rounded text-xs font-medium text-gray-300">${genreNames[g]||''}</span>`).join(''));
    
    safeSetOnClick('hero-play-btn', () => openModal(movie.id, movie.media_type || 'movie'));
    safeSetOnClick('hero-info-btn', () => openModal(movie.id, movie.media_type || 'movie'));
}


// ==================== MODAL ====================
async function openModal(movieId, mediaType) {
    mediaType = mediaType || 'movie';
    const endpoint = mediaType === 'tv' ? `tv/${movieId}` : `movie/${movieId}`;
    
    // Reset trailer state
    closeTrailer(true);
    const trailerBtn = document.getElementById('modal-trailer-btn');
    if (trailerBtn) trailerBtn.style.display = 'none';
    window._currentTrailerKey = null;

    // Hide recommendations while loading
    const recSection = document.getElementById('modal-recommendations-section');
    if (recSection) recSection.classList.add('hidden');

    try {
        const data = await fetchTMDB(endpoint, '');
        if (!data) { showToast('Erro ao carregar detalhes', 'error'); return; }
        
        currentModalMovie = { ...data, media_type: mediaType };
        
        safeSetSrc('modal-img', data.backdrop_path ? IMG_BASE + 'original' + data.backdrop_path : '');
        safeSetText('modal-title', data.title || data.name || 'Sem título');
        safeSetText('modal-desc', data.overview || 'Sem descrição.');
        safeSetText('modal-year', (data.release_date || data.first_air_date || '').split('-')[0] || '');
        safeSetText('modal-duration', data.runtime ? data.runtime + 'min' : (data.episode_run_time ? data.episode_run_time[0] + 'min/ep' : ''));
        safeSetText('modal-rating', data.vote_average ? (data.vote_average * 10).toFixed(0) + '% relevante' : '');
        safeSetText('modal-cast', t('toast.loadingData'));
        safeSetText('modal-director', t('toast.loadingData'));
        
        // Genres
        safeSetHTML('modal-genres', (data.genres || []).map(g => `<span class="genre-chip">${g.name}</span>`).join(''));
        
        // Show modal first (fast)
        const listBtn = document.getElementById('modal-list-btn');
        if (listBtn) listBtn.innerHTML = `<i class="fas ${myList.includes(movieId) ? 'fa-check' : 'fa-plus'}"></i>`;
        document.getElementById('modal-overlay')?.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Fetch credits + videos + recommendations in parallel
        const [credits, videos, similar] = await Promise.all([
            fetchTMDB(`${endpoint}/credits`).catch(() => null),
            fetchTMDB(`${endpoint}/videos`).catch(() => null),
            fetchTMDB(`${endpoint}/similar`).catch(() => null)
        ]);

        // Credits
        if (credits) {
            const cast = credits.cast ? credits.cast.slice(0, 5).map(c => c.name).join(', ') : 'N/A';
            const crew = credits.crew ? credits.crew.find(c => c.job === 'Director') : null;
            safeSetText('modal-cast', cast || 'N/A');
            safeSetText('modal-director', crew ? crew.name : 'N/A');
        }

        // Trailer
        if (videos?.results?.length) {
            const trailer = videos.results.find(v => v.type === 'Trailer' && v.site === 'YouTube')
                         || videos.results.find(v => v.site === 'YouTube');
            if (trailer) {
                window._currentTrailerKey = trailer.key;
                if (trailerBtn) trailerBtn.style.display = 'flex';
            }
        }

        // Recommendations / Similar
        if (similar?.results?.length) {
            const items = similar.results.filter(m => m.poster_path).slice(0, 12);
            const recContainer = document.getElementById('modal-recommendations');
            if (recContainer && items.length > 0) {
                recContainer.innerHTML = items.map(m => `
                    <div onclick="closeModalForce();setTimeout(()=>openModal(${m.id},'${mediaType}'),200)"
                         class="flex-shrink-0 cursor-pointer rounded overflow-hidden hover:scale-105 transition-transform"
                         style="width:120px;">
                      <img src="${IMG_BASE}w300${m.poster_path}" class="w-full rounded" style="height:68px;object-fit:cover;" alt="${m.title||m.name}">
                      <p class="text-xs text-gray-300 mt-1 truncate">${m.title||m.name||''}</p>
                    </div>
                `).join('');
                if (recSection) recSection.classList.remove('hidden');
            }
        }
        
    } catch (e) {
        console.error('Modal error:', e);
        showToast('Erro ao carregar detalhes do filme', 'error');
    }
}

function playTrailer() {
    const key = window._currentTrailerKey;
    if (!key) { showToast(t('ui.noTrailer'), 'info'); return; }
    const container = document.getElementById('modal-trailer-container');
    const iframe = document.getElementById('modal-trailer-iframe');
    const heroImg = document.getElementById('modal-img');
    const heroGrad = document.getElementById('modal-hero-gradient');
    if (!container || !iframe) return;
    iframe.src = `https://www.youtube.com/embed/${key}?autoplay=1&rel=0&modestbranding=1`;
    container.classList.remove('hidden');
    if (heroImg) heroImg.style.opacity = '0';
    if (heroGrad) heroGrad.style.opacity = '0';
}

function closeTrailer(silent = false) {
    const container = document.getElementById('modal-trailer-container');
    const iframe = document.getElementById('modal-trailer-iframe');
    const heroImg = document.getElementById('modal-img');
    const heroGrad = document.getElementById('modal-hero-gradient');
    if (container) container.classList.add('hidden');
    if (iframe) iframe.src = '';
    if (heroImg) heroImg.style.opacity = '1';
    if (heroGrad) heroGrad.style.opacity = '1';
}

function closeModal(e) { if (e && e.target === e.currentTarget) closeModalForce(); }
function closeModalForce() { 
    closeTrailer(true);
    document.getElementById('modal-overlay')?.classList.remove('active'); 
    document.body.style.overflow = ''; 
}

// ==================== VIDEO PLAYER (REMOVIDO) ====================

// ==================== ROW SLIDER ====================

function slideRow(sliderId, dir) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;
    slider.scrollBy({ left: dir * 800, behavior: 'smooth' });
}

// ==================== SEARCH ====================
function toggleSearch() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.toggle('active');
    if (overlay.classList.contains('active')) {
        const input = document.getElementById('search-input-main');
        if (input) input.focus();
    } else {
        const input = document.getElementById('search-input-main');
        if (input) input.value = '';
    }
}

async function handleMainSearch(query) {
    const container = document.getElementById('search-results-main');
    if (!container) return;
    
    if (!query.trim() || query.length < 2) {
        container.innerHTML = `<p class="text-gray-500 col-span-full text-center py-20">${t('toast.searchPrompt')}</p>`;
        return;
    }
    container.innerHTML = '<div class="col-span-full flex justify-center py-20"><div class="loading-spinner"></div></div>';
    
    try {
        const data = await fetchTMDB('search/multi', 'query=' + encodeURIComponent(query));
        if (!data || !data.results) {
            container.innerHTML = `<p class="text-gray-500 col-span-full text-center py-20">${t('toast.noResults')}</p>`;
            return;
        }
        
        const results = data.results.filter(r => (r.media_type === 'movie' || r.media_type === 'tv') && r.poster_path).slice(0, 12);
        
        if (results.length === 0) {
            container.innerHTML = `<p class="text-gray-500 col-span-full text-center py-20">${t('toast.noResults')}</p>`;
            return;
        }
        
        const tvLabel = t('pages.series');
        const movieLabel = t('pages.movies');
        container.innerHTML = results.map(m => {
            const year = (m.release_date || m.first_air_date || '').split('-')[0] || '';
            const title = m.title || m.name || 'Sem título';
            const poster = m.poster_path ? IMG_BASE + 'w500' + m.poster_path : '';
            return `<div class="cursor-pointer rounded overflow-hidden hover:scale-105 transition-transform" onclick="toggleSearch();openModal(${m.id},'${m.media_type}')">
                <img src="${poster}" class="w-full h-36 object-cover" alt="${title}" loading="lazy">
                <div class="p-2 bg-[#181818]">
                    <p class="text-sm font-semibold truncate">${title}</p>
                    <p class="text-xs text-gray-400">${year} • ${m.media_type === 'tv' ? tvLabel : movieLabel}</p>
                </div>
            </div>`;
        }).join('');
    } catch (e) {
        console.error('Search error:', e);
        container.innerHTML = `<p class="text-gray-500 col-span-full text-center py-20">${t('toast.searchError')}</p>`;
    }
}

// ==================== LIST ====================
async function toggleList(movieId, btn) {
    if (!currentUser) { showToast(t('toast.needLoginList'), 'error'); return; }

    // Descobre media_type do id para gravar igual ao backend
    const foundMovie = allMovies.find(m => m.id === movieId);
    const foundSeries = allSeries.find(s => s.id === movieId);
    const mediaType = foundSeries ? 'tv' : 'movie';

    const token = localStorage.getItem('movdimma_token');

    try {
        await apiFetch('/api/list/toggle', 'POST', { media_type: mediaType, media_id: movieId }, token);
        await syncMyList();

        const inList = myList.includes(movieId);
        showToast(inList ? t('toast.listAdded') : t('toast.listRemoved'), inList ? 'success' : 'info');

        if (btn) {
            btn.innerHTML = `<i class="fas ${inList ? 'fa-check' : 'fa-plus'}"></i>`;
            if (inList) btn.classList.add('border-[#E50914]', 'text-[#E50914]');
            else btn.classList.remove('border-[#E50914]', 'text-[#E50914]');
        }
    } catch (err) {
        showToast(err.message || 'Erro ao atualizar lista', 'error');
    }
}


async function toggleListFromModal() {
    if (!currentModalMovie) return;
    await toggleList(currentModalMovie.id);
}


// ==================== UI HELPERS ====================
function toggleProfileMenu() {
    const dropdown = document.getElementById('profile-dropdown');
    if (!dropdown) return;

    // Fecha dropdowns antes, mas NÃO fecha o próprio menu antes do toggle.
    const notifDropdown = document.getElementById('notifications-dropdown');
    if (notifDropdown) notifDropdown.classList.add('hidden');

    dropdown.classList.toggle('hidden');
    dropdown.style.display="flex";
}


// Mantém compatibilidade caso ainda exista alguma chamada antiga
function toggleHeaderMenu() {
    toggleProfileMenu();
}


function toggleNotificationsMenu() {
    const dropdown = document.getElementById('notifications-dropdown');
    if (!dropdown) return;

    // garante que o menu do perfil não fique aberto junto
    closeDropdowns();

    dropdown.classList.toggle('hidden');
    // se estiver abrindo, renderiza itens (mock por enquanto)
    if (!dropdown.classList.contains('hidden')) {
        renderNotifications();
    }
}

function renderNotifications() {
    const itemsEl = document.getElementById('notifications-items');
    const countEl = document.getElementById('notifications-count');
    if (!itemsEl) return;

    // Mock estático (sem backend de notificações ainda)
    const notifications = [
        { title: 'Novo conteúdo disponível', desc: 'Confira as últimas adições na plataforma.' },
        { title: 'Atualização da lista', desc: 'Seu conteúdo favorito teve novidades.' }
    ];

    itemsEl.innerHTML = notifications.map(n => `
        <div class="py-2 border-b border-[#222] last:border-b-0">
            <p class="text-sm text-white font-semibold">${n.title}</p>
            <p class="text-xs text-gray-400 mt-1">${n.desc}</p>
        </div>
    `).join('');

    if (countEl) countEl.textContent = String(notifications.length);
}

function markNotificationsRead() {
    const itemsEl = document.getElementById('notifications-items');
    const countEl = document.getElementById('notifications-count');
    if (itemsEl) itemsEl.innerHTML = `<p class="text-sm text-gray-300">Tudo certo — sem notificações novas.</p>`;
    if (countEl) countEl.textContent = '0';
}

function closeDropdowns() { 
    const dropdown = document.getElementById('profile-dropdown');
    if (dropdown) dropdown.style.display = 'none';

    const langDropdown = document.getElementById('language-dropdown');
    if (langDropdown) langDropdown.style.display = 'none';

    const notifDropdown = document.getElementById('notifications-dropdown');
    if (notifDropdown) notifDropdown.style.display = 'none';
}


function handleNavScroll() { 
    const nav = document.getElementById('app-nav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50); 
}

function showToast(msg, type) {
    type = type || 'info';
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    toast.innerHTML = `<i class="fas ${icons[type]||icons.info}"></i><span>${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function shuffleArray(arr) {
    const newArr = [...arr];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
}

// Keyboard
function closePlayer(){}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeModalForce();
        closePlayer();
        const s = document.getElementById('search-overlay');
        if (s && s.classList.contains('active')) toggleSearch();
    }
});

document.addEventListener('click', e => {
    // Fecha menu do perfil
    const dropdown = document.getElementById('profile-dropdown');
    const btn = e.target.closest('.profile-btn');
    if (dropdown && !btn && !e.target.closest('#profile-dropdown')) {
        dropdown.style.display = 'none';
    }

    // Fecha menu de notificações
    const notifDropdown = document.getElementById('notifications-dropdown');
    const notifWrapper = e.target.closest('#notifications-wrapper');
    if (notifDropdown && !notifWrapper && !e.target.closest('#notifications-dropdown')) {
        notifDropdown.style.display = 'none';
    }

    // Fecha menu de idioma
    const langDropdown = document.getElementById('language-dropdown');
    const langWrapper = e.target.closest('#language-wrapper');
    if (langDropdown && !langWrapper) {
        langDropdown.style.display = 'none';
    }
});

// Check for file:// protocol on load
window.addEventListener('load', () => {
    if (location.protocol === 'file:' && currentUser) {
        setTimeout(() => {
            document.getElementById('cors-warning')?.classList.remove('hidden');
        }, 2000);
    }
});