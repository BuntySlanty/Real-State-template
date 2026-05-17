const fs = require('node:fs/promises')

const base = 'http://127.0.0.1:9223'
const appUrl = 'http://127.0.0.1:5173/'
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function createTab() {
  const response = await fetch(`${base}/json/new?${encodeURIComponent(appUrl)}`, { method: 'PUT' })
  if (!response.ok) throw new Error(`Could not create Chrome tab: ${response.status}`)
  return response.json()
}

async function connect(wsUrl) {
  const ws = new WebSocket(wsUrl)
  const events = []
  const pending = new Map()
  let nextId = 1

  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', reject, { once: true })
  })

  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data)
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message)
      pending.delete(message.id)
      return
    }
    events.push(message)
  })

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = nextId++
    pending.set(id, resolve)
    ws.send(JSON.stringify({ id, method, params }))
    setTimeout(() => {
      if (pending.has(id)) {
        pending.delete(id)
        reject(new Error(`CDP timeout: ${method}`))
      }
    }, 10000)
  })

  return { ws, events, send }
}

async function main() {
  const tabInfo = await createTab()
  const { send, events, ws } = await connect(tabInfo.webSocketDebuggerUrl)

  await send('Runtime.enable')
  await send('Page.enable')
  await send('Log.enable')

  async function evaluate(expression) {
    const response = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
      userGesture: true
    })
    if (response.result.exceptionDetails) {
      throw new Error(response.result.exceptionDetails.text || 'Runtime evaluation failed')
    }
    return response.result.result.value
  }

  async function navigateWithViewport(width, height, mobile = false, scale = 1) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: scale,
      mobile
    })
    await send('Page.navigate', { url: appUrl })
    await sleep(1800)
  }

  async function capture(path) {
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false })
    await fs.writeFile(path, Buffer.from(shot.result.data, 'base64'))
  }

  const results = []
  const assert = (name, value) => results.push({ name, pass: Boolean(value), value })

  await navigateWithViewport(1440, 950, false, 1)
  await capture('C:/tmp/dreamhomes-redesign-desktop.png')

  assert('desktop page has brand and hero', await evaluate('document.body.innerText.includes("DreamHomes") && document.querySelector("#hero") !== null'))
  assert('visible app text no longer contains Lahore', await evaluate('!document.body.innerText.includes("Lahore") && !document.title.includes("Lahore")'))
  assert('no Vite error overlay', await evaluate('!document.querySelector(".vite-error-overlay, #webpack-dev-server-client-overlay")'))
  assert('no placeholder hash-only links', await evaluate('document.querySelectorAll("a[href=\\"#\\"]").length === 0'))
  assert('core sections render', await evaluate('["search","tenants","buyers","owners","apps","dealers"].every((id) => document.getElementById(id))'))
  assert('demo auth buttons disabled', await evaluate('Array.from(document.querySelectorAll("button")).filter((button) => ["Log In", "Sign Up"].includes(button.textContent.trim())).every((button) => button.disabled)'))

  await evaluate('Array.from(document.querySelectorAll("button")).find((button) => button.textContent.includes("LEARN MORE")).click()')
  await sleep(900)
  assert('search shows inline status', await evaluate('document.body.innerText.includes("Curated commercial options for Delhi / NCR")'))

  await evaluate('window.__openedUrls = []; window.open = (url, target, features) => { window.__openedUrls.push({ url, target, features }); return null; }; true')
  await evaluate('Array.from(document.querySelectorAll("button")).find((button) => button.textContent.trim() === "Book Tour").click()')
  assert('book tour opens WhatsApp safely', await evaluate('window.__openedUrls.length === 1 && window.__openedUrls[0].url.startsWith("https://wa.me/923059961118") && window.__openedUrls[0].features.includes("noopener") && window.__openedUrls[0].features.includes("noreferrer")'))

  await evaluate('document.querySelector("#owners button[type=submit]").click()')
  await sleep(100)
  assert('contact invalid submit marks fields invalid', await evaluate('document.getElementById("first-name").getAttribute("aria-invalid") === "true" && document.body.innerText.includes("First name is required")'))

  await navigateWithViewport(390, 844, true, 2)
  await capture('C:/tmp/dreamhomes-redesign-mobile.png')
  const mobileMenuButton = await evaluate(`(() => {
    const button = document.querySelector('button[aria-controls="mobile-menu"]');
    const rect = button.getBoundingClientRect();
    const styles = getComputedStyle(button);
    return {
      display: styles.display,
      visibility: styles.visibility,
      width: rect.width,
      height: rect.height,
      right: rect.right,
      innerWidth: window.innerWidth
    };
  })()`)
  assert('mobile menu button visible within viewport', mobileMenuButton.display !== 'none' && mobileMenuButton.visibility !== 'hidden' && mobileMenuButton.width > 0 && mobileMenuButton.height > 0 && mobileMenuButton.right <= mobileMenuButton.innerWidth)
  assert('mobile menu initially collapsed', await evaluate('document.querySelector("button[aria-controls=\\"mobile-menu\\"]").getAttribute("aria-expanded") === "false"'))
  await evaluate('document.querySelector("button[aria-controls=\\"mobile-menu\\"]").click()')
  await sleep(250)
  assert('mobile menu opens with aria state', await evaluate('document.querySelector("button[aria-controls=\\"mobile-menu\\"]").getAttribute("aria-expanded") === "true" && document.getElementById("mobile-menu") !== null'))

  const favicon = await fetch(`${appUrl}favicon.svg`)
  assert('favicon request returns OK', favicon.ok && favicon.headers.get('content-type')?.includes('image/svg'))

  const errorEvents = events.filter((event) => {
    if (event.method === 'Runtime.exceptionThrown') return true
    if (event.method === 'Log.entryAdded') return event.params?.entry?.level === 'error'
    return false
  })
  assert('no browser runtime errors captured', errorEvents.length === 0)

  console.log(JSON.stringify({
    results,
    screenshots: ['C:/tmp/dreamhomes-redesign-desktop.png', 'C:/tmp/dreamhomes-redesign-mobile.png'],
    errorEvents
  }, null, 2))
  ws.close()
}

main().catch((error) => {
  console.error(error.stack || error.message)
  process.exit(1)
})
