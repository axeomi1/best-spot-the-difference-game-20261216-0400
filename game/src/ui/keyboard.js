// Keyboard controls: H hint, M mute, Esc menu, 1–4 jump into a
// mode from the menu screen.
export function bindKeyboard(handlers) {
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const key = e.key.toLowerCase();
    if (key === 'h') handlers.onHint();
    else if (key === 'm') handlers.onMute();
    else if (key === 'escape') handlers.onMenu();
    else if (['1', '2', '3', '4'].includes(key)) handlers.onModeKey(Number(key) - 1);
  });
}
