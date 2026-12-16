import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

document.addEventListener('DOMContentLoaded', function () {
  let swiper
  function initSwiper() {
    if (window.innerWidth < 768) {
      if (!swiper) {
        swiper = new Swiper('.devices.swiper', {
          modules: [Pagination],
          direction: 'horizontal',
          loop: false,
          speed: 500,
          spaceBetween: 0,
          slidesPerView: 'auto',
          pagination: {
            el: '.devices .swiper-pagination',
            type: 'bullets'
          }
        })
      }
    } else {
      if (swiper) {
        swiper.destroy(true, true)
        swiper = null
      }
    }
  }

  initSwiper()

  window.addEventListener('resize', initSwiper)

  const showAll = document.querySelector('.devices__show-all')
  const devices = document.querySelector('.devices__swiper')
  const buttonText = document.querySelector('.devices__text')

  showAll.addEventListener('click', function () {
    devices.classList.toggle('expanded')
    showAll.classList.toggle('expanded')

    if (devices.classList.contains('expanded')) {
      buttonText.textContent = 'Скрыть'
    } else {
      buttonText.textContent = 'Показать всё'
    }
  })
})
