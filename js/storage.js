/* Small, defensive localStorage data layer. */
window.Store = (() => {
  const prefix = 'swiftpos_';
  const defaults = {
    products: [
      {id:'p1', name:'Classic Coffee', sku:'DRK-001', category:'Beverages', buyingPrice:1.20, sellingPrice:2.50, stock:30},
      {id:'p2', name:'Mineral Water', sku:'DRK-002', category:'Beverages', buyingPrice:0.35, sellingPrice:1.00, stock:45},
      {id:'p3', name:'Butter Croissant', sku:'BAK-001', category:'Bakery', buyingPrice:0.70, sellingPrice:1.80, stock:18},
      {id:'p4', name:'Chocolate Cookie', sku:'SNK-001', category:'Snacks', buyingPrice:0.40, sellingPrice:1.20, stock:6},
      {id:'p5', name:'Notebook A5', sku:'STN-001', category:'Stationery', buyingPrice:1.50, sellingPrice:3.00, stock:12}
    ], customers: [], sales: [], voucherCounter: 0,
    settings: {businessName:'SwiftPOS Store', phone:'+254 700 000 000', address:'Nairobi, Kenya', cashier:'Admin', currency:'KES', lowStock:5}
  };
  const clone = x => JSON.parse(JSON.stringify(x));
  function get(key) { try { const raw = localStorage.getItem(prefix + key); return raw === null ? clone(defaults[key]) : JSON.parse(raw); } catch { return clone(defaults[key]); } }
  function set(key, value) { try { localStorage.setItem(prefix + key, JSON.stringify(value)); return true; } catch { return false; } }
  function remove(key) { localStorage.removeItem(prefix + key); }
  function init() { Object.keys(defaults).forEach(k => { if (localStorage.getItem(prefix+k) === null) set(k, defaults[k]); }); }
  function nextVoucher() { const n = Number(get('voucherCounter')) + 1; set('voucherCounter', n); return 'VCH-' + String(n).padStart(6,'0'); }
  function reset() { Object.keys(defaults).forEach(remove); init(); }
  return {get,set,remove,init,nextVoucher,reset,defaults};
})();
