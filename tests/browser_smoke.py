"""Optional end-to-end smoke: pip install playwright; playwright install chromium.
Run this script from any directory. Uses a temporary loopback server only.
Set PLAYWRIGHT_CHANNEL=chrome to use an installed Chrome browser, or
CHROMIUM_PATH to use a specific Chromium executable.
"""
from pathlib import Path
import functools
import http.server
import os
import threading
from playwright.sync_api import sync_playwright, expect

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def run(width=390):
    docs = Path(__file__).resolve().parents[1] / 'docs'
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=str(docs)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            launch = {'headless': True}
            if os.getenv('CHROMIUM_PATH'):
                launch['executable_path'] = os.environ['CHROMIUM_PATH']
            elif os.getenv('PLAYWRIGHT_CHANNEL'):
                launch['channel'] = os.environ['PLAYWRIGHT_CHANNEL']
            browser = p.chromium.launch(**launch)
            page = browser.new_page(viewport={'width': width, 'height': 844})
            errors = []
            page.on('pageerror', lambda exc: errors.append(str(exc)))
            page.goto(f'http://127.0.0.1:{server.server_port}/')
            for _ in range(100):
                page.locator('[data-add="Milk"]').click()
            expect(page.locator('#total')).to_have_text('$22.25')
            expect(page.locator('#items li').last).to_contain_text('subtotal $22.25')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            expect(page.locator('#count')).to_contain_text('100 of 100')
            expect(page.locator('[data-add="Milk"]')).to_be_disabled()
            expect(page.locator('#undo')).to_be_focused()
            page.locator('#undo').click()
            expect(page.locator('[data-add="Milk"]')).to_be_enabled()
            expect(page.locator('#total')).to_have_text('$22.05')
            page.locator('#clear').click()
            expect(page.locator('#total')).to_have_text('$2.25')
            expect(page.locator('[data-add="Milk"]')).to_be_focused()
            page.locator('#base').select_option('HouseBlend')
            page.locator('[data-add="Milk"]').click()
            page.locator('[data-add="Mocha"]').click()
            page.locator('[data-add="Soy"]').click()
            page.locator('#quantity').fill('6')
            expect(page.locator('#unitTotal')).to_have_text('$1.45 per cup')
            expect(page.locator('#total')).to_have_text('$8.70')
            expect(page.locator('#baseCost')).to_have_text('HouseBlend starts at $0.50 per cup')
            expect(page.locator('#items li').nth(1)).to_contain_text('Mocha +$0.50 · subtotal $1.20')
            # Removing a middle decorator preserves the wrapping order and group total.
            page.get_by_role('button', name='Remove Mocha at position 2').click()
            expect(page.locator('#total')).to_have_text('$5.70')
            expect(page.locator('#items li').nth(1)).to_contain_text('Soy +$0.25 · subtotal $0.95')
            expect(page.get_by_role('button', name='Remove Soy at position 2')).to_be_focused()
            page.locator('#base').select_option('Espresso')
            expect(page.locator('#items li').nth(1)).to_contain_text('Soy +$0.25 · subtotal $2.70')
            page.locator('#base').select_option('HouseBlend')
            expect(page.get_by_role('button', name='Remove Soy at position 2')).to_be_visible()
            expect(page.locator('#chain')).to_have_text('new Soy(new Milk(new HouseBlend()))')
            page.get_by_role('button', name='Remove Soy at position 2').click()
            expect(page.get_by_role('button', name='Remove Milk at position 1')).to_be_focused()
            page.get_by_role('button', name='Remove Milk at position 1').click()
            expect(page.locator('#total')).to_have_text('$3.00')
            expect(page.locator('[data-add="Milk"]')).to_be_focused()
            for topping in ('Milk','Mocha','Soy'):
                page.locator(f'[data-add="{topping}"]').click()
            page.locator('#quantity').fill('0')
            expect(page.locator('#quantityError')).to_contain_text('whole number')
            expect(page.locator('#total')).to_have_text('—')
            page.locator('#quantity').fill('3')
            expect(page.locator('#total')).to_have_text('$4.35')
            expect(page.locator('#quantityError')).to_have_text('')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert not errors, errors
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__ == '__main__':
    for width in (320, 390, 1440):
        run(width)
        print(f'Browser smoke passed at {width}px')
