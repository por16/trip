import { createPopper } from '@popperjs/core'

const vTooltip = {
  mounted(el: Element, binging: { value: string }) {
    const tooltip = document.createElement('div')
    tooltip.classList.add('tooltip')
    tooltip.textContent = binging.value
    document.body.appendChild(tooltip)

    const popper = createPopper(el, tooltip, {
      placement: 'bottom',
      modifiers: [
        {
          name: 'offset',
          options: {
            offset: [0, 10],
          },
        },
      ],
    })

    el.addEventListener('mouseenter', () => {
      popper.update()
      tooltip.style.display = 'block'
    })

    el.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none'
    })

    el.addEventListener('click', () => {
      tooltip.style.display = 'none'
    })
  },
}

export default vTooltip
