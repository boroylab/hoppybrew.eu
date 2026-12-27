// A film plays while it is on screen, one at a time. It is fetched only then, and does not
// start by itself for somebody who asked for less movement or less data.
;(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var saving = navigator.connection && navigator.connection.saveData
  if (calm || saving || !('IntersectionObserver' in window)) return
  var films = Array.from(document.querySelectorAll('.walkthrough video'))
  var visible = new Set()
  var ours = null // the film this script started
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) visible.add(entry.target)
      else visible.delete(entry.target)
    })
    var next = films.find(function (film) { return visible.has(film) }) || null
    if (next === ours) return
    films.forEach(function (film) { if (film !== next) film.pause() })
    ours = next
    var started = next && next.play()
    if (started) started.catch(function () {})
  }, { threshold: .6 })
  films.forEach(function (film) { observer.observe(film) })
})()

// Screenshots open large over the page. A click on the large one zooms in
// where you clicked. Without this script each one is a link to its picture.
;(function () {
  var viewer = document.getElementById('viewer')
  if (!viewer.showModal) return
  var links = Array.prototype.slice.call(document.querySelectorAll('.zoom'))
  var stage = document.getElementById('viewer-stage')
  var img = document.getElementById('viewer-img')
  var zoomButton = document.getElementById('viewer-zoom')
  var current = 0

  function setZoom(on, x, y) {
    var box = img.getBoundingClientRect()
    var fx = x === undefined ? .5 : (x - box.left) / box.width
    var fy = y === undefined ? .5 : (y - box.top) / box.height
    viewer.classList.toggle('zoomed', on)
    img.style.width = on ? Math.max(box.width * 2, img.naturalWidth / 2) + 'px' : ''
    zoomButton.textContent = on ? zoomButton.dataset.out : zoomButton.dataset.in
    zoomButton.setAttribute('aria-pressed', String(on))
    if (on) {
      stage.scrollLeft = img.offsetWidth * fx - stage.clientWidth / 2
      stage.scrollTop = img.offsetHeight * fy - stage.clientHeight / 2
    }
  }
  function show(index) {
    current = (index + links.length) % links.length
    var small = links[current].querySelector('img')
    var source = links[current].querySelector('source')
    setZoom(false)
    // The picture for the light or the dark page, whichever is on screen.
    img.src = window.matchMedia(source.media).matches ? source.srcset : small.getAttribute('src')
    img.alt = small.alt
    document.getElementById('viewer-title').textContent =
      links[current].closest('figure').querySelector('figcaption').textContent
  }

  links.forEach(function (link, index) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      show(index)
      viewer.showModal()
    })
  })
  img.addEventListener('click', function (event) {
    setZoom(!viewer.classList.contains('zoomed'), event.clientX, event.clientY)
  })
  zoomButton.addEventListener('click', function () { setZoom(!viewer.classList.contains('zoomed')) })
  stage.addEventListener('click', function (event) { if (event.target === stage) viewer.close() })
  document.getElementById('viewer-close').addEventListener('click', function () { viewer.close() })
  document.getElementById('viewer-prev').addEventListener('click', function () { show(current - 1) })
  document.getElementById('viewer-next').addEventListener('click', function () { show(current + 1) })
  viewer.addEventListener('keydown', function (event) {
    // Zoomed in, the arrow keys move the picture instead.
    if (viewer.classList.contains('zoomed')) return
    if (event.key === 'ArrowLeft') show(current - 1)
    if (event.key === 'ArrowRight') show(current + 1)
  })
})()
