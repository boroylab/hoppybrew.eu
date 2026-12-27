// The light and dark button says what a press gives.
;(function () {
  var button = document.getElementById('theme')
  var SUN = 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4'
  var MOON = 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'
  function draw() {
    var dark = theme.isDark()
    button.querySelector('path').setAttribute('d', dark ? SUN : MOON)
    button.querySelector('span').textContent = dark ? button.dataset.light : button.dataset.dark
  }
  // The pictures below the button were not there yet when the head ran.
  theme.apply()
  draw()
  button.hidden = false
  button.addEventListener('click', function () { theme.toggle(); draw() })
  theme.system.addEventListener('change', draw)
})()

// Copy buttons. Inline, no network requests.
document.querySelectorAll('button[data-copy]').forEach(function (button) {
  var label = button.textContent
  button.addEventListener('click', function () {
    var text = document.getElementById(button.dataset.copy).innerText
    navigator.clipboard.writeText(text).then(function () {
      button.textContent = button.dataset.done
      setTimeout(function () { button.textContent = label }, 1500)
    })
  })
})

// A link to one computer's steps (install/#pi) opens them.
;(function () {
  var asked = location.hash && document.getElementById(location.hash.slice(1))
  if (asked && asked.tagName === 'DETAILS') asked.open = true
})()

// The language menu closes on a press beside it, and with Escape.
;(function () {
  var menu = document.getElementById('lang')
  document.addEventListener('click', function (event) { if (!menu.contains(event.target)) menu.open = false })
  menu.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !menu.open) return
    menu.open = false
    menu.querySelector('summary').focus()
  })
})()
