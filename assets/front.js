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

// The chart of a film's steps: the step on screen lights up, and pressing one plays
// just that part and then waits. Without this script a step opens the film there.
;(function () {
  document.querySelectorAll('.flow').forEach(function (flow) {
    var film = document.getElementById('film-' + flow.dataset.film)
    var steps = Array.from(flow.querySelectorAll('a'))
    var stopAt = null
    function show() {
      var now = film.currentTime + .05
      steps.forEach(function (step) {
        if (now >= +step.dataset.from && now < +step.dataset.to) step.setAttribute('aria-current', 'step')
        else step.removeAttribute('aria-current')
      })
    }
    film.addEventListener('timeupdate', function () {
      if (stopAt !== null && !film.seeking && film.currentTime >= stopAt) {
        stopAt = null
        film.pause()
        return // the step stays lit
      }
      show()
    })
    steps.forEach(function (step) {
      step.addEventListener('click', function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return
        event.preventDefault()
        // It fades into the next step at the end: stop before that.
        stopAt = null
        var start = function () {
          film.currentTime = +step.dataset.from + .4
          stopAt = +step.dataset.to - .4
          show()
          var started = film.play()
          if (started) started.catch(function () {})
        }
        if (film.readyState) start()
        else {
          film.addEventListener('loadedmetadata', start, { once: true })
          film.load()
        }
        var box = film.getBoundingClientRect()
        if (box.top < 0 || box.bottom > window.innerHeight) film.scrollIntoView({ block: 'center' })
      })
    })
  })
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
