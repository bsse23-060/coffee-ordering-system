export const bases = Object.freeze({Espresso:225,DarkRoast:125,Decaf:125,HouseBlend:50});
export const additions = Object.freeze({Milk:20,Mocha:50,Soy:25,Whip:20});
export const MAX_TOPPINGS = 100;
export function order(base, toppings) {
  if (!Object.hasOwn(bases,base) || !Array.isArray(toppings) || toppings.length>MAX_TOPPINGS || Array.from(toppings).some(t=>typeof t!=="string" || !Object.hasOwn(additions,t))) throw new TypeError("Unknown beverage or decorator");
  return {cents:toppings.reduce((total,t)=>total+additions[t],bases[base]),chain:toppings.reduce((chain,t)=>`new ${t}(${chain})`,`new ${base}()`),description:[base,...toppings].join(" + ")};
}
export const dollars = cents => `$${(cents/100).toFixed(2)}`;
