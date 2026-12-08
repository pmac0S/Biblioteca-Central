// Dados iniciais e armazenamento local.
const initial = [['Claude Academy', 'Anthropic', 'https://academy.claude.com/', 'Inteligência artificial', '✳', '#f4dfd4', '#a64f2c'], ['OpenAI Academy', 'OpenAI', 'https://openai.com/pt-BR/academy/', 'Inteligência artificial', 'AI', '#e0eee8', '#17634e'], ['Google Career Certificates', 'Google', 'https://grow.google/intl/pt/google-career-certificates/', 'Formação profissional', 'G', '#e8efff', '#4285f4'], ['IBM SkillsBuild', 'IBM', 'https://skillsbuild.org/pt-br', 'Tecnologia', 'IBM', '#e1ebff', '#1456bc'], ['IBM Professional Certifications', 'IBM', 'https://www.ibm.com/training/credentials/certifications', 'Certificações', 'IBM', '#e1ebff', '#1456bc'], ['Harvard Free Courses', 'Harvard University', 'https://pll.harvard.edu/catalog/free', 'Multidisciplinar', 'H', '#f5e0e5', '#a51c30'], ['Harvard Online', 'Harvard University', 'https://harvardonline.harvard.edu/', 'Multidisciplinar', 'H', '#f5e0e5', '#a51c30'],
    ['Cisco Networking Academy', 'Cisco', 'https://www.netacad.com/', 'Redes e programação', 'Cisco', '#e1f4fa', '#087ca7'],
    ['AWS Training and Certification', 'Amazon Web Services', 'https://aws.amazon.com/pt/training/', 'Computação em nuvem', 'AWS', '#fff0dc', '#b65b00']
].map(([name, org, url, category, mark, bg, fg], i) => ({ id: 'seed' + i, name, org, url, category, mark, bg, fg, type: 'Plataforma', status: 'A iniciar', favorite: false }));

const $ = s => document.querySelector(s), key = 'learning-vault-v1';

let items;

try {

    items = JSON.parse(localStorage.getItem(key)) || initial;

}
catch {

    items = initial;

}

// Atualização V4: adiciona as novas plataformas uma única vez.
try {
    if (!localStorage.getItem('learning-vault-v4-migrated')) {
        items = [...items];
        for (const entry of initial.slice(7)) {
            if (!items.some(item => item.id === entry.id || item.url.replace(/\/$/, '') === entry.url.replace(/\/$/, ''))) {
                items.push(entry);
            }
        }
        localStorage.setItem(key, JSON.stringify(items));
        localStorage.setItem('learning-vault-v4-migrated', 'true');
    }
} catch {
    // O site continua utilizável quando o armazenamento está indisponível.
}

let filter = 'Todos', editing = null;

const filters = ['Todos', 'Plataformas', 'Cursos', 'Em andamento', 'Concluídos', 'Favoritos'];

const save = () => {
    try {

        localStorage.setItem(key, JSON.stringify(items));

    }
    catch {

        alert('Não foi possível salvar no navegador. Exporte um backup.');

    }
    render();

};

const el = (tag, txt, cls) => {
    let n = document.createElement(tag);
    if (txt)
        n.textContent = txt;
    if (cls)
        n.className = cls;
    return n;

};

function validURL(s) {
    try {

        return ['https:', 'http:'].includes(new URL(s).protocol);

    }
    catch {

        return false;

    }

}
// Identidade visual: usa o ícone do domínio da plataforma, com fallback local.
function platformLogo(mark, item) {

    if (!validURL(item.url))
        return;

    const domain = new URL(item.url).hostname;

    const img = document.createElement('img');

    img.alt = '';

    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
        mark.replaceChildren(img);
        mark.classList.add('has-logo');

    };

    // A IBM utiliza a marca listrada, armazenada localmente.
    const isIBM = /(^|\.)ibm\.com$/i.test(domain) || /(^|\.)skillsbuild\.org$/i.test(domain);

    img.src = isIBM
        ? 'assets/ibm.png'
        : 'https://www.google.com/s2/favicons?sz=128&domain=' + encodeURIComponent(domain);

}

// Pesquisa, filtros e cartões.
function render() {
    let q = $('#search').value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    let shown = items.filter(x => [x.name, x.org, x.category].join(' ').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').includes(q) && ({ Todos: true, Plataformas: x.type === 'Plataforma', Cursos: x.type === 'Curso', 'Em andamento': x.type === 'Curso' && x.status === 'Em andamento', 'Concluídos': x.type === 'Curso' && x.status === 'Concluído', Favoritos: x.favorite }[filter]));
    $('#heading').textContent = filter === 'Todos' ? 'Todos os links' : filter;
    $('#count').textContent = shown.length + ' links';
    $('#filters').replaceChildren(...filters.map(f => {
        let b = el('button', f, f === filter ? 'active' : '');
        b.setAttribute('aria-pressed', f === filter);
        b.onclick = () => {
            filter = f;
            render();

        };
        return b;

    }));
    $('#cards').replaceChildren();
    for (let x of shown) {

        let c = el('article', '', 'card'), top = el('div', '', 'top'), mark = el('span', x.mark || x.org.slice(0, 2).toUpperCase(), 'mark');

        if (x.bg)
            mark.style.background = x.bg;

        if (x.fg)
            mark.style.color = x.fg;

        platformLogo(mark, x);

        let fav = el('button', x.favorite ? '★' : '☆', x.favorite ? 'fav' : '');

        fav.setAttribute('aria-label', 'Alternar favorito');

        fav.setAttribute('aria-pressed', !!x.favorite);

        fav.onclick = () => {
            x.favorite = !x.favorite;
            save();

        };

        top.append(mark, fav);

        let bottom = el('div', '', 'bottom'), a = el('a', 'Acessar ↗');

        a.href = validURL(x.url) ? x.url : '#';

        a.target = '_blank';

        a.rel = 'noopener noreferrer';

        let edit = el('button', 'Editar'), del = el('button', '×');

        del.setAttribute('aria-label', 'Excluir ' + x.name);

        edit.onclick = () => openForm(x);

        del.onclick = () => {
            if (confirm('Excluir ' + x.name + '?')) {

                items = items.filter(y => y.id !== x.id);

                save();

            }

        };

        bottom.append(a, edit, del);

        c.append(top, el('h3', x.name), el('div', x.org + ' · ' + x.category + (x.type === 'Curso' ? ' · ' + x.status : ''), 'meta'), bottom);

        $('#cards').append(c);

    }
    if (!shown.length)
        $('#cards').append(el('p', 'Nenhum link encontrado. Adicione um novo ou altere os filtros.', 'empty'));

}

// Cadastro e edição.
function openForm(x) {
    editing = x || null;
    $('#form').reset();
    $('#formTitle').textContent = x ? 'Editar link' : 'Adicionar link';
    if (x)
        for (let k of ['name', 'org', 'url', 'category', 'type', 'status'])
            $('#form').elements[k].value = x[k];
    $('#dialog').showModal();

}

$('#add').onclick = () => openForm();

$('#cancel').onclick = () => $('#dialog').close();

$('#search').oninput = render;

$('#form').onsubmit = e => {
    e.preventDefault();
    let data = Object.fromEntries(new FormData(e.target));
    if (!validURL(data.url)) {

        alert('Use um link HTTP ou HTTPS.');

        return;

    }
    if (editing)
        Object.assign(editing, data);
    else
        items.push({ ...data, id: crypto.randomUUID?.() || String(Date.now()), favorite: false });
    $('#dialog').close();
    filter = 'Todos';
    $('#search').value = '';
    save();

};

// Preferência de tema.
function theme(d) {
    document.body.classList.toggle('dark', d);
    $('#theme').textContent = d ? '☀' : '☾';
    try {

        localStorage.setItem('vault-theme', d ? 'dark' : 'light');

    }
    catch {

    }

}

theme(localStorage.getItem('vault-theme') ? localStorage.getItem('vault-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);

$('#theme').onclick = () => theme(!document.body.classList.contains('dark'));

// Importação e exportação de backups.
$('#export').onclick = () => {
    let a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' }));
    a.download = 'learning-vault-backup.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);

};

$('#import').onclick = () => $('#file').click();

$('#file').onchange = async (e) => {
    try {

        let arr = JSON.parse(await e.target.files[0].text());

        if (!Array.isArray(arr) || !arr.every(x => x && ['name', 'org', 'url', 'category', 'type', 'status'].every(k => typeof x[k] === 'string') && validURL(x.url) && ['Curso', 'Plataforma'].includes(x.type) && ['A iniciar', 'Em andamento', 'Concluído'].includes(x.status)))
            throw Error();

        if (confirm('Substituir a biblioteca atual pelo backup?')) {

            items = arr.map((x, i) => ({ ...x, id: 'import' + i }));

            save();

        }

    }
    catch {

        alert('Backup inválido.');

    }
    e.target.value = '';

};

render();

