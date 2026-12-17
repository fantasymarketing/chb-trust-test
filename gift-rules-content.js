(() => {
  const content = document.querySelector('.chb-dual-health-event');
  if (!content || parent === window) return;
  let queued = false;
  const report = () => {
    queued = false;
    parent.postMessage({ type: 'chb-gift-rules:size', height: Math.ceil(content.getBoundingClientRect().height) }, location.origin);
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(report); } };
  new ResizeObserver(schedule).observe(content);
  window.addEventListener('load', schedule);
  window.addEventListener('resize', schedule);
  window.addEventListener('message', event => {
    if (event.origin === location.origin && event.source === parent && event.data?.type === 'chb-gift-rules:measure') schedule();
  });
  document.fonts?.ready.then(schedule);
  schedule();
})();
