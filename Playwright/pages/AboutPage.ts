import type { Page, Locator } from "@playwright/test"

export class AboutPage {
  readonly page: Page
  readonly pageContent: Locator
  readonly heading: Locator

  constructor(page: Page) {
    this.page = page
    this.pageContent = page.locator('main, .about-content, [data-testid="about-page"]')
    this.heading = page.locator("h1, h2").first()
  }

  async navigate() {
    await this.page.goto("/about")
  }

  async isContentVisible() {
    return await this.pageContent.isVisible()
  }

  async getHeadingText() {
    return await this.heading.textContent()
  }
}