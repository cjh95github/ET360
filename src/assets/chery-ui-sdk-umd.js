;(function (t, e) {
  typeof exports == 'object' && typeof module < 'u'
    ? e(exports, require('vue'))
    : typeof define == 'function' && define.amd
      ? define(['exports', 'vue'], e)
      : ((t = typeof globalThis < 'u' ? globalThis : t || self), e((t.CheryUiSDK = {}), t.Vue))
})(this, function (t, e) {
  'use strict'
  const d = e.defineComponent({
    __name: 'CheryUiModalComponent',
    setup(n) {
      return (i, o) => {
        const l = e.resolveComponent('Button')
        return (
          e.openBlock(),
          e.createElementBlock('div', null, [
            o[1] || (o[1] = e.createElementVNode('h1', null, 'hgah', -1)),
            e.createVNode(l, null, {
              default: e.withCtx(() => o[0] || (o[0] = [e.createTextVNode('hhh')])),
              _: 1
            })
          ])
        )
      }
    }
  })

  function p() {
    const n = document.createElement('button')
    ;(n.textContent = '点击我'),
      (n.style.position = 'fixed'),
      (n.style.right = '20px'),
      (n.style.bottom = '20px'),
      document.body.appendChild(n),
      n.addEventListener('click', () => {
        const i = document.createElement('div')
        document.body.appendChild(i), e.createApp(d).mount(i)
      })
  }

  ;(t.initSDK = p), Object.defineProperty(t, Symbol.toStringTag, { value: 'Module' })
})
