$(function () {
  AlkeUI.protegerRuta();
  AlkeUI.montarNavbar('deposit');
  AlkeUI.pintarFooter();

  const $saldo = $('#saldo-actual');
  const $monto = $('#monto');

  $saldo.text(AlkeData.formatoCLP(AlkeData.getSaldo()));

  $('.monto-rapido').on('click', function () {
    $('.monto-rapido').removeClass('activo');
    $(this).addClass('activo');
    $monto.val($(this).data('monto')).trigger('input');
  });

  $monto.on('input', function () {
    $('#err-monto').text('');
    $(this).css('border-color', '');
  });

  $('#form-deposito').on('submit', function (e) {
    e.preventDefault();
    const monto = parseInt($monto.val(), 10);

    if (!monto || isNaN(monto) || monto <= 0) {
      $('#err-monto').text('Ingresa un monto válido mayor a cero.');
      $monto.css('border-color', 'var(--rojo)');
      return;
    }
    if (monto > 5000000) {
      $('#err-monto').text('El depósito máximo por operación es $5.000.000.');
      $monto.css('border-color', 'var(--rojo)');
      return;
    }

    const nuevoSaldo = AlkeData.getSaldo() + monto;
    AlkeData.setSaldo(nuevoSaldo);

    AlkeData.agregarTransaccion({
      nombre: 'Depósito',
      tipo: 'Carga de fondos',
      fecha: new Date().toISOString().slice(0, 10),
      monto: monto,
      estado: 'ok'
    });

    $saldo.text(AlkeData.formatoCLP(nuevoSaldo)).addClass('pulse-saldo');
    setTimeout(() => $saldo.removeClass('pulse-saldo'), 600);

    AlkeUI.toast('Depósito de ' + AlkeData.formatoCLP(monto) + ' realizado con éxito.');

    this.reset();
    $('.monto-rapido').removeClass('activo');
  });
});