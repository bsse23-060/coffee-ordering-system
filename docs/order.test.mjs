import {test} from "node:test";import assert from "node:assert/strict";import {order,dollars} from "./order.mjs";
test("matches Java repeated decorators and cents",()=>{assert.equal(order("DarkRoast",["Mocha","Mocha","Whip"]).cents,245);assert.equal(order("HouseBlend",["Soy","Mocha","Whip"]).cents,145);assert.equal(dollars(165),"$1.65");});
test("nesting and input validation",()=>{assert.equal(order("Espresso",["Milk","Whip"]).chain,"new Whip(new Milk(new Espresso()))");assert.throws(()=>order("__proto__",[]));assert.throws(()=>order("Espresso",["__proto__"]));});
