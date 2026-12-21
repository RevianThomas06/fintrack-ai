'use strict';
const Model = (()=>{
  const limits={Home:12000,Food:6000,Travel:5000,Other:5000};
  const categories=Object.keys(limits);
  const rules={Home:/rent|repair/i,Food:/market|grocer|dinner|cafe|food/i,Travel:/train|transit|cab|flight/i};
  function classify(name){
    return Object.keys(rules).find(key=>rules[key].test(name))||'Other';
  }
  const transactions=[
    [2,'Rent',12000],[3,'Train pass',2500],[7,'Market',1850],[10,'Internet',900],
    [14,'Local transit',650],[15,'Groceries',2200],[16,'Dinner',800],[18,'Flight',2850],
    [19,'Books',2100],[21,'Cafe',650],[24,'Food delivery',2000],[28,'Music lessons',1500]
  ].map(([day,name,amount])=>({day,name,amount,category:classify(name)}));
  const prior=[['Rent',12000],['Train pass',2500],['Internet',900],['Groceries',1700]];
  function recurring(rows){
    return rows.filter(t=>prior.some(([name,amount])=>name===t.name && amount===t.amount));
  }
  function rupees(v){
    if(!/^\d{1,7}$/.test(String(v)) || Number(v)<1) throw Error('Enter positive whole rupees, up to 9,999,999.');
    return Number(v);
  }
  function totals(rows,plan){
    const parts=categories.map(key=>{
      const spent=rows.filter(t=>t.category===key).reduce((sum,t)=>sum+rupees(t.amount),0);
      const budget=rupees(plan[key]);
      return {key,spent,budget,gap:spent-budget};
    });
    const spent=parts.reduce((s,p)=>s+p.spent,0);
    const budget=parts.reduce((s,p)=>s+p.budget,0);
    return {parts,spent,budget,gap:spent-budget};
  }
  return {limits,categories,transactions,classify,totals,recurring,rupees};
})();
if (typeof module !== 'undefined') module.exports = Model;
