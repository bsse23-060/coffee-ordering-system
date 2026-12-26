import {order,quote,dollars,additions,MAX_TOPPINGS} from "./order.mjs";
const base=document.querySelector("#base"), quantity=document.querySelector("#quantity"), toppings=[];
const $=selector=>document.querySelector(selector);
const choices=[...document.querySelectorAll("#choices button")];
function render(){
  const state=order(base.value,toppings);
  $("#unitTotal").textContent=dollars(state.cents)+' per cup';
  try{const result=quote(base.value,toppings,quantity.valueAsNumber);$("#total").value=dollars(result.totalCents);$("#quantityError").textContent='';quantity.removeAttribute('aria-invalid');}
  catch(error){$("#total").value='—';$("#quantityError").textContent=error.message;quantity.setAttribute('aria-invalid','true');}
  $("#description").textContent=state.description;
  $("#chain").textContent=state.chain;
  $("#items").replaceChildren(...toppings.map(t=>{const li=document.createElement("li");li.textContent=t+" "+dollars(additions[t]);return li;}));
  const atLimit=toppings.length>=MAX_TOPPINGS;
  $("#count").textContent=atLimit?"100 of 100 add-ons. Undo or clear to add another.":toppings.length+" of "+MAX_TOPPINGS+" add-ons";
  const restoreFocus=atLimit&&choices.includes(document.activeElement);
  for(const btn of choices)btn.disabled=atLimit;
  $("#undo").disabled=!toppings.length;
  $("#clear").disabled=!toppings.length;
  if(restoreFocus)$("#undo").focus();
}
$("#choices").addEventListener("click",e=>{const t=e.target.closest("button")?.dataset.add;if(t && toppings.length<MAX_TOPPINGS){toppings.push(t);render();}});
base.addEventListener("change",render);quantity.addEventListener("input",render);
$("#undo").addEventListener("click",()=>{toppings.pop();render();if(!toppings.length)choices[0].focus();});
$("#clear").addEventListener("click",()=>{toppings.length=0;render();choices[0].focus();});
render();