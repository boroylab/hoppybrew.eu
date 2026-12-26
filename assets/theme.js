// Light or dark: the computer's setting, until the button says otherwise.
// Everything that depends on it asks one media question, so a choice only
// rewrites that question. Here in the head, so the page never flashes.
var theme = (function () {
  var KEY = 'hoppybrew-site-theme'
  var system = window.matchMedia('(prefers-color-scheme: dark)')
  var chosen = null
  try { chosen = localStorage.getItem(KEY) } catch (e) {}
  if (chosen !== 'light' && chosen !== 'dark') chosen = null

  function isDark() { return chosen ? chosen === 'dark' : system.matches }
  function apply() {
    document.querySelectorAll('[media*="prefers-color-scheme"], [data-for]').forEach(function (el) {
      if (!el.dataset.for) el.dataset.for = el.media.indexOf('dark') > 0 ? 'dark' : 'light'
      el.media = !chosen ? '(prefers-color-scheme: ' + el.dataset.for + ')' : el.dataset.for === chosen ? 'all' : 'not all'
    })
    document.querySelector('meta[name="color-scheme"]').content = chosen || 'light dark'
  }
  function toggle() {
    var next = isDark() ? 'light' : 'dark'
    // The same as the computer's: follow the computer again.
    chosen = next === (system.matches ? 'dark' : 'light') ? null : next
    try {
      if (chosen) localStorage.setItem(KEY, chosen)
      else localStorage.removeItem(KEY)
    } catch (e) {}
    apply()
  }
  apply()
  return { isDark: isDark, apply: apply, toggle: toggle, system: system }
})()
