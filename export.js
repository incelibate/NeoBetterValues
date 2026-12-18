/* NeoBetterValues v1.3: shared helpers for exporting results as an image and sharing results by link. */
const NBV = (function () {
    const VERSION = 'v1.3';

    function cssVar(name, fallback) {
        const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
        return v || fallback;
    }

    function t(key, fallback) {
        try { const s = I18n.t(key); return (s && s !== key) ? s : fallback; } catch (e) { return fallback; }
    }

    /* ---------- results in the URL (share links) ---------- */
    function encodeResults(results) {
        return btoa(unescape(encodeURIComponent(JSON.stringify(results))));
    }

    function decodeResults(text) {
        try { return JSON.parse(decodeURIComponent(escape(atob(text)))); } catch (e) { return null; }
    }

    function sharedResults() {
        const m = /[#&]r=([^&]+)/.exec(location.hash || '');
        return m ? decodeResults(decodeURIComponent(m[1])) : null;
    }

    function isShared() { return !!sharedResults(); }

    function activeResults() {
        return sharedResults() || JSON.parse(localStorage.getItem('quizResults') || '{}');
    }

    function shareUrl(results) {
        const base = location.href.split('#')[0].split('?')[0].replace(/[^/]*$/, 'results.html');
        return base + '#r=' + encodeURIComponent(encodeResults(results));
    }

    async function copyShareLink(results, button) {
        const url = shareUrl(results);
        let ok = false;
        try { await navigator.clipboard.writeText(url); ok = true; } catch (e) { /* fall through */ }
        if (!ok) { window.prompt(t('copyShareLink', 'Copy share link'), url); return; }
        if (button) {
            const original = button.innerText;
            button.innerText = t('linkCopied', 'Link copied!');
            setTimeout(() => { button.innerText = original; }, 1800);
        }
    }

    /* ---------- export results as a PNG ---------- */
    function roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    function wrapText(ctx, text, maxWidth, maxLines) {
        const words = String(text).split(/\s+/);
        const lines = [];
        let line = '';
        for (const word of words) {
            const test = line ? line + ' ' + word : word;
            if (ctx.measureText(test).width <= maxWidth || !line) { line = test; }
            else { lines.push(line); line = word; }
        }
        if (line) lines.push(line);
        if (lines.length > maxLines) {
            lines.length = maxLines;
            lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, '') + '\u2026';
        }
        return lines;
    }

    function loadImage(src) {
        return new Promise(resolve => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
        });
    }

    function readLabel(id) {
        const el = document.getElementById(id);
        if (!el || el.style.display === 'none') return null;
        const text = (el.innerText || '').split('\n')[0].trim();
        if (!text) return null;
        const cs = getComputedStyle(el);
        const bg = cs.backgroundColor;
        const hasBg = bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
        return { text, color: hasBg ? bg : cs.borderColor || cs.color, filled: hasBg };
    }

    async function exportImage(results) {
        const FONT = '"Quicksand", "Nunito", system-ui, -apple-system, "Segoe UI", sans-serif';
        const bgColor = cssVar('--bg-color', '#18181b');
        const cardBg = cssVar('--card-bg', '#27272a');
        const cardBorder = cssVar('--card-border', '#3f3f46');
        const textPrimary = cssVar('--text-primary', '#fafafa');
        const textDim = cssVar('--text-dim', '#a1a1aa');
        const accent = cssVar('--accent-primary', '#e4e4e7');

        const entries = [];
        categories.forEach(c => {
            const v = results && results[c];
            (Array.isArray(v) ? v : (v ? [v] : [])).forEach(id => entries.push({ category: c, id }));
        });
        const primary = readLabel('label');
        const secondary = readLabel('secondary-label');

        const W = 1200, PAD = 60, GAP = 20, COLS = 4;
        const cardW = Math.floor((W - PAD * 2 - GAP * (COLS - 1)) / COLS);
        const cardH = 214;
        const rows = Math.max(1, Math.ceil(entries.length / COLS));
        let y = PAD;
        const headerH = 76;
        const primaryH = primary ? 124 : 0;
        const secondaryH = secondary ? 78 : 0;
        const H = PAD + headerH + 28 + primaryH + (primary ? 18 : 0) + secondaryH + (secondary ? 34 : 18)
                  + rows * cardH + (rows - 1) * GAP + 70 + PAD / 2;

        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, W, H);

        // header
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = textPrimary;
        ctx.font = `800 46px ${FONT}`;
        ctx.textAlign = 'left';
        ctx.fillText('NeoBetterValues', PAD, y + 44);
        const titleW = ctx.measureText('NeoBetterValues').width;
        ctx.font = `800 20px ${FONT}`;
        const vW = ctx.measureText(VERSION).width + 28;
        roundRect(ctx, PAD + titleW + 16, y + 14, vW, 36, 18);
        ctx.fillStyle = cardBg; ctx.fill();
        ctx.strokeStyle = cardBorder; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = textDim; ctx.textAlign = 'center';
        ctx.fillText(VERSION, PAD + titleW + 16 + vW / 2, y + 39);
        ctx.textAlign = 'right';
        ctx.fillStyle = textDim;
        ctx.font = `600 20px ${FONT}`;
        ctx.fillText(new Date().toLocaleDateString(), W - PAD, y + 40);
        y += headerH + 28;

        // primary result
        if (primary) {
            roundRect(ctx, PAD, y, W - PAD * 2, primaryH, 28);
            ctx.fillStyle = primary.filled ? primary.color : cardBg; ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            let size = 58;
            ctx.font = `800 ${size}px ${FONT}`;
            while (ctx.measureText(primary.text).width > W - PAD * 2 - 60 && size > 28) { size -= 2; ctx.font = `800 ${size}px ${FONT}`; }
            ctx.fillText(primary.text, W / 2, y + primaryH / 2 + size * 0.34);
            y += primaryH + 18;
        }
        if (secondary) {
            roundRect(ctx, PAD + 40, y, W - PAD * 2 - 80, secondaryH - 14, 22);
            ctx.lineWidth = 3;
            ctx.strokeStyle = secondary.color; ctx.stroke();
            ctx.fillStyle = textPrimary;
            ctx.textAlign = 'center';
            let size = 26;
            ctx.font = `700 ${size}px ${FONT}`;
            while (ctx.measureText(secondary.text).width > W - PAD * 2 - 140 && size > 14) { size -= 1; ctx.font = `700 ${size}px ${FONT}`; }
            ctx.fillText(secondary.text, W / 2, y + (secondaryH - 14) / 2 + size * 0.34);
            y += secondaryH + 20;
        } else {
            y += 18;
        }

        // value cards
        const images = await Promise.all(entries.map(e => loadImage(getValueIconPath(e.category, e.id))));
        entries.forEach((e, i) => {
            const col = i % COLS, row = Math.floor(i / COLS);
            const x = PAD + col * (cardW + GAP);
            const cy = y + row * (cardH + GAP);
            roundRect(ctx, x, cy, cardW, cardH, 22);
            ctx.fillStyle = cardBg; ctx.fill();
            ctx.lineWidth = 2; ctx.strokeStyle = cardBorder; ctx.stroke();

            const size = 92;
            const ix = x + (cardW - size) / 2, iy = cy + 18;
            const img = images[i];
            if (img) {
                try { ctx.drawImage(img, ix, iy, size, size); } catch (err) { /* ignore a single bad icon */ }
            } else {
                ctx.beginPath(); ctx.arc(ix + size / 2, iy + size / 2, size / 2, 0, Math.PI * 2);
                ctx.fillStyle = cardBorder; ctx.fill();
                ctx.fillStyle = textDim; ctx.font = `800 24px ${FONT}`; ctx.textAlign = 'center';
                ctx.fillText('N/A', ix + size / 2, iy + size / 2 + 8);
            }

            ctx.textAlign = 'center';
            ctx.fillStyle = textPrimary;
            ctx.font = `800 22px ${FONT}`;
            const lines = wrapText(ctx, I18n.getValueName(e.category, e.id), cardW - 28, 2);
            lines.forEach((ln, li) => ctx.fillText(ln, x + cardW / 2, cy + 142 + li * 26));
            ctx.fillStyle = textDim;
            ctx.font = `600 15px ${FONT}`;
            ctx.fillText(String(I18n.getCategoryTitle(e.category)).toUpperCase(), x + cardW / 2, cy + cardH - 14);
        });

        // footer
        ctx.textAlign = 'center';
        ctx.fillStyle = textDim;
        ctx.font = `600 18px ${FONT}`;
        ctx.fillText(`NeoBetterValues ${VERSION}  \u00b7  ` + t('menuAttribution', 'Based on NeoValues \u00b7 CC BY-NC-SA 4.0'), W / 2, H - PAD / 2 - 4);

        try {
            const blob = await new Promise((resolve, reject) => {
                try { canvas.toBlob(b => b ? resolve(b) : reject(new Error('empty')), 'image/png'); } catch (err) { reject(err); }
            });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'neobettervalues-result.png';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        } catch (err) {
            alert(t('exportFailed', 'Could not create the image. Open the site over http(s) and try again.'));
        }
    }

    return { VERSION, activeResults, isShared, shareUrl, copyShareLink, exportImage, encodeResults, decodeResults };
})();
