$(function () {
  AlkeUI.protegerRuta();
  AlkeUI.montarNavbar('menu');
  AlkeUI.pintarFooter();

  const u = AlkeData.USUARIO_DEMO;
  $('#saludo').text('Hola, ' + u.nombre.split(' ')[0] + ' 👋');
  $('#num-cuenta').text(u.cuenta);

  const saldo = AlkeData.getSaldo();
  animarConteo($('#saldo-actual'), 0, saldo, 900);

  const tx = AlkeData.getTransacciones();
  let ingresos = 0, egresos = 0;
  tx.forEach(t => { t.monto > 0 ? ingresos += t.monto : egresos += Math.abs(t.monto); });

  $('#stat-ingresos').text(AlkeData.formatoCLP(ingresos));
  $('#stat-egresos').text(AlkeData.formatoCLP(egresos));
  $('#stat-cantidad').text(tx.length);

  $('.acceso').each(function (i) {
    $(this).css('opacity', 0).delay(120 * i).animate({ opacity: 1 }, 400);
  });

  function animarConteo($el, desde, hasta, ms) {
    const pasos = 40;
    const inc = (hasta - desde) / pasos;
    let actual = desde, n = 0;
    const timer = setInterval(() => {
      actual += inc; n++;
      $el.text(AlkeData.formatoCLP(Math.round(actual)));
      if (n >= pasos) { clearInterval(timer); $el.text(AlkeData.formatoCLP(hasta)); }
    }, ms / pasos);
  }
});