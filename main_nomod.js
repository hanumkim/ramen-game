if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGame);
} else {
  window.initGame();
}