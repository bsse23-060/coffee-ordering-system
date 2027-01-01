import {order,quote,dollars,MAX_TOPPINGS} from "./order.mjs";
const base=document.querySelector("#base"), quantity=document.querySelector("#quantity"), toppings=[];
const $=selector=>document.querySelector(selector);
const choices=[...document.querySelectorAll("#choices button")];
function render(){
  const state=order(base.value,toppings);
  $("#unitTotal").textContent=dollars(state.cents)+' per cup';
  try{const result=quote(base.value,toppings,quantity.valueAsNumber);$("#total").value=dollars(result.totalCents);$("#quantityError").textContent='';quantity.removeAttribute('aria-invalid');}
  catch(error){$("#total").value='—';$("#quantityError").textContent=error.message;quantity.setAttribute('aria-invalid','true');}
  $("#description").textContent=state.description;
  $("#baseCost").textContent=base.value+" starts at "+dollars(state.baseCents)+" per cup";
  $("#chain").textContent=state.chain;
  $("#items").replaceChildren(...state.steps.map(({name:t,addedCents,subtotalCents},i)=>{const li=document.createElement("li");li.textContent=t+" +"+dollars(addedCents)+" · subtotal "+dollars(subtotalCents)+" ";const button=document.createElement("button");button.type="button";button.dataset.remove=String(i);button.textContent="Remove";button.setAttribute("aria-label","Remove "+t+" at position "+(i+1));li.append(button);return li;}));
  const atLimit=toppings.length>=MAX_TOPPINGS;
  $("#count").textContent=atLimit?"100 of 100 add-ons. Undo or clear to add another.":toppings.length+" of "+MAX_TOPPINGS+" add-ons";
  const restoreFocus=atLimit&&choices.includes(document.activeElement);
  for(const btn of choices)btn.disabled=atLimit;
  $("#undo").disabled=!toppings.length;
  $("#clear").disabled=!toppings.length;
  if(restoreFocus)$("#undo").focus();
}
$("#choices").addEventListener("click",e=>{const t=e.target.closest("button")?.dataset.add;if(t && toppings.length<MAX_TOPPINGS){toppings.push(t);render();}});
$("#items").addEventListener("click",e=>{
  const button=e.target.closest("button[data-remove]");
  if(!button)return;
  const i=Number(button.dataset.remove);
  if(!Number.isInteger(i)||i<0||i>=toppings.length)return;
  toppings.splice(i,1);render();
  // The old button was replaced; keep keyboard users at the nearest item.
  const next=$('#items').querySelectorAll('button[data-remove]')[Math.min(i,toppings.length-1)];
  (next||choices[0]).focus();
});
base.addEventListener("change",render);quantity.addEventListener("input",render);
$("#undo").addEventListener("click",()=>{toppings.pop();render();if(!toppings.length)choices[0].focus();});
$("#clear").addEventListener("click",()=>{toppings.length=0;render();choices[0].focus();});
render();