$(function () {
  AlkeUI.protegerRuta();
  AlkeUI.montarNavbar('transactions');
  AlkeUI.pintarFooter();

  const tx = AlkeData.getTransacciones();
  let filtroActual = 'todos';

  let ingresos = 0, egresos = 0;
  tx.forEach(t => { t.monto > 0 ? ingresos += t.monto : egresos += Math.abs(t.monto); });
  $('#r-ingresos').text(AlkeData.formatoCLP(ingresos));
  $('#r-egresos').text(AlkeData.formatoCLP(egresos));
  $('#r-saldo').text(AlkeData.formatoCLP(AlkeData.getSaldo()));

  function fechaLinda(iso) {
    const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    const d = new Date(iso + 'T00:00:00');
    return d.getDate() + ' ' + meses[d.getMonth()] + ' ' + d.getFullYear();
  }

  function iniciales(nombre) {
    if (nombre === 'Depósito') return '$';
    return nombre.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
  }

  function pintar(filtro) {
    const filtrados = tx.filter(t => {
      if (filtro === 'in')  return t.monto > 0;
      if (filtro === 'out') return t.monto < 0;
      return true;
    });

    if (!filtrados.length) {
      $('#cuerpo-tabla').empty();
      $('#vacio').show();
      return;
    }
    $('#vacio').hide();

    const html = filtrados.map(t => {
      const entra = t.monto > 0;
      const clase = entra ? 'in' : 'out';
      const signo = entra ? '+' : '';
      const estadoHTML = t.estado === 'ok'
        ? '<span class="badge-estado ok">Completado</span>'
        : '<span class="badge-estado pend">Pendiente</span>';

      return `
        <tr>
          <td data-label="Detalle">
            <div class="tx-detalle">
              <span class="tx-avatar ${clase}">${iniciales(t.nombre)}</span>
              <div>
                <div class="tx-nombre">${t.nombre}</div>
                <div class="tx-tipo">${t.tipo}</div>
              </div>
            </div>
          </td>
          <td data-label="Fecha">${fechaLinda(t.fecha)}</td>
          <td data-label="Estado">${estadoHTML}</td>
          <td data-label="Monto" class="text-end">
            <span class="monto-tx ${clase}">${signo}${AlkeData.formatoCLP(t.monto).replace('-', '')}</span>
          </td>
        </tr>`;
    }).join('');

    $('#cuerpo-tabla').hide().html(html).fadeIn(250);
  }

  pintar(filtroActual);

  $('.filtro-btn').on('click', function () {
    $('.filtro-btn').removeClass('activo');
    $(this).addClass('activo');
    filtroActual = $(this).data('filtro');
    pintar(filtroActual);
  });
});