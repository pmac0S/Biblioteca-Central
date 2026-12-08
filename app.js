// Dados iniciais e armazenamento local.
const initial = [
  {
    "id": "seed0",
    "name": "Claude Academy",
    "org": "Anthropic",
    "url": "https://academy.claude.com/",
    "category": "Inteligência artificial",
    "mark": "✳",
    "bg": "#f4dfd4",
    "fg": "#a64f2c",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": false
  },
  {
    "id": "seed1",
    "name": "OpenAI Academy",
    "org": "OpenAI",
    "url": "https://openai.com/pt-BR/academy/",
    "category": "Inteligência artificial",
    "mark": "AI",
    "bg": "#e0eee8",
    "fg": "#17634e",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": false
  },
  {
    "id": "seed2",
    "name": "Google Career Certificates",
    "org": "Google",
    "url": "https://grow.google/intl/pt/google-career-certificates/",
    "category": "Formação profissional",
    "mark": "G",
    "bg": "#e8efff",
    "fg": "#4285f4",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": false
  },
  {
    "id": "seed3",
    "name": "IBM SkillsBuild",
    "org": "IBM",
    "url": "https://skillsbuild.org/pt-br",
    "category": "Tecnologia",
    "mark": "IBM",
    "bg": "#e1ebff",
    "fg": "#1456bc",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": false
  },
  {
    "id": "seed4",
    "name": "IBM Professional Certifications",
    "org": "IBM",
    "url": "https://www.ibm.com/training/credentials/certifications",
    "category": "Certificações",
    "mark": "IBM",
    "bg": "#e1ebff",
    "fg": "#1456bc",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": false
  },
  {
    "id": "seed5",
    "name": "Harvard Free Courses",
    "org": "Harvard University",
    "url": "https://pll.harvard.edu/catalog/free",
    "category": "Multidisciplinar",
    "mark": "H",
    "bg": "#f5e0e5",
    "fg": "#a51c30",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": false
  },
  {
    "id": "seed6",
    "name": "Harvard Online",
    "org": "Harvard University",
    "url": "https://harvardonline.harvard.edu/",
    "category": "Multidisciplinar",
    "mark": "H",
    "bg": "#f5e0e5",
    "fg": "#a51c30",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": false
  },
  {
    "id": "seed7",
    "name": "Cisco Networking Academy",
    "org": "Cisco",
    "url": "https://www.netacad.com/",
    "category": "Redes e programação",
    "mark": "Cisco",
    "bg": "#e1f4fa",
    "fg": "#087ca7",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": true
  },
  {
    "id": "seed8",
    "name": "AWS Training and Certification",
    "org": "Amazon Web Services",
    "url": "https://aws.amazon.com/pt/training/",
    "category": "Computação em nuvem",
    "mark": "AWS",
    "bg": "#fff0dc",
    "fg": "#b65b00",
    "type": "Plataforma",
    "status": "A iniciar",
    "favorite": false
  },
  {
    "name": "Learn Microsoft",
    "org": "Microsoft",
    "url": "https://learn.microsoft.com/pt-br/credentials/",
    "category": "Tecnologia",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "6fe385ed-91ce-4a0e-bd06-cadf1af4c74d",
    "favorite": false
  },
  {
    "name": "FGV",
    "org": "Fundação Getúlio Vargas",
    "url": "https://cursosgratuitos.fgv.br",
    "category": "Abrangente",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "8ba036f0-09bc-48f5-a88e-cb35f9064111",
    "favorite": false
  },
  {
    "name": "TryHackMe",
    "org": "TryHackMe",
    "url": "https://tryhackme.com",
    "category": "cibersegurança",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "0f4a1934-97ef-4e09-b083-f7ec44d71c56",
    "favorite": false
  },
  {
    "name": "Santander Open Academy",
    "org": "Santander",
    "url": "https://www.santanderopenacademy.com/pt_br/index.html",
    "category": "Abrangente",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "dabcfe6a-d5b1-497f-aac6-ccbf89567ec1",
    "favorite": false
  },
  {
    "name": "Hackers do Bem",
    "org": "Ministério da Ciência",
    "url": "https://hackersdobem.org.br",
    "category": "Cibersegurança",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "993c019f-a9c8-4084-bc56-74ba23786054",
    "favorite": false
  },
  {
    "name": "Universidade Hacker ",
    "org": "Rafael Souza",
    "url": "https://www.hackingnaweb.com/assinatura/",
    "category": "Cibersegurança",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "c0306f7d-c709-44da-97e1-d2ef9092a23e",
    "favorite": false
  },
  {
    "name": "HackingClub",
    "org": "HackingClub",
    "url": "https://hackingclub.com",
    "category": "Cibersegurança",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "5c4f643b-322c-4ba3-baed-43fd4fa74616",
    "favorite": false
  },
  {
    "name": "Solyd",
    "org": "Solyd",
    "url": "https://solyd.com.br/?utm_source=google&utm_medium=cpc&utm_campaign=brand&utm_term=solyd&gad_source=1&gad_campaignid=23768285441&gbraid=0AAAAAomEf-wJJ0Qk_Yi9BCgSPQ8K9PBKK&gclid=CjwKCAiA8t7YBhB2EiwAzCSaBP7K4FkQLx-UH5QCSiYbaDtpDL-PZm5L2Re9bpxZXpwZedvkJRdGCxoCIKIQAvD_BwE",
    "category": "Cibersegurança",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "9e15d73c-b9f2-4de4-812d-a53e83129036",
    "favorite": false
  },
  {
    "name": "Harvard CS50",
    "org": "Harvard",
    "url": "https://pll.harvard.edu/course/cs50-introduction-computer-science",
    "category": "Tecnologia",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "71fd445a-7876-4c3d-a019-641b13812453",
    "favorite": false
  },
  {
    "name": "The Open Edu",
    "org": "The open University",
    "url": "https://www.open.edu/openlearn/",
    "category": "Tecnologia",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "0c772b09-5879-431a-b568-12af171d3134",
    "favorite": false
  },
  {
    "name": "NPTEL",
    "org": "NPTEL",
    "url": "https://nptel.ac.in/semester",
    "category": "Engenharia",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "1eab2712-2ccc-4a6b-9f6f-27cadf2e8a06",
    "favorite": false
  },
  {
    "name": "Escola Virtual GOV",
    "org": "Governo Federal",
    "url": "https://www.escolavirtual.gov.br",
    "category": "Abrangente",
    "type": "Plataforma",
    "status": "A iniciar",
    "id": "97bd0866-3ebd-4143-be77-425f83000b36",
    "favorite": false
  }
];

const $ = s => document.querySelector(s), key = 'learning-vault-v1';

let items;

try {

    items = JSON.parse(localStorage.getItem(key)) || initial;

}
catch {

    items = initial;

}

// Atualização V5: adiciona as novas plataformas uma única vez.
try {
    if (!localStorage.getItem('learning-vault-v5-migrated')) {
        items = [...items];
        for (const entry of initial) {
            if (!items.some(item => item.id === entry.id || item.url.replace(/\/$/, '') === entry.url.replace(/\/$/, ''))) {
                items.push(entry);
            }
        }
        localStorage.setItem(key, JSON.stringify(items));
        localStorage.setItem('learning-vault-v5-migrated', 'true');
    }
} catch {
    // O site continua utilizável quando o armazenamento está indisponível.
}

let filter = 'Todos', editing = null;
let noticeTimer;
function notify(message) {
    clearTimeout(noticeTimer);
    $('#notice').textContent = message;
    noticeTimer = setTimeout(() => $('#notice').textContent = '', 3200);
}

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
            [...$('#filters').children].find(b => b.textContent === f)?.focus({preventScroll:true});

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

        fav.setAttribute('aria-label', (x.favorite ? 'Remover dos favoritos: ' : 'Adicionar aos favoritos: ') + x.name);

        fav.setAttribute('aria-pressed', !!x.favorite);

        fav.onclick = () => {
            x.favorite = !x.favorite;
            if (filter === 'Favoritos') { save(); $('#filters .active')?.focus({preventScroll:true}); }
            else {
                try { localStorage.setItem(key, JSON.stringify(items)); } catch { alert('Não foi possível salvar no navegador. Exporte um backup.'); }
                fav.textContent = x.favorite ? '★' : '☆';
                fav.classList.toggle('fav', x.favorite);
                fav.setAttribute('aria-pressed', x.favorite);
                fav.setAttribute('aria-label', (x.favorite ? 'Remover dos favoritos: ' : 'Adicionar aos favoritos: ') + x.name);
            }
            notify(x.favorite ? 'Adicionado aos favoritos' : 'Removido dos favoritos');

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
    notify(editing ? 'Link atualizado' : 'Link adicionado');
    filter = 'Todos';
    $('#search').value = '';
    save();

};

// Preferência de tema.
function theme(d) {
    document.body.classList.toggle('dark', d);
    $('#theme').textContent = d ? '☀' : '☾';
    $('#theme').setAttribute('aria-label', d ? 'Ativar tema claro' : 'Ativar tema escuro');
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
    notify('Backup preparado para download');
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);

};

$('#import').onclick = () => $('#file').click();

$('#file').onchange = async (e) => {
    try {

        if (!e.target.files.length) return;
        let arr = JSON.parse(await e.target.files[0].text());

        if (!Array.isArray(arr) || !arr.every(x => x && ['name', 'org', 'url', 'category', 'type', 'status'].every(k => typeof x[k] === 'string') && validURL(x.url) && ['Curso', 'Plataforma'].includes(x.type) && ['A iniciar', 'Em andamento', 'Concluído'].includes(x.status)))
            throw Error();

        if (confirm('Substituir a biblioteca atual pelo backup?')) {

            items = arr.map((x, i) => ({ ...x, id: 'import' + i }));

            save();
            notify('Backup importado');

        }

    }
    catch {

        alert('Backup inválido.');

    }
    e.target.value = '';

};

render();

