from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect
import unittest

class BrowserTest(unittest.TestCase):
    def test_built_application(self):
        server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(Path.cwd())))
        worker=Thread(target=server.serve_forever,daemon=True);worker.start()
        try:
            with sync_playwright() as p:
                browser=p.chromium.launch()
                page=browser.new_page(viewport={'width':1280,'height':900})
                page.set_default_timeout(10000)
                errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
                page.goto(f'http://127.0.0.1:{server.server_port}/dist/')
                page.get_by_label('Descrição',exact=True).fill('Verificar ponto de rede')
                page.get_by_role('button',name='Criar tarefa').click()
                page.get_by_label('Mover Verificar ponto de rede').select_option('Concluído')
                expect(page.locator('section.column').filter(has=page.get_by_role('heading',name='Concluído',exact=True))).to_contain_text('Verificar ponto de rede')
                page.reload()
                expect(page.get_by_label('Mover Verificar ponto de rede')).to_have_value('Concluído')
                page.set_viewport_size({'width':390,'height':844})
                self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'),390)
                self.assertEqual(errors,[])
                browser.close()
        finally:
            server.shutdown();server.server_close();worker.join()

if __name__=='__main__':unittest.main()
