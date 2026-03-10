import time
from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context(viewport={'width': 1280, 'height': 800})
    page = context.new_page()

    page.on("console", lambda msg: print(f"PAGE LOG: {msg.text}"))
    page.on("pageerror", lambda exc: print(f"PAGE ERROR: {exc}"))

    print("Navigating to Home...")
    page.goto("http://localhost:3000")

    # Wait for splash screen (4.2s)
    print("Waiting for splash screen...")
    time.sleep(5)

    # Wait for reciters to load
    try:
        page.wait_for_selector("text=Reciters", timeout=10000)
        # Wait for at least one reciter card. The card has a class 'group'.
        page.wait_for_selector("a[href^='/reciter/']", timeout=10000)
    except Exception as e:
        print(f"Error loading home: {e}")
        page.screenshot(path="error_home.png")
        browser.close()
        return

    print("Screenshot Home...")
    page.screenshot(path="verification_home.png")

    # Click on the first reciter
    print("Clicking first reciter...")
    page.click("a[href^='/reciter/'] >> nth=0")

    # Wait for reciter page
    try:
        page.wait_for_selector("text=Reciter", timeout=10000)
    except Exception as e:
        print(f"Error loading reciter page: {e}")
        page.screenshot(path="error_reciter.png")
        browser.close()
        return

    print("Screenshot Reciter Page...")
    page.screenshot(path="verification_reciter.png")

    # Click on the first surah
    print("Clicking first surah...")
    # Find the surah list item. It has a class 'group' as well.
    # The surah list items are divs with onClick handlers.
    # They contain text like "1" or surah name.
    # Let's find the first one in the list container.
    # The list container is under "flex flex-col gap-1 pb-10".

    try:
        # Wait for surah list to populate
        page.wait_for_selector(".group", timeout=10000)
        page.locator(".group").first.click()
    except Exception as e:
        print(f"Error clicking surah: {e}")
        page.screenshot(path="error_surah.png")
        browser.close()
        return

    # Wait a bit for player to start (visual change in player bar)
    time.sleep(2)

    print("Screenshot Player...")
    page.screenshot(path="verification_player.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
