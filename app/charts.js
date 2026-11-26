// Small SVG charts, drawn by hand: no chart library, no network.
// donut() turns category totals into a ring; hbar() draws one horizontal
// bar; compareBars() draws a paired October/November comparison.

export function donut(segments, size = 220) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  if (total <= 0) return '<p class="muted">No spending recorded yet.</p>';
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 26;
  let angle = -Math.PI / 2;
  const paths = segments.map((seg) => {
    const frac = seg.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${seg.color}"><title>${seg.label}: ¥${seg.value.toLocaleString('en-US')}</title></path>`;
  });
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category" class="donut">${paths.join('')}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">¥${total.toLocaleString('en-US')}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-label">spent</text></svg>`;
}

export function hbar(value, max, color) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return `<span class="bar"><span class="bar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></span></span>`;
}

export function compareBars(rows) {
  // rows: [{label, oct, nov}] — paired bars, October grey, November blue.
  const max = Math.max(1, ...rows.flatMap((r) => [r.oct, r.nov]));
  return rows
    .map((r) => {
      const ow = ((r.oct / max) * 100).toFixed(1);
      const nw = ((r.nov / max) * 100).toFixed(1);
      return `<div class="compare-row">
        <div class="compare-label">${r.label}</div>
        <div class="compare-bars">
          <div class="compare-line"><span class="compare-oct" style="width:${ow}%"></span><span class="compare-val">¥${r.oct.toLocaleString('en-US')}</span></div>
          <div class="compare-line"><span class="compare-nov" style="width:${nw}%"></span><span class="compare-val">¥${r.nov.toLocaleString('en-US')}</span></div>
        </div>
      </div>`;
    })
    .join('');
}
