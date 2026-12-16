import {expect,test} from '@playwright/test';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
for(const reducedMotion of ['reduce','no-preference'] as const){
 for(const variant of ['Correct','Flawed'] as const){
  test(variant+' / '+reducedMotion,async({page})=>{
    const outgoing:string[]=[];
    page.on('request',req=>{if(/^https?:/.test(req.url()))outgoing.push(req.url());});
    await page.emulateMedia({reducedMotion});
    await page.setViewportSize({width:320,height:780});
    await page.goto(pathToFileURL(resolve('dist/index.html')).href);
    expect(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(reducedMotion==='reduce');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
    await page.getByRole('button',{name:variant+' fixture'}).click();
    const actions=page.getByRole('button',{name:'Actions'});
    await expect(actions).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('menuitem',{name:'Rename'})).toBeFocused();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Enter');
    const bad=variant==='Flawed'&&reducedMotion==='no-preference';
    await expect(actions).toHaveAttribute('aria-expanded','true');
    await expect(bad?actions:page.getByRole('menuitem',{name:'Rename'})).toBeFocused();
    await expect(page.locator('ol li')).toHaveText([/Open.*Rename.*Pass/,/Escape.*Actions.*Pass/,bad?/Reopen.*Actions.*Fail/:/Reopen.*Rename.*Pass/]);
    await page.getByRole('button',{name:'Reset trace'}).click();
    await expect(page.locator('ol')).toHaveCount(0);
    expect(outgoing).toEqual([]);
  });
 }
}
