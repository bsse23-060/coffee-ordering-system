import {test} from "node:test";import assert from "node:assert/strict";import {order,quote,dollars,MAX_TOPPINGS,MAX_QUANTITY} from "./order.mjs";
test("matches Java repeated decorators and cents",()=>{assert.equal(order("DarkRoast",["Mocha","Mocha","Whip"]).cents,245);assert.equal(order("HouseBlend",["Soy","Mocha","Whip"]).cents,145);assert.equal(dollars(165),"$1.65");});
test("nesting and input validation",()=>{assert.equal(order("Espresso",["Milk","Whip"]).chain,"new Whip(new Milk(new Espresso()))");assert.throws(()=>order("__proto__",[]));assert.throws(()=>order("Espresso",["__proto__"]));});

test("rejects omitted, non-string or excessive decorators and accepts documented boundary",()=>{
  assert.throws(()=>order("Espresso",Array(1)),TypeError);
  assert.throws(()=>order("Espresso",[["Milk"]]),TypeError);
  assert.equal(order("Espresso",Array(MAX_TOPPINGS).fill("Milk")).cents,2225);
  assert.throws(()=>order("Espresso",Array(MAX_TOPPINGS+1).fill("Milk")),TypeError);
});
test('identical-cup quote uses integer cents and validates quantity and base type',()=>{
 const group=quote('HouseBlend',['Milk','Mocha','Soy'],6);
 assert.equal(group.cents,145);
 assert.equal(group.totalCents,870);
 assert.equal(dollars(group.totalCents),'$8.70');
 assert.equal(quote('Espresso',[],MAX_QUANTITY).totalCents,11250);
 for(const bad of [0,-1,51,2.5,'3',NaN,Infinity])assert.throws(()=>quote('Espresso',[],bad),TypeError);
 assert.throws(()=>quote(['Espresso'],[],1),TypeError);
});
