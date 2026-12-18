/* Multi-answer ("complex") matching. The simple test is untouched; this only scores results where each
   category can hold several chosen values. It reuses the same subcategory similarity and incompatibility
   rules and the same dimension weights as results.html. */
const NBVComplex = (function () {
    const dimensionWeights = { philosophical_values: 1.2, ethical_values: 1.2, praxis_ideologies: 1.2 };

    function asArray(x) { return Array.isArray(x) ? x : (x == null || x === '' ? [] : [x]); }

    function categoryMatch(category, allowed, userVal) {
        if (allowed.includes(userVal)) return { points: 1, exact: true, incompatible: false };
        const groups = subCategories[category] || {};
        const userGroup = Object.keys(groups).find(g => groups[g].includes(userVal));
        if (!userGroup) return { points: 0, exact: false, incompatible: false };
        const allowedGroups = allowed.map(v => Object.keys(groups).find(g => groups[g].includes(v))).filter(Boolean);
        const shares = allowedGroups.some(g => g === userGroup);
        const incompatible = allowedGroups.length > 0 && allowedGroups.every(reqGroup => {
            const a = incompatibleSubCategories[userGroup] || [];
            const b = incompatibleSubCategories[reqGroup] || [];
            return a.includes(reqGroup) || b.includes(userGroup);
        });
        return { points: shares ? 0.35 : 0, exact: false, incompatible };
    }

    // results: { category: [valueId, ...] }
    function rank(results) {
        const answered = categories.filter(c => asArray(results[c]).length);
        const scored = Object.entries(ideologies).map(([name, requirements]) => {
            let weighted = 0, available = 0, matchedCategories = 0, matchedDimensions = new Set(), exactHits = 0;
            let allIncompatible = false;
            for (const [category, requirement] of Object.entries(requirements)) {
                if (!categories.includes(category)) continue;
                const picks = asArray(results[category]);
                if (!picks.length) continue;
                const allowed = asArray(requirement);
                const weight = dimensionWeights[category] || 1;
                const per = picks.map(v => categoryMatch(category, allowed, v));
                const precision = per.reduce((n, m) => n + m.points, 0) / picks.length;
                const hits = per.filter(m => m.exact).length;
                const recall = allowed.length ? Math.min(1, hits / allowed.length) : 0;
                const catScore = 0.75 * precision + 0.25 * recall;
                available += weight;
                if (per.every(m => m.incompatible)) allIncompatible = true;
                if (catScore > 0) {
                    weighted += catScore * weight;
                    matchedCategories++;
                    exactHits += hits;
                    if (dimensionWeights[category]) matchedDimensions.add(category);
                }
            }
            const base = available > 0 ? (weighted / available) * 100 : 0;
            const bonus = matchedDimensions.size * 3;
            const isBlackSheep = typeof blackSheepIdeologies !== 'undefined' && blackSheepIdeologies.has(name);
            const adjusted = isBlackSheep ? Math.max(0, (base + bonus - 18) * 0.72) : Math.min(100, base + bonus);
            return { label: name, score: allIncompatible ? 0 : adjusted, percentage: Math.round(allIncompatible ? 0 : adjusted),
                     matchedCategories, matchedDimensions: matchedDimensions.size, exactHits };
        }).filter(r => r.matchedCategories >= 2 && r.score > 0)
          .sort((a, b) => b.percentage - a.percentage || b.exactHits - a.exactHits || b.matchedDimensions - a.matchedDimensions || a.label.localeCompare(b.label));
        return { ranking: scored, answeredCount: answered.length };
    }

    function flatten(results) {
        const out = [];
        categories.forEach(c => asArray(results[c]).forEach(id => out.push({ category: c, id })));
        return out;
    }

    return { rank, flatten, asArray };
})();
