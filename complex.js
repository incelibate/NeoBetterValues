/* Complex (multi-answer) quiz. It walks the same question tree as quiz.js, but after each answer the
   person can add another position in the same category (already-chosen positions are hidden). */
let questionsByCategory = {};
const categoryOrder = ["economics","resource_management","culture","authority","nation","foreign","technology",
    "social_control","territorial_organization","philosophical_values","ethical_values","praxis_ideologies"];
let catIndex = 0;
let currentQuestions = {};
let results = {};            // category -> [value ids]
let history = [];
let screen = { type: 'intro' };

function localized(obj, textKey) {
    if (!obj) return '';
    const lang = (typeof I18n !== 'undefined') ? I18n.currentLanguage : 'en';
    const def = (typeof I18n !== 'undefined') ? I18n.defaultLanguage : 'en';
    if (typeof obj[lang] === 'string' && obj[lang].trim()) return obj[lang];
    if (typeof obj[def] === 'string' && obj[def].trim()) return obj[def];
    return obj[textKey || 'text'] || '';
}

function tr(key, fallback) { try { const s = I18n.t(key); return s && s !== key ? s : fallback; } catch (e) { return fallback; } }
const category = () => categoryOrder[catIndex];
const chosen = () => new Set(results[category()] || []);

function loadCategoryMap(cat) {
    currentQuestions = {};
    (questionsByCategory[cat] || []).forEach(q => { currentQuestions[q.id] = q; });
}

function nodeAvailable(id) {
    const node = currentQuestions[id];
    if (!node || !node.options) return !chosen().has(id);   // an endpoint value
    return node.options.some(o => nodeAvailable(o.next));
}

function rootId() { return (questionsByCategory[category()] || [])[0].id; }
function canAddAnother() { loadCategoryMap(category()); return nodeAvailable(rootId()); }

function snapshot() { history.push({ catIndex, results: JSON.parse(JSON.stringify(results)), screen: { ...screen } }); }

function show(newScreen) { screen = newScreen; render(); }

function startCategory() { loadCategoryMap(category()); show({ type: 'question', nodeId: rootId() }); }

function chooseOption(nextId) {
    snapshot();
    const node = currentQuestions[nextId];
    if (!node || !node.options) {
        const cat = category();
        results[cat] = [...(results[cat] || []), nextId];
        show({ type: 'added', value: nextId });
    } else {
        show({ type: 'question', nodeId: nextId });
    }
}

function nextCategory() {
    snapshot();
    catIndex++;
    if (catIndex >= categoryOrder.length) { finish(); return; }
    startCategory();
}

function skipCategory() { nextCategory(); }

function addAnother() { snapshot(); startCategory(); }

function finish() {
    localStorage.setItem('quizResultsMulti', JSON.stringify(results));
    window.location.href = 'complex-results.html';
}

function previous() {
    if (!history.length) { window.location.href = 'index.html'; return; }
    const prev = history.pop();
    catIndex = prev.catIndex; results = prev.results; screen = prev.screen;
    if (screen.type !== 'intro') loadCategoryMap(category());
    render();
}

function button(label, onclick, extraClass) {
    const b = document.createElement('button');
    b.innerText = label;
    if (extraClass) b.className = extraClass;
    b.onclick = onclick;
    return b;
}

function render() {
    const q = document.getElementById('question');
    const buttons = document.getElementById('buttons');
    const extra = document.getElementById('extra');
    const progress = document.getElementById('progress');
    buttons.innerHTML = ''; extra.innerHTML = ''; buttons.classList.remove('multi-column');

    if (screen.type === 'intro') {
        progress.innerText = '';
        q.innerText = tr('complexInstruction', 'Complex mode lets you pick more than one answer in each category.');
        buttons.appendChild(button(tr('continue', 'Continue'), () => { snapshot(); startCategory(); }));
        buttons.appendChild(button(tr('back', 'Back'), () => { window.location.href = 'index.html'; }));
        updateBack(); return;
    }

    const cat = category();
    const picked = results[cat] || [];
    progress.innerText = tr('categoryProgress', 'Category {n} of {total}')
        .replace('{n}', catIndex + 1).replace('{total}', categoryOrder.length) + '  \u00b7  ' + I18n.getCategoryTitle(cat);

    if (picked.length) {
        const strip = document.createElement('div');
        strip.className = 'complex-picked';
        picked.forEach(id => {
            const chip = document.createElement('span');
            chip.className = 'complex-chip';
            chip.appendChild(createValueIcon(cat, id, 'complex-chip-icon', I18n.getValueName(cat, id)));
            const t = document.createElement('span'); t.innerText = I18n.getValueName(cat, id); chip.appendChild(t);
            strip.appendChild(chip);
        });
        extra.appendChild(strip);
    }

    if (screen.type === 'added') {
        const id = screen.value;
        q.innerText = tr('youAdded', 'You added:') + ' ' + I18n.getValueName(cat, id);
        const icon = createValueIcon(cat, id, 'complex-added-icon', I18n.getValueName(cat, id));
        extra.insertBefore(icon, extra.firstChild);
        if (canAddAnother()) buttons.appendChild(button(tr('addAnotherPosition', 'Add another position in this category'), addAnother));
        const last = catIndex === categoryOrder.length - 1;
        buttons.appendChild(button(last ? tr('seeResults', 'See results') : tr('nextCategory', 'Next category'), nextCategory));
        updateBack(); return;
    }

    // a question
    const node = currentQuestions[screen.nodeId];
    q.innerText = localized(node);
    const options = (node.options || []).filter(o => nodeAvailable(o.next));
    if (options.length > 3) buttons.classList.add('multi-column');
    options.forEach(o => buttons.appendChild(button(localized(o), () => chooseOption(o.next))));
    if (screen.nodeId === rootId()) {
        buttons.appendChild(button(picked.length ? tr('doneWithCategory', 'Done with this category') : tr('skipCategory', 'Skip this category'),
            picked.length ? nextCategory : skipCategory, 'complex-secondary'));
    }
    updateBack();
}

function updateBack() {
    const b = document.getElementById('back-button');
    if (b) b.innerText = history.length ? tr('prevQuestion', 'Previous Question') : tr('backToMenu', 'Back to menu');
}

function initComplex() {
    fetch('questions_tree.json').then(r => r.json()).then(d => { questionsByCategory = d; render(); })
        .catch(() => { document.getElementById('question').innerText = 'Error loading the question tree. Serve the site over http(s).'; });
}

document.addEventListener('DOMContentLoaded', initComplex);
window.addEventListener('languageChanged', () => { if (Object.keys(questionsByCategory).length) render(); });
