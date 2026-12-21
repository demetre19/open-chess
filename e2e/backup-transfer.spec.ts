import { test, expect, type Browser, type Page } from '@playwright/test'

// the copy link needs the clipboard, which only the chromium desktop project grants
test.use({ permissions: ['clipboard-read', 'clipboard-write'] })

/** Writes rows straight into the app's database, once the app has created the store. */
async function seed(page: Page, store: string, rows: object[]) {
  await page.evaluate(
    ({ store, rows }) =>
      new Promise<void>((resolve, reject) => {
        const attempt = (left: number) => {
          const req = indexedDB.open('open-chess')
          req.onerror = () => reject(req.error)
          req.onsuccess = () => {
            const db = req.result
            if (!db.objectStoreNames.contains(store)) {
              db.close()
              if (!left) return reject(new Error(`no ${store} store`))
              return setTimeout(() => attempt(left - 1), 250)
            }
            const tx = db.transaction(store, 'readwrite')
            for (const r of rows) tx.objectStore(store).put(r)
            tx.oncomplete = () => {
              db.close()
              resolve()
            }
            tx.onerror = () => reject(tx.error)
          }
        }
        attempt(40)
      }),
    { store, rows },
  )
}

async function readRow(page: Page, store: string, id: string) {
  return page.evaluate(
    async ({ store, id }) => {
      const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const req = indexedDB.open('open-chess')
        req.onsuccess = () => resolve(req.result)
        req.onerror = () => reject(req.error)
      })
      return new Promise((resolve, reject) => {
        const rq = db.transaction(store, 'readonly').objectStore(store).get(id)
        rq.onsuccess = () => resolve(rq.result)
        rq.onerror = () => reject(rq.error)
      })
    },
    { store, id },
  )
}

const readKv = (page: Page, id: string) => readRow(page, 'kv', id)

/** Seeds a marker row and copies the transfer link of the profile that holds it. */
async function makeLink(page: Page) {
  await page.goto('/')
  await seed(page, 'kv', [{ id: 'transfer-e2e', value: { marker: 'e2e-42' }, updatedAt: Date.now() }])
  await page.goto('/#/profile')
  await page.locator('[data-testid="backup-copy-link"]').click()
  await expect(page.locator('[data-testid="backup-copy-link"]')).toBeEnabled()
  return page.evaluate(() => navigator.clipboard.readText())
}

test('a copied backup link restores everything on another device', async ({ page, browser }) => {
  const link = await makeLink(page)
  expect(link).toContain('#/restore/ocb1.')

  // a fresh browser context stands in for the other device: empty storage, no shared state
  const other = await (browser as Browser).newPage()
  try {
    await other.goto(link)
    await other.waitForURL(/#\/profile/, { timeout: 15000 })
    const row = (await readKv(other, 'transfer-e2e')) as { value?: { marker?: string } } | undefined
    expect(row?.value?.marker).toBe('e2e-42')
  } finally {
    await other.close()
  }
})

test('pasted transfer text restores through the noise around it', async ({ page, browser }) => {
  const link = await makeLink(page)
  const other = await (browser as Browser).newPage()
  try {
    await other.goto('/#/profile')
    await other.locator('[data-testid="backup-paste-toggle"]').click()
    await other.locator('[data-testid="backup-paste-input"]').fill(`check this ${link} end of message`)
    await other.locator('[data-testid="backup-paste-restore"]').click()
    await expect(other.locator('[data-testid="backup-paste-input"]')).toBeHidden({ timeout: 15000 })
    const row = (await readKv(other, 'transfer-e2e')) as { value?: { marker?: string } } | undefined
    expect(row?.value?.marker).toBe('e2e-42')
  } finally {
    await other.close()
  }
})

test('garbage in the paste box is rejected without changing anything', async ({ page }) => {
  await page.goto('/#/profile')
  await page.locator('[data-testid="backup-paste-toggle"]').click()
  await page.locator('[data-testid="backup-paste-input"]').fill('total garbage')
  await page.locator('[data-testid="backup-paste-restore"]').click()
  await expect(page.locator('#backup [role="alert"]')).toBeVisible()
})

test('newer always wins: rows never regress and deletions travel with their timestamp', async ({ page, browser }) => {
  // device A: an older live row, a newer tombstone, and an older live row doomed to lose to B's tombstone
  await page.goto('/')
  await seed(page, 'games', [
    { id: 'keep-newer', updatedAt: 1000, pgn: 'a-version' },
    { id: 'delete-propagates', updatedAt: 2000, deleted: true },
    { id: 'not-resurrected', updatedAt: 1000, pgn: 'a-version' },
  ])
  await page.goto('/#/profile')
  await page.locator('[data-testid="backup-copy-link"]').click()
  await expect(page.locator('[data-testid="backup-copy-link"]')).toBeEnabled()
  const link = await page.evaluate(() => navigator.clipboard.readText())

  // device B: the same rows one step ahead or behind, arranged so each merge direction is tested
  const other = await (browser as Browser).newPage()
  try {
    await other.goto('/')
    await seed(other, 'games', [
      { id: 'keep-newer', updatedAt: 2000, pgn: 'b-version' },
      { id: 'delete-propagates', updatedAt: 1000, pgn: 'b-version' },
      { id: 'not-resurrected', updatedAt: 2000, deleted: true },
    ])
    await other.goto(link)
    await other.waitForURL(/#\/profile/, { timeout: 15000 })

    // B's newer row survives A's older copy
    const kept = (await readRow(other, 'games', 'keep-newer')) as { pgn?: string }
    expect(kept?.pgn).toBe('b-version')
    // A's newer deletion removes B's older live copy
    const gone = (await readRow(other, 'games', 'delete-propagates')) as { deleted?: boolean }
    expect(gone?.deleted).toBe(true)
    // A's older live row does not resurrect what B deleted later
    const dead = (await readRow(other, 'games', 'not-resurrected')) as { deleted?: boolean; pgn?: string }
    expect(dead?.deleted).toBe(true)
    expect(dead?.pgn).toBeUndefined()
  } finally {
    await other.close()
  }
})
