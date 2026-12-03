window.__ModuleLoader__.load({
  id: 'dsh-dark-mode',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'day-night-theme'

    const CSS = `
/* Sidebar-foot switch: a labelled row in the expanded sidebar, a 36px round
   target in the collapsed rail. */
.dnt-toggle {
  display: inline-flex;
  flex: none;
  align-self: center;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  cursor: pointer;
}
.dnt-toggle-wide {
  justify-content: flex-start;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: 42px;
  padding: 0 10px 0 8px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 20px;
}
@media (hover: hover) {
  .dnt-toggle:hover { background: var(--dsw-alias-interactive-bg-hover); }
}
.dnt-toggle:active { background: var(--dsw-alias-interactive-bg-active); }
.dnt-icon { display: inline-flex; align-items: center; justify-content: center; }
.dnt-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
`

    const DICT = {
      en: {
        'label.mode': 'Dark mode',
        'mode.light': 'Light',
        'mode.dark': 'Dark',
        'action.toLight': 'Switch to light mode',
        'action.toDark': 'Switch to dark mode',
      },
      zh: {
        'label.mode': '深色模式',
        'mode.light': '浅色',
        'mode.dark': '深色',
        'action.toLight': '切换到浅色模式',
        'action.toDark': '切换到深色模式',
      },
    }

    const SunIcon = ({ size }) => h('svg', {
      width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true,
    },
    h('circle', { cx: 12, cy: 12, r: 4.4, stroke: 'currentColor', strokeWidth: 1.5 }),
    h('path', {
      d: 'M12 3.1v2.1M12 18.8v2.1M3.1 12h2.1M18.8 12h2.1M5.7 5.7l1.5 1.5M16.8 16.8l1.5 1.5M18.3 5.7l-1.5 1.5M7.2 16.8l-1.5 1.5',
      stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round',
    }))

    const MoonIcon = ({ size }) => h('svg', {
      width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true,
    },
    h('path', {
      d: 'M20.2 14.3A8.5 8.5 0 1 1 9.7 3.8a6.9 6.9 0 0 0 10.5 10.5Z',
      stroke: 'currentColor', strokeWidth: 1.5, strokeLinejoin: 'round',
    }))

    /** Sidebar-foot switch between the light and dark appearance themes. */
    function DayNightToggle({ wide, t }) {
      const [scheme, setScheme] = React.useState(() => ctx.theme.getTheme().active.colorScheme)
      React.useEffect(
        () => ctx.on('theme/change', snapshot => { setScheme(snapshot.active.colorScheme) }),
        [],
      )
      const tr = typeof t === 'function' ? t : key => DICT.en[key] ?? key
      const dark = scheme === 'dark'
      const action = dark ? tr('action.toLight') : tr('action.toDark')
      const name = dark ? tr('mode.dark') : tr('mode.light')
      return h(React.Fragment, null,
        h('style', { key: 'style' }, CSS),
        h('button', {
          key: 'button',
          type: 'button',
          role: 'switch',
          'aria-checked': dark,
          'aria-label': tr('label.mode'),
          className: wide ? 'dnt-toggle dnt-toggle-wide' : 'dnt-toggle',
          title: action,
          onClick: () => { ctx.theme.setTheme(dark ? 'light' : 'dark') },
        },
        h('span', { className: 'dnt-icon' }, dark
          ? h(MoonIcon, { size: 18 })
          : h(SunIcon, { size: 18 })),
        wide ? h('span', { className: 'dnt-label' }, name) : null),
      )
    }

    let ctx

    return {
      inject: ['slots', 'theme', 'locale'],
      apply(clientCtx) {
        ctx = clientCtx
        clientCtx.effect(() => clientCtx.locale.register(NS, DICT), 'day-night-theme: dictionary')
        clientCtx.slots.inject('sidebar.footer.action', () => clientCtx.slots.register({
          name: 'sidebar.footer.action',
          id: 'dark-mode',
          order: 20,
          locale: NS,
        }, DayNightToggle))
      },
    }
  },
})
