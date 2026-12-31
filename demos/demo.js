/* Compartido por las demos: toma el idioma de la página y le avisa el alto al visor */
{
  const raiz = document.documentElement;
  const idioma = l => { raiz.lang = raiz.dataset.lang = l === 'en' ? 'en' : 'es'; };
  idioma(new URLSearchParams(location.search).get('lang'));
  addEventListener('message', e => { if (e.source === parent && e.data?.idioma) idioma(e.data.idioma); });
  if (parent !== window) new ResizeObserver(() => parent.postMessage({ alto: document.body.offsetHeight }, '*')).observe(document.body);
}
