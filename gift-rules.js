(() => {
  const frame = document.getElementById('chb-gift-rules-frame');
  if (!frame) return;
  const messageType = 'chb-gift-rules:size';
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow || event.data?.type !== messageType) return;
    const height = Math.ceil(Number(event.data.height));
    if (!Number.isFinite(height) || height < 100 || height > 30000) return;
    if (Math.abs(frame.getBoundingClientRect().height - height) > 1) frame.style.height = height + 'px';
  });
  const measure = () => frame.contentWindow?.postMessage({ type: 'chb-gift-rules:measure' }, location.origin);
  frame.addEventListener('load', measure);
  measure();
})();
