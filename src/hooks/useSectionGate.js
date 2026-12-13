import { useEffect } from 'react'

// Keeps a home section's content hidden while it only peeks in at the bottom of the screen, so jumping to a short
// section does not show the next one. It appears once its top passes SHOW_AT of the screen height (or the page is
// scrolled to the end, where short last sections cannot get that high), and hides again when scrolled back up.
const SHOW_AT = 0.7

export default function useSectionGate(route) {
  useEffect(() => {
    const sections = [...document.querySelectorAll('.section')]
    const update = () => {
      const h = window.innerHeight
      const atEnd = window.scrollY + h >= document.documentElement.scrollHeight - 2
      sections.forEach((el) => el.classList.toggle('waiting', !atEnd && el.getBoundingClientRect().top > h * SHOW_AT))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [route])
}
