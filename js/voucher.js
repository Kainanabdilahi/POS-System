window.Voucher = (() => {
  const money=n=>App.money(n);
  function markup(sale, print=false) {
    const st=Store.get('settings'); const customer=sale.customerName ? `<p><b>Customer:</b> ${App.escape(sale.customerName)}</p>` : '';
    return `<article class="receipt ${print?'print-receipt':''}">
      <header><h2>${App.escape(st.businessName)}</h2><p>${App.escape(st.address)}<br>${App.escape(st.phone)}</p><hr><h3>SALES RECEIPT</h3><p><b>${sale.voucher}</b><br>${App.formatDate(sale.createdAt)}</p></header>
      <div class="receipt-meta"><span>Cashier: ${App.escape(sale.cashier)}</span>${customer}</div>
      <table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead><tbody>${sale.items.map(i=>`<tr><td>${App.escape(i.name)}<small>${money(i.price)} each</small></td><td>${i.qty}</td><td>${money(i.total)}</td></tr>`).join('')}</tbody></table>
      <div class="receipt-totals"><p><span>Subtotal</span><b>${money(sale.subtotal)}</b></p><p><span>Discount</span><b>− ${money(sale.discount)}</b></p><p class="grand"><span>TOTAL</span><b>${money(sale.total)}</b></p><p><span>Paid (${sale.paymentMethod})</span><b>${money(sale.amountPaid)}</b></p><p><span>Change</span><b>${money(sale.change)}</b></p></div><footer>Thank you for your purchase!<br>Keep this receipt as proof of purchase.</footer>
    </article>`;
  }
  function show(sale){ App.modal('Voucher '+sale.voucher, `<div class="voucher-wrap">${markup(sale)}</div>`, `<button class="btn secondary" data-close-modal>Close</button><button class="btn primary" id="printVoucher">Print Voucher</button>`); document.getElementById('printVoucher').onclick=()=>print(sale); }
  function print(sale){const w=window.open('', '_blank', 'width=440,height=700'); w.document.write(`<!doctype html><html><head><title>${sale.voucher}</title><link rel="stylesheet" href="${location.href.replace(/index\.html.*/, '')}css/style.css"></head><body class="print-body">${markup(sale,true)}<script>window.onload=()=>window.print()<\/script></body></html>`); w.document.close();}
  return {show,print};
})();
