import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

const swipers = {}

document.addEventListener('DOMContentLoaded', function () {
  ;['brands', 'devices', 'prices__mobile'].forEach((block) => {
    initSwiper(block)
  })
})

window.addEventListener('resize', function () {
  ;['brands', 'devices', 'prices__mobile'].forEach((block) => {
    initSwiper(block)
  })
})

function initSwiper(block) {
  if (window.innerWidth < 768) {
    if (!swipers[block]) {
      swipers[block] = new Swiper(`.${block}.swiper`, {
        modules: [Pagination],
        direction: 'horizontal',
        loop: false,
        speed: 500,
        spaceBetween: 0,
        slidesPerView: 'auto',
        pagination: {
          el: `.${block} .swiper-pagination`,
          type: 'bullets',
          clickable: true
        }
      })
    }
  } else {
    if (swipers[block]) {
      swipers[block].destroy(true, true)
      swipers[block] = null
    }
  }
}
