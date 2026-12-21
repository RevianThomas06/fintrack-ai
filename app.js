'use strict';
const colors=['#b25336','#d29646','#337367','#5e6c97'];
let data=structuredClone(Model.transactions);
let plan={...Model.limits};
let selected=2;
const money=n=>'₹'+Math.abs(n).toLocaleString('en-IN');
const signed=n=>(n>0?'+':n<0?'−':'')+money(n);
const amountField=(title,key,n)=>field(title,key,n,'type="number" min="1" max="9999999" required');
function ring(parts,total){
  let end=0;
  const gradient=parts.map((p,i)=>{
    const start=end;
    end+=p.spent*100/total;
    return colors[i]+' '+start+'% '+end+'%';
  }).join(',');
  return `<div class="mix"><div class="ring" style="background:conic-gradient(${gradient})"><div><small>Expenses</small><b>${money(total)}</b></div></div><div>`+
    parts.map((p,i)=>row(`<i style="color:${colors[i]}">●</i> ${p.key}`,Math.round(p.spent*100/total)+'%')).join('')+'</div></div>';
}
function render(){
  const {parts,spent,budget,gap}=Model.totals(data,plan);
  if(page===0){
    show('December spending','A monthly review of your sample expenses in Indian rupees.',
      metrics([['Expenses',money(spent),data.length+' transactions'],['Monthly budget',money(budget),'Across four categories'],
        [gap>0?'Over budget':gap<0?'Available':'On budget',money(gap),Math.abs(100*gap/budget).toFixed(1)+'% of the plan']])+
      pair(panel('Spending mix',ring(parts,spent)+actions(go('Review transactions',1))),
        panel('Budget breakdown',bars(parts.map(p=>[p.key,p.spent,money(p.spent)]))+actions(go('Change plan',2)))) );
  } else if(page===1){
    const t=data[selected];
    show('Check expense categories','Select a merchant to correct its category or enter a new expense.',
      pair(panel('December ledger',table(['Day','Description','Category','Amount'],data.map((t,i)=>[
        t.day,button(esc(t.name),'pick',i===selected?'primary':'',i),t.category,money(t.amount)
      ]))),panel(t?'Selected expense':'New expense',`<form id="expense">
        ${field('Description','name',t?.name||'','maxlength="45" required')}
        ${field('Day in December','day',t?.day||1,'type="number" min="1" max="31" required')}
        ${amountField('Amount in rupees','amount',t?.amount||1)}
        ${choose('Category','category',Model.categories,t?.category||'Other')}
        ${actions('<button class="primary">Save expense</button>',button('Suggest category','suggest'))}</form>`+
        '<p>Suggestions use the words in the description. You can change the category before saving.</p>'),'wide'),
        button('＋ Add expense','pick','primary',-1));
  } else {
    const repeats=Model.recurring(data);
    show('Plan and actuals','Positive gaps show spending above a category limit.',
      pair(panel('December comparison',table(['Category','Budget','Actual','Gap'],parts.map(p=>
        [p.key,money(p.budget),money(p.spent),signed(p.gap)]).concat([['Total',money(budget),money(spent),signed(gap)]]))+
        '<h3>Possible recurring expenses</h3><p>Same name and amount as the November sample.</p>'+
        (repeats.map(t=>row(esc(t.name),money(t.amount))).join('')||'<p>No matches.</p>')),
        panel('Adjust the plan','<form id="plan">'+Model.categories.map(k=>amountField(k,k,plan[k])).join('')+
        actions('<button class="primary">Apply budget</button>')+'</form>'),'wide'));
  }
}
function act(action,value){
  if(action==='pick'){selected=Number(value);render();el('[name="name"]').focus();}
  if(action==='suggest') el('select').value=Model.classify(el('[name="name"]').value);
}
document.addEventListener('submit',e=>{
  e.preventDefault();
  const x=Object.fromEntries(new FormData(e.target));
  try{
    if(e.target.id==='plan'){
      plan=Object.fromEntries(Model.categories.map(k=>[k,Model.rupees(x[k])]));
    } else {
      if(!x.name.trim()) throw Error('Add a description.');
      const t={name:x.name.trim(),category:x.category,day:Number(x.day),amount:Model.rupees(x.amount)};
      if(selected===-1) data.push(t);else data[selected]=t;
      data.sort((a,b)=>a.day-b.day);
      selected=data.indexOf(t);
    }
    render();notice('Changes applied to this demo.');
  }catch(err){notice(err.message);}
});

render();
