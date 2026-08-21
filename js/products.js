window.Products = (() => {
  const all = () => Store.get('products');
  const save = items => Store.set('products', items);
  const byId = id => all().find(p => p.id === id);
  function upsert(data) { const items=all(); const product={...data, buyingPrice:+data.buyingPrice, sellingPrice:+data.sellingPrice, stock:Math.max(0,parseInt(data.stock)||0)}; if(product.id){const i=items.findIndex(p=>p.id===product.id); if(i>-1)items[i]=product;}else{product.id='p_'+Date.now();items.push(product);} save(items); return product; }
  function deleteOne(id) { save(all().filter(p=>p.id!==id)); }
  function adjustStock(id, delta) { const items=all(), p=items.find(x=>x.id===id); if(!p || p.stock+delta<0) return false; p.stock+=delta; save(items); return true; }
  return {all,byId,upsert,deleteOne,adjustStock};
})();
