export function getTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.localStorage.getItem('nova-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

export function saveTheme(theme: string) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('nova-theme', theme);
}

export function formatDate(dateString: string) {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(dateString));
}
