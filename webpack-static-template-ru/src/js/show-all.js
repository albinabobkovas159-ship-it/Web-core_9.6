document.addEventListener('DOMContentLoaded', function () {
  ;['brands', 'devices'].forEach((block) => {
    const button = document.querySelector(`.${block}__show-all`)
    const wrapper = document.querySelector(`.${block}__swiper`)
    const text = document.querySelector(`.${block}__text`)

    button.addEventListener('click', function () {
      const expanded = wrapper.classList.toggle('expanded')

      button.classList.toggle('expanded', expanded)

      text.textContent = expanded ? 'Скрыть' : 'Показать всё'
    })
  })
})