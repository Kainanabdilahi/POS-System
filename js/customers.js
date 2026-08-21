window.Customers = (() => {
  const all=()=>Store.get('customers'); const save=x=>Store.set('customers',x);
  function upsert(data){const items=all(); const c={...data}; if(c.id){const i=items.findIndex(x=>x.id===c.id); if(i>-1)items[i]=c;}else{c.id='c_'+Date.now();items.push(c);}save(items);return c;}
  function deleteOne(id){save(all().filter(c=>c.id!==id));}
  return {all,upsert,deleteOne};
})();
