export const bases = Object.freeze({Espresso:225,DarkRoast:125,Decaf:125,HouseBlend:50});
export const additions = Object.freeze({Milk:20,Mocha:50,Soy:25,Whip:20});
export const MAX_TOPPINGS = 100;
export function order(base, toppings) {
  if (typeof base!=="string" || !Object.hasOwn(bases,base) || !Array.isArray(toppings) || toppings.length>MAX_TOPPINGS || Array.from(toppings).some(t=>typeof t!=="string" || !Object.hasOwn(additions,t))) throw new TypeError("Unknown beverage or decorator");
  let cents=bases[base];
  const steps=toppings.map(t=>{
    const addedCents=additions[t];
    cents+=addedCents;
    return {name:t,addedCents,subtotalCents:cents};
  });
  return {baseCents:bases[base],cents,steps,chain:toppings.reduce((chain,t)=>`new ${t}(${chain})`,`new ${base}()`),description:[base,...toppings].join(" + ")};
}
export const dollars = cents => `$${(cents/100).toFixed(2)}`;

export const MAX_QUANTITY=50;
export function quote(base,toppings,quantity){
 if(!Number.isInteger(quantity)||quantity<1||quantity>MAX_QUANTITY)throw new TypeError('Quantity must be a whole number from 1 to '+MAX_QUANTITY+'.');
 const cup=order(base,toppings);
 return {...cup,quantity,totalCents:cup.cents*quantity};
}
