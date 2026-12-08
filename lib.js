// Funções compartilhadas pelo redirecionamento (404.html) e pelo painel.
window.LINKS = {
  REPO: 'Elam-Eu-sou-a-Mudanca/redirect',
  DOMINIO: 'redirect.eusouamudanca.com',
  UTMS: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'],
  RESERVADOS: ['painel', 'links', 'lib', 'index', '404', 'cname', 'readme'],

  // Só letras minúsculas sem acento, números, hífen e underline.
  slugValido(s) { return /^[a-z0-9_-]{1,60}$/.test(s) && !this.RESERVADOS.includes(s); },

  // Link final = destino (sem UTMs) + UTMs salvos + parâmetros que vieram no clique (fbclid, gclid...).
  // Os UTMs salvos sempre vencem.
  linkFinal(l, extra) {
    let destino = l.destino || '';
    let frag = '';
    const h = destino.indexOf('#');
    if (h >= 0) { frag = destino.slice(h); destino = destino.slice(0, h); }
    let base = destino, query = '';
    const q = destino.indexOf('?');
    if (q >= 0) { base = destino.slice(0, q); query = destino.slice(q + 1); }
    const chave = (p) => decodeURIComponent(p.split('=')[0] || '').toLowerCase();
    let pares = query.split('&').filter((p) => p && !this.UTMS.includes(chave(p)));
    for (const u of this.UTMS) if (l[u]) pares.push(u + '=' + encodeURIComponent(l[u]));
    const tem = pares.map(chave);
    for (const p of (extra || '').replace(/^\?/, '').split('&')) {
      if (p && !tem.includes(chave(p))) pares.push(p);
    }
    return base + (pares.length ? '?' + pares.join('&') : '') + frag;
  },

  curto(slug) { return 'https://' + this.DOMINIO + '/' + slug; }
};
