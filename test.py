"""Run with python test.py [public_url] after installing Playwright and Chromium."""
from playwright.sync_api import sync_playwright
import http.server,threading,os,sys
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:%d/dist/'%server.server_port
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 for w,h in [(390,844),(320,568),(768,1024),(1366,880)]:
  c=b.new_context(viewport={'width':w,'height':h},has_touch=w<700)
  t=c.new_page()
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.set_default_timeout(4500)
  assert t.goto(url).ok
  t.wait_for_function('navigator.serviceWorker.controller !== null')
  def tap(*ids):
   for key in ids:
    t.locator('[data-act="'+key+'"]:visible').last.click()
    assert t.evaluate('document.documentElement.scrollWidth <= innerWidth'),key
  def shows(s): assert s in t.locator('body').inner_text(),s
  tap('enter');shows('above zero')
  tap('set10000','enter')
  assert t.locator('#shell.flip').count()==int(w<700)
  tap('flip','flip','set300','enter','negotiate','set200','enter','agree')
  shows('₦10,200')
  tap('payment','pending','debit');shows('debited')
  tap('reply');t.locator('textarea').fill('<test>');tap('send');shows('<test>')
  tap('return','payment','missing','wait','return','payment','received','count','return','done')
  shows('not a receipt')
  tap('reset','1','2','del','enter','0','enter','accept','cancel','reset')
  assert t.locator('#amount').inner_text()=='₦0'
  c.set_offline(True);t.reload();tap('set5000','enter');shows('₦5,000')
  tap('back','trouble','issue0','say','statusOptions','status1','askReceipt')
  shows('declined receipt')
  tap('receiptOptions','receipt0','summary')
  shows('Not proof of payment')
  with t.expect_download() as saved: tap('download')
  note=saved.value.path().read_text()
  assert '₦5,000' in note and 'Declined' in note and 'Provided' in note
  tap('return')
  for i in range(1,5):
   tap('trouble','issue'+str(i),'statusOptions','status3','summary','return')
  assert not errors,errors
  print(w,'PASS',flush=True)
  c.close()
