document.addEventListener('DOMContentLoaded', function () {
  const content = document.querySelector('.about__content')
  const button = document.querySelector('.about__read-more')
  const buttonText = document.querySelector('.about__button-text')
  const icon = document.querySelector('.about__icon')

  button.addEventListener('click', function () {
    const isExpanded = content.classList.toggle('about__content--expanded')

    if (isExpanded) {
      buttonText.textContent = 'Скрыть'
      icon.classList.add('about__icon--rotated')
    } else {
      buttonText.textContent = 'Читать далее'
      icon.classList.remove('about__icon--rotated')
    }

    button.setAttribute('aria-expanded', isExpanded)
  })
})
