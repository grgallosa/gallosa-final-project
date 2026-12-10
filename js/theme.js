// Apply the saved theme before paint; the page remains usable if storage is blocked.
try {
  const savedTheme = localStorage.getItem('portfolio-theme');
  const theme = savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content', theme === 'dark' ? '#121212' : '#ffffff'
  );
} catch {}
