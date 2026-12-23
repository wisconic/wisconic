import { expect, test } from '@playwright/test'

test('home, about, and blog render', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'wisconic' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Come back to these' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Lets Try This Again' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Timeline' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Tour' })).toHaveCount(0)

  await expect(page.getByRole('link', { name: 'Come back to these' })).toBeVisible()
  await expect(
    page.locator('a[href="/blog/blogs-i-keep-open"], a[href="/blog/overhaul"]').nth(0),
  ).toHaveAttribute('href', '/blog/overhaul')

  await page.goto('/about')
  await expect(page.getByRole('heading', { name: 'About' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Tour' })).toHaveCount(0)

  await page.goto('/blog')
  await expect(page.getByRole('heading', { name: 'Blog' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Come back to these' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Lets Try This Again' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Tour' })).toHaveCount(0)

  await page.goto('/timeline')
  await expect(page).toHaveURL(/\/blog\/overhaul$/)
  await expect(page.getByRole('heading', { name: 'Lets Try This Again' })).toBeVisible()
  await expect(
    page.getByText('Replace the Docusaurus starter with Markdown on TanStack Start.'),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: 'Tour' })).toHaveCount(0)
})

test('tag filtering keeps matching posts and can show an empty state', async ({ page }) => {
  await page.goto('/blog')
  await expect(page.getByRole('link', { name: 'under construction' }).first()).toBeVisible()

  await page.goto('/blog?tag=underconstruction')
  await expect(page.getByRole('link', { name: 'under construction' }).first()).toHaveAttribute(
    'aria-current',
    'page',
  )
  await expect(page.getByRole('link', { name: 'Lets Try This Again' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Come back to these' })).toHaveCount(0)

  await page.goto('/blog?tag=slop')
  await expect(page.getByRole('link', { name: 'slop ahead' }).first()).toHaveAttribute(
    'aria-current',
    'page',
  )
  await expect(page.getByRole('link', { name: 'Lets Try This Again' })).toBeVisible()

  await page.goto('/blog?tag=finished')
  await expect(page.getByRole('heading', { name: 'Blog' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Come back to these' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Lets Try This Again' })).toBeVisible()

  await page.goto('/blog?tag=not-a-tag')
  await expect(page.getByRole('heading', { name: 'Blog' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Lets Try This Again' })).toBeVisible()
})

test('the mobile menu opens the primary pages', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible()
  await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'About' }).click()
  await expect(page.getByRole('heading', { name: 'About' })).toBeVisible()
})

test('blog defaults to newest first and can sort oldest first', async ({ page }) => {
  await page.goto('/blog')
  await expect(
    page.locator('a[href="/blog/blogs-i-keep-open"], a[href="/blog/overhaul"]').nth(0),
  ).toHaveAttribute('href', '/blog/overhaul')

  await expect(page.getByRole('link', { name: 'newest' })).toHaveAttribute('aria-current', 'page')
  await page.getByRole('link', { name: 'oldest' }).click()
  await expect(page).toHaveURL(/sort=oldest/)
  await expect(page.getByRole('link', { name: 'oldest' })).toHaveAttribute('aria-current', 'page')
  await expect(
    page.locator('a[href="/blog/blogs-i-keep-open"], a[href="/blog/overhaul"]').nth(0),
  ).toHaveAttribute('href', '/blog/blogs-i-keep-open')
})

test('the reading list post links the blogs it names', async ({ page }) => {
  await page.goto('/blog/blogs-i-keep-open')
  await expect(page.getByRole('heading', { name: 'Come back to these' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'TkDodo' })).toHaveAttribute(
    'href',
    'https://tkdodo.eu/blog',
  )
  await expect(page.getByRole('link', { name: 'Tanner Linsley' })).toHaveAttribute(
    'href',
    'https://tannerlinsley.com/',
  )
  await expect(page.getByRole('link', { name: 'TanStack' })).toHaveAttribute(
    'href',
    'https://tanstack.com/blog',
  )
})

test('missing posts return the not-found page', async ({ page }) => {
  const response = await page.goto('/blog/does-not-exist')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Post not found' })).toBeVisible()
})

test('removed tour URL returns the not-found page', async ({ page }) => {
  const response = await page.goto('/tour')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})

test('old Docusaurus URLs redirect', async ({ page }) => {
  await page.goto('/docs/hello')
  await expect(page).toHaveURL(/\/about$/)

  await page.goto('/docs/intro')
  await expect(page).toHaveURL(/\/$/)

  await page.goto('/markdown-page')
  await expect(page).toHaveURL(/\/$/)

  await page.goto('/my-first-markdown')
  await expect(page).toHaveURL(/\/$/)

  await page.goto('/my-first-page')
  await expect(page).toHaveURL(/\/$/)
})

test('rss and sitemap are published', async ({ request }) => {
  const rss = await request.get('/rss.xml')
  expect(rss.ok()).toBeTruthy()
  expect(rss.headers()['content-type']).toContain('application/rss+xml')
  const rssXml = await rss.text()
  expect(rssXml).toContain('<title>Come back to these</title>')
  expect(rssXml).toContain('<title>Lets Try This Again</title>')

  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.ok()).toBeTruthy()
  const sitemapXml = await sitemap.text()
  expect(sitemapXml).toContain('/blog/blogs-i-keep-open')
  expect(sitemapXml).toContain('/blog/overhaul')
  expect(sitemapXml).not.toContain('/tour')
})
