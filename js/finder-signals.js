// Only fixed action codes. The lookup address stays in Finder.
export function finderSignal(form, code) {
  try {
    if (!['events', 'replay'].includes(localStorage.getItem('trace_analytics_consent')) ||
        localStorage.getItem('tl_notrack') || new URLSearchParams(location.search).has('notrack')) return;
    const event = new CustomEvent('tl:finder', { detail: code, bubbles: true });
    form.dispatchEvent(event);
    // An automatic lookup may finish before the consented counter loads.
    if (!event.tlHandled && !document.getElementById('trace-counter')?.dataset.started) {
      form.tlPending ??= [];
      if (form.tlPending.length < 12) form.tlPending.push(code);
    }
  } catch { /* Analytics never blocks the tool. */ }
}
