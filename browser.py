from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image

Path("screens").mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--enable-unsafe-swiftshader"])
    for width in (1400,390):
        p = browser.new_page(viewport={"width":width,"height":900}, reduced_motion="reduce")
        errors=[]
        p.on("pageerror", lambda e:errors.append(str(e)))
        p.on("console",lambda m:errors.append(m.text) if m.type=="error" else None)
        p.goto("http://127.0.0.1:4173/")
        p.wait_for_selector("canvas")
        p.get_by_text("Play",exact=True).wait_for()
        if width==390:
            p.get_by_title("Glacier").click()
            p.get_by_text("Knot",exact=True).click()
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        p.wait_for_timeout(500)
        p.screenshot(path=f"screens/{width}.png",full_page=True)
        with p.expect_download() as dl:
            p.get_by_text("Export PNG").click()
        im=Image.open(dl.value.path())
        assert im.format=="PNG" and max(im.getextrema()[0][1],im.getextrema()[2][1])>180
        p.get_by_role("button",name="Ring").click()
        p.reload()
        p.locator("h1",has_text="Ring").wait_for()
        p.get_by_title("Reset scene").click()
        p.locator("h1",has_text="Sphere").wait_for()
        assert not errors,errors
        p.close()
