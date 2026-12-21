document.querySelectorAll('.menu-toggle').forEach((toggle) => {
  const menu = document.getElementById(toggle.getAttribute('aria-controls'))
  let closeTimer

  const openMenu = () => {
    clearTimeout(closeTimer)
    menu.hidden = false
    requestAnimationFrame(() => menu.classList.add('is-open'))
    toggle.setAttribute('aria-expanded', 'true')
  }

  const closeMenu = () => {
    clearTimeout(closeTimer)
    menu.classList.remove('is-open')
    toggle.setAttribute('aria-expanded', 'false')
    closeTimer = setTimeout(() => {
      menu.hidden = true
    }, 300)
  }

  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') closeMenu()
    else openMenu()
  })

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-wrap') && toggle.getAttribute('aria-expanded') === 'true')
      closeMenu()
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu()
      toggle.focus()
    }
  })
})
