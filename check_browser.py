"""Render actual branch assets at desktop and mobile widths. No external requests."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
import json

root = Path(__file__).resolve().parent
def assets(route):
    path = root / (route.request.url.split('?')[0].split('/')[-1] or 'index.html')
    if path.is_file() and path.resolve().parent == root:
        route.fulfill(path=path)
    else:
        route.abort()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('google-chrome'))
    for width in (390, 1440):
        page = browser.new_page(viewport={'width': width, 'height': 850})
        page.route('**/*', assets)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto('http://localhost/', wait_until='networkidle')
        page.set_default_timeout(4000)
        expected = page.evaluate("radarCurrent.general.score.toLocaleString('ro-RO',{maximumFractionDigits:1})")
        assert expected in page.locator('a[href="#stres-economic"] .value').inner_text()
        assert 'General '+page.evaluate("radarCurrent.general.score.toLocaleString('ro-RO',{maximumFractionDigits:2})") in page.inner_text('#home-history-value')
        assert page.locator('#home-history-chart path').count()==4
        legend=page.locator('#home-history-radar')
        assert '11 indicatori ficși' in legend.inner_text()
        assert legend.evaluate('e=>getComputedStyle(e).color')==page.locator('#home-history-chart path').nth(1).evaluate('e=>getComputedStyle(e).stroke')
        assert not page.locator('a[href="stress-preview.html"]').count()
        assert not page.locator('#home-history-mode').count()
        assert page.locator('#stress-history-overview .history-row').first.locator('select').evaluate_all('nodes=>nodes.map(n=>n.id)')==['home-history-scale','home-history-range']
        assert page.input_value('#home-history-scale')=='raw'
        assert page.inner_text('.history-event')=='Principalele evenimente globale'
        assert 'Radar Economic' not in page.inner_text('.history-key')
        assert page.locator('#history-events li').count()==7
        assert page.locator('#home-history-chart line title').count()==7
        assert page.locator('.history-event').evaluate('e=>getComputedStyle(e).color')==page.locator('#home-history-chart line[stroke-dasharray]').first.evaluate('e=>getComputedStyle(e).stroke')
        zoom=page.locator('#home-history-in').bounding_box()
        assert zoom['height']<=36 and zoom['y']>page.locator('.history-zoom small').bounding_box()['y']>page.locator('#home-history-scale').bounding_box()['y']
        assert zoom['y']<page.locator('#home-history-chart').bounding_box()['y']
        for months in ('1','3','6'):
            page.select_option('#home-history-range', months)
            assert 'NaN' not in page.locator('#home-history-chart').inner_html()
        chart=page.locator('#home-history-chart')
        for period in ('2007','all'):
            page.select_option('#home-history-range',period)
            chart.scroll_into_view_if_needed()
            box=chart.bounding_box()
            page.mouse.click(box['x']+box['width']*728/800,box['y']+box['height']*.5)
            assert page.input_value('#home-history-month')==page.get_attribute('#home-history-month','max')
            assert page.locator('#home-history-value').inner_text().startswith(page.evaluate("radarCurrent.asOf.slice(0,7)"))
            page.click('#home-history-in')
            assert int(page.input_value('#home-history-month'))<int(len(page.evaluate("radarHistory.rows.map(x=>x.date)"))*.75)
            page.click('#home-history-reset')
        page.select_option('#home-history-scale','rank')
        assert page.locator('#home-history-stats tr').count()==7
        assert 'NaN' not in chart.inner_html()
        assert 'percentilă' in legend.inner_text() and 'BCE CLIFS' in page.inner_text('#home-history-legend')
        if width==390:
            chart.scroll_into_view_if_needed()
            box=chart.bounding_box()
            cdp=page.context.new_cdp_session(page)
            def touch(kind,positions):
                cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':box['x']+box['width']*k,'y':box['y']+box['height']*.5,'id':i} for i,k in enumerate(positions)]})
            before=int(page.get_attribute('#home-history-month','max'))
            touch('touchStart',[.4,.6])
            touch('touchMove',[.2,.8])
            touch('touchEnd',[])
            page.wait_for_function("before=>Number(document.getElementById('home-history-month').max)<before",arg=before)
        for tab in ('stress','firms','property','markets','banks','analysis'):
            page.click('#nav-'+tab)
            assert page.locator('#radar-'+tab).is_visible(),tab
            if tab=='stress':
                assert page.locator('#scor-v6 .si-grid article').count()==8
                assert page.locator('#scor-v6 .es-total').inner_text()==expected
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),width
                assert page.evaluate("Array.from(document.querySelectorAll('.si-grid article')).every(a=>a.scrollWidth<=a.clientWidth+1)"),width
            if tab=='firms':
                assert '03.12.2026' in page.inner_text('#onrcStatus')
                assert '83.414' in page.inner_text('#total')
                assert 'nu a putut fi încărcat' not in page.inner_text('#radar-firms')
        assert not errors,errors
        print('OK',width)
        page.close()
    browser.close()
