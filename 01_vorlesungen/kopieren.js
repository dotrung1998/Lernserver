/*
  Kopierknopf für die Codeblöcke eines Übungsblatts. Jeder `pre` im Blatt
  bekommt oben rechts eine Schaltfläche, die seinen Inhalt in die
  Zwischenablage legt, danach kurz „Kopiert“ mit Haken.

  Was kopiert wird, richtet sich nach dem Block:
    Terminalfenster (```console)   nur die Befehle, ohne `$ ` und ohne Ausgaben
    Prompt an den Agenten (```prompt)   der Text ohne `› `
    alle übrigen                    der Text, wie er dasteht

  Der Knopf sitzt in einer Hülle `.kopierbar` um den `pre`, nicht im `pre`
  selbst: Der scrollt bei langen Zeilen seitwärts und nähme den Knopf mit.
  Läuft nach `git-szene.js`, damit auch die Blöcke in deren Anleitung schon
  an ihrem Platz stehen.
*/
(() => {
  const SYMBOL_KOPIEREN = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>'
  const SYMBOL_HAKEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'

  function text(pre) {
    if (pre.matches('.terminal.agent')) return pre.textContent.replace(/^\s*›\s*/, '').trim()
    if (pre.matches('.terminal')) {
      const befehle = [...pre.querySelectorAll('.eingabe')].map(e => e.textContent.replace(/^\$ /, ''))
      if (befehle.length) return befehle.join('\n')
    }
    return pre.textContent.replace(/\n$/, '')
  }

  async function kopiere(knopf, pre) {
    try {
      await navigator.clipboard.writeText(text(pre))
      knopf.classList.add('kopiert')
      knopf.innerHTML = `${SYMBOL_HAKEN}<span>Kopiert</span>`
    }
    catch {
      knopf.classList.remove('kopiert')
      knopf.innerHTML = `${SYMBOL_KOPIEREN}<span>Nicht möglich</span>`
    }
    clearTimeout(knopf.zeit)
    knopf.zeit = setTimeout(() => {
      knopf.classList.remove('kopiert')
      knopf.innerHTML = SYMBOL_KOPIEREN
    }, 1800)
  }

  for (const pre of document.querySelectorAll('.blatt pre')) {
    if (pre.parentElement.classList.contains('kopierbar')) continue
    // die Vorschau in <karten-zuordnung> bringt ihren eigenen Knopf „Kopieren“ mit
    if (pre.closest('karten-zuordnung')) continue
    const huelle = document.createElement('div')
    huelle.className = 'kopierbar'
    pre.replaceWith(huelle)
    huelle.append(pre)
    const knopf = document.createElement('button')
    knopf.type = 'button'
    knopf.className = 'kopier-knopf'
    knopf.title = knopf.ariaLabel = 'In die Zwischenablage kopieren'
    knopf.innerHTML = SYMBOL_KOPIEREN
    knopf.addEventListener('click', (e) => {
      // In einer git-szene führt ein Klick in die Anleitung sonst zu deren Schritt
      e.stopPropagation()
      kopiere(knopf, pre)
    })
    huelle.append(knopf)
  }
})()
