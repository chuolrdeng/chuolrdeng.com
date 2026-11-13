/**
 * Layout + mobile UX smoke test — run: npm run dev & npm run check:render
 */
import { chromium } from 'playwright'

const BASE = process.env.BASE_URL || 'http://localhost:5173'
const PORTFOLIO_ROUTES = ['/', '/cv', '/projects', '/about', '/contact']
const BANKEROM_ROUTES = ['/bankerom', '/bankerom/learn', '/bankerom/services', '/bankerom/contact']
const DESKTOP_WIDTHS = [900, 1024, 1280]
const MOBILE_PROFILES = [
  { name: 'iPhone SE', width: 375, height: 667 },
  { name: 'iPhone 14', width: 390, height: 844 },
  { name: 'Pixel 7', width: 412, height: 915 },
]

const browser = await chromium.launch()
const issues = []

async function auditPage(page, { width, height, name }, route) {
  await page.setViewportSize({ width, height, isMobile: width < 900, hasTouch: width < 900 })
  const url = `${BASE}${route}`
  const res = await page.goto(url, { waitUntil: 'networkidle', timeout: 25000 })
  const metrics = await page.evaluate(() => {
    const header = document.querySelector('.header')
    const nav = document.querySelector('.header-nav')
    const menuBtn = document.querySelector('.header-menu-btn')
    const bbarMenu = document.querySelector('.bankerom-root .bbar__menu')
    const bbarNav = document.querySelector('.bankerom-root .bbar__nav')
    const headerHidden = !header || getComputedStyle(header).display === 'none'
    const doc = document.documentElement
    const vp = document.querySelector('meta[name="viewport"]')?.getAttribute('content') || ''

    const menuBtnStyle = menuBtn ? getComputedStyle(menuBtn) : null
    const navStyle = nav ? getComputedStyle(nav) : null

    return {
      viewportMeta: vp,
      scrollOverflow: doc.scrollWidth - doc.clientWidth,
      headerHidden,
      menuBtnVisible: menuBtnStyle ? menuBtnStyle.display !== 'none' : false,
      navInHeaderBar:
        !headerHidden &&
        nav &&
        navStyle?.position !== 'fixed' &&
        navStyle?.display !== 'none',
      bankeromMenuVisible: bbarMenu ? getComputedStyle(bbarMenu).display !== 'none' : false,
      bankeromNavRow:
        bbarNav && getComputedStyle(bbarNav).display !== 'none' && getComputedStyle(bbarNav).position !== 'fixed',
      input16: (() => {
        const input = document.querySelector('input[type="email"], input[name="email"], #contact-email')
        if (!input) return true
        return parseFloat(getComputedStyle(input).fontSize) >= 16
      })(),
    }
  })

  if (res && res.status() >= 400 && !route.includes('missing')) {
    issues.push({ device: name, width, route, type: 'http', status: res.status() })
  }
  if (metrics.scrollOverflow > 2) {
    issues.push({ device: name, width, route, type: 'horizontal-scroll', px: metrics.scrollOverflow })
  }
  if (!metrics.viewportMeta.includes('width=device-width')) {
    issues.push({ device: name, width, route, type: 'viewport-meta' })
  }

  const isPortfolio = !route.startsWith('/bankerom')
  if (width < 900 && isPortfolio && !metrics.headerHidden) {
    if (!metrics.menuBtnVisible) {
      issues.push({ device: name, width, route, type: 'missing-mobile-menu' })
    }
    if (metrics.navInHeaderBar) {
      issues.push({ device: name, width, route, type: 'desktop-nav-in-mobile-bar' })
    }

    if (metrics.menuBtnVisible) {
      const menuBtn = page.locator('.header-menu-btn')
      await menuBtn.click()
      const openCount = await page.locator('#header-nav.is-open .header-link').count()
      if (openCount < 5) {
        issues.push({ device: name, width, route, type: 'mobile-menu-links', count: openCount })
      }
      await menuBtn.click()
    }
  }

  if (width < 900 && !isPortfolio) {
    if (metrics.bankeromNavRow) {
      issues.push({ device: name, width, route, type: 'bankerom-desktop-nav-on-mobile' })
    }
    if (!metrics.bankeromMenuVisible) {
      issues.push({ device: name, width, route, type: 'bankerom-missing-hamburger' })
    }
    const bkMenu = page.locator('.bankerom-root .bbar__menu')
    if (await bkMenu.count()) {
      await bkMenu.click()
      const bkOpen = await page.locator('.bankerom-root .bbar__nav.is-open').count()
      if (!bkOpen) {
        issues.push({ device: name, width, route, type: 'bankerom-menu-not-opening' })
      }
      await bkMenu.click()
    }
  }

  if (width < 900 && isPortfolio && route === '/contact' && !metrics.input16) {
    issues.push({ device: name, width, route, type: 'ios-input-zoom-risk' })
  }
}

const page = await browser.newPage()

for (const profile of MOBILE_PROFILES) {
  for (const route of [...PORTFOLIO_ROUTES, ...BANKEROM_ROUTES, '/missing-page']) {
    try {
      await auditPage(page, profile, route)
    } catch (err) {
      issues.push({
        device: profile.name,
        width: profile.width,
        route,
        type: 'error',
        message: String(err.message || err),
      })
    }
  }
}

for (const width of DESKTOP_WIDTHS) {
  for (const route of [...PORTFOLIO_ROUTES, ...BANKEROM_ROUTES]) {
    try {
      await auditPage(page, { name: 'desktop', width, height: 900 }, route)
    } catch (err) {
      issues.push({ width, route, type: 'error', message: String(err.message || err) })
    }
  }
}

await browser.close()

if (issues.length) {
  console.error('Render / mobile check failed:\n', JSON.stringify(issues, null, 2))
  process.exit(1)
}

console.log(
  `OK — ${MOBILE_PROFILES.length} phone profiles + desktop widths; portfolio & Bankerom menus verified.`,
)
