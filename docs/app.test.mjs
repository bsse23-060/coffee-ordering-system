import {test} from 'node:test';
import assert from 'node:assert/strict';

// Minimal DOM fixture; browser_smoke.py covers the real HTML and browser focus.
test('remove any decorator preserves chain, group quote, and keyboard focus',async()=>{
 const elements={};
 const doc={activeElement:null,querySelector:s=>elements[s],querySelectorAll:s=>s==='#choices button'?choices:[],createElement:tag=>new El(tag)};
 class El {
  constructor(tag='div'){this.tag=tag;this.dataset={};this.children=[];this.handlers={};this.attrs={};this.textContent='';}
  addEventListener(name,fn){this.handlers[name]=fn;}
  setAttribute(k,v){this.attrs[k]=v;}
  removeAttribute(k){delete this.attrs[k];}
  append(el){this.children.push(el);}
  replaceChildren(...els){this.children=els;}
  querySelectorAll(){return this.children.flatMap(item=>item.children);}
  closest(){return this.tag==='button'?this:null;}
  focus(){doc.activeElement=this;}
 }
 for(const id of ['base','quantity','choices','unitTotal','total','quantityError','description','baseCost','chain','items','count','undo','clear'])elements['#'+id]=new El();
 const choices=['Milk','Mocha','Soy','Whip'].map(add=>{const e=new El('button');e.dataset.add=add;return e;});
 elements['#base'].value='HouseBlend';elements['#quantity'].valueAsNumber=6;
 globalThis.document=doc;
 try{
  await import('./app.mjs');
  for(const e of choices.slice(0,3))elements['#choices'].handlers.click({target:e});
  const items=elements['#items'];
  const remove=i=>items.handlers.click({target:items.children[i].children[0]});
  assert.equal(elements['#total'].value,'$8.70');
  assert.equal(elements['#baseCost'].textContent,'HouseBlend starts at $0.50 per cup');
  assert.equal(items.children[2].textContent,'Soy +$0.25 · subtotal $1.45 ');
  remove(1);
  assert.equal(elements['#total'].value,'$5.70');
  assert.equal(items.children[1].textContent,'Soy +$0.25 · subtotal $0.95 ');
  assert.equal(elements['#chain'].textContent,'new Soy(new Milk(new HouseBlend()))');
  assert.equal(doc.activeElement.attrs['aria-label'],'Remove Soy at position 2');
  remove(1);
  assert.equal(doc.activeElement.attrs['aria-label'],'Remove Milk at position 1');
  remove(0);
  assert.equal(elements['#total'].value,'$3.00');
  assert.equal(doc.activeElement,choices[0]);
  assert.equal(items.children.length,0);
 } finally {delete globalThis.document;}
});
