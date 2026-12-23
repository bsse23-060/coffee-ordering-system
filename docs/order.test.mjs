import {test} from "node:test";import assert from "node:assert/strict";import {order,dollars,MAX_TOPPINGS} from "./order.mjs";
test("matches Java repeated decorators and cents",()=>{assert.equal(order("DarkRoast",["Mocha","Mocha","Whip"]).cents,245);assert.equal(order("HouseBlend",["Soy","Mocha","Whip"]).cents,145);assert.equal(dollars(165),"$1.65");});
test("nesting and input validation",()=>{assert.equal(order("Espresso",["Milk","Whip"]).chain,"new Whip(new Milk(new Espresso()))");assert.throws(()=>order("__proto__",[]));assert.throws(()=>order("Espresso",["__proto__"]));});

test("rejects omitted, non-string or excessive decorators and accepts documented boundary",()=>{
  assert.throws(()=>order("Espresso",Array(1)),TypeError);
  assert.throws(()=>order("Espresso",[["Milk"]]),TypeError);
  assert.equal(order("Espresso",Array(MAX_TOPPINGS).fill("Milk")).cents,2225);
  assert.throws(()=>order("Espresso",Array(MAX_TOPPINGS+1).fill("Milk")),TypeError);
});