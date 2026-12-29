// Render the locally designed Open Graph covers at the size used by social previews.
import { chromium } from 'playwright-core';
import { profile, studies } from '../_build/content.mjs';

const browser = await chromium.launch({channel: process.argv[2] || 'chrome'});
try {
  const page = await browser.newPage({ viewport:{width:1200,height:630}, offline:true });
  await page.goto(new URL('../index.html',import.meta.url).href);
  for (const study of [null,...studies]) {
    await page.evaluate(({profile,study})=>{
      const card = document.createElement('div');
      card.style.cssText = 'display:grid;grid-template-columns:1fr 485px;gap:36px;align-items:center;padding:60px;width:1200px;height:630px;background:#f7f7f0;color:#152c25;border-bottom:12px solid #00664f';
      const copy = document.createElement('div');
      copy.style.minWidth='0';
      const name = document.createElement('div');
      name.style.cssText='font-size:30px;color:#00664f;margin-bottom:40px;font-weight:600';
      name.textContent=profile.name;
      const title=document.createElement('h1');
      title.style.cssText='font-size:86px;line-height:1.03';
      title.textContent=study?.name||profile.role;
      title.style.overflowWrap='normal';
      const detail=document.createElement('div');
      detail.style.cssText='font-size:28px;line-height:1.36;margin-top:30px';
      detail.textContent=study?.subtitle||'FastAPI, PostgreSQL and SQL testing. Projects and engineering notes.';
      const img=new Image();
      img.src='assets/'+(study?.slug||'aegis')+'.svg';
      img.style.cssText='width:485px;border-radius:20px';
      copy.append(name,title,detail);
      card.append(copy,img);
      document.body.replaceChildren(card);
      for (let size=86; title.scrollWidth > title.clientWidth && size > 48;) {
        size -= 2;
        title.style.fontSize=size+'px';
      }
      if (title.scrollWidth > title.clientWidth || card.scrollHeight > 630) throw Error('Social cover text overflow');
      return img.decode();
    },{profile,study});
    await page.screenshot({path:'assets/share-'+(study?.slug||'home')+'.jpg',quality:92});
  }
} finally { await browser.close(); }
