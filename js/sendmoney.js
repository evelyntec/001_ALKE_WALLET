$(function () {
  AlkeUI.protegerRuta();
  AlkeUI.montarNavbar('sendmoney');
  AlkeUI.pintarFooter();

  let contactos = AlkeData.CONTACTOS.slice();
  let seleccionado = null;

  const $saldo = $('#saldo-actual');
  const $buscar = $('#buscar-contacto');
  const $lista = $('#lista-sugerencias');

  $saldo.text(AlkeData.formatoCLP(AlkeData.getSaldo()));

  function iniciales(nombre) {
    return nombre.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
  }

  function pintarChips() {
    const html = contactos.slice(0, 5).map(c =>
      `<div class="contacto-chip" data-id="${c.id}">
         <span class="av">${iniciales(c.nombre)}</span>${c.nombre.split(' ')[0]}
       </div>`).join('');
    $('#chips-recientes').html(html);
  }
  pintarChips();

  $('#chips-recientes').on('click', '.contacto-chip', function () {
    const c = contactos.find(x => x.id == $(this).data('id'));
    if (c) elegirContacto(c);
  });

  function filtrar(texto) {
    texto = texto.toLowerCase().trim();
    if (!texto) return [];
    return contactos.filter(c =>
      c.nombre.toLowerCase().includes(texto) ||
      c.alias.toLowerCase().includes(texto));
  }

  function pintarSugerencias(items) {
    if (!items.length) { $lista.removeClass('visible').empty(); return; }
    const html = items.map(c =>
      `<div class="autocomplete-item" data-id="${c.id}">
         <span class="av">${iniciales(c.nombre)}</span>
         <div>
           <div class="nom">${c.nombre}</div>
           <div class="cta">@${c.alias} · ${c.cuenta}</div>
         </div>
       </div>`).join('');
    $lista.html(html).addClass('visible');
  }

  $buscar.on('input', function () {
    seleccionado = null;
    $('#destinatario-box').slideUp(150);
    pintarSugerencias(filtrar($(this).val()));
    $('#err-contacto').text('');
  });

  $buscar.on('focus', function () {
    if ($(this).val()) pintarSugerencias(filtrar($(this).val()));
  });

  $lista.on('click', '.autocomplete-item', function () {
    const c = contactos.find(x => x.id == $(this).data('id'));
    if (c) elegirContacto(c);
  });

  $(document).on('click', function (e) {
    if (!$(e.target).closest('.autocomplete-wrap').length) $lista.removeClass('visible');
  });

  function elegirContacto(c) {
    seleccionado = c;
    $buscar.val(c.nombre);
    $lista.removeClass('visible');
    $('#dest-av').text(iniciales(c.nombre));
    $('#dest-nom').text(c.nombre);
    $('#dest-cta').text('@' + c.alias + ' · ' + c.cuenta);
    $('#destinatario-box').slideDown(180);
  }

  $('#form-envio').on('submit', function (e) {
    e.preventDefault();
    let ok = true;
    const monto = parseInt($('#monto-envio').val(), 10);
    const saldo = AlkeData.getSaldo();

    if (!seleccionado) { $('#err-contacto').text('Selecciona un contacto de la lista.'); ok = false; }
    if (!monto || isNaN(monto) || monto <= 0) { $('#err-monto').text('Ingresa un monto válido.'); ok = false; }
    else if (monto > saldo) { $('#err-monto').text('Saldo insuficiente para esta transferencia.'); ok = false; }

    if (!ok) return;

    const nuevoSaldo = saldo - monto;
    AlkeData.setSaldo(nuevoSaldo);
    AlkeData.agregarTransaccion({
      nombre: seleccionado.nombre,
      tipo: 'Transferencia enviada',
      fecha: new Date().toISOString().slice(0, 10),
      monto: -monto,
      estado: 'ok'
    });

    $saldo.text(AlkeData.formatoCLP(nuevoSaldo)).addClass('pulse-saldo');
    setTimeout(() => $saldo.removeClass('pulse-saldo'), 600);

    AlkeUI.toast('Enviaste ' + AlkeData.formatoCLP(monto) + ' a ' + seleccionado.nombre.split(' ')[0] + '.');

    this.reset();
    seleccionado = null;
    $('#destinatario-box').slideUp(150);
  });

  $('#btn-guardar-contacto').on('click', function () {
    const nombre = $('#nc-nombre').val().trim();
    const cuenta = $('#nc-cuenta').val().trim();
    let ok = true;
    $('#err-nc-nombre').text(''); $('#err-nc-cuenta').text('');

    if (nombre.length < 3) { $('#err-nc-nombre').text('Ingresa un nombre válido.'); ok = false; }
    if (cuenta.length < 5) { $('#err-nc-cuenta').text('Ingresa un número de cuenta válido.'); ok = false; }
    if (!ok) return;

    const nuevo = {
      id: Date.now(),
      nombre: nombre,
      cuenta: cuenta,
      alias: nombre.toLowerCase().replace(/\s+/g, '.').slice(0, 14)
    };
    contactos.unshift(nuevo);
    pintarChips();

    bootstrap.Modal.getInstance(document.getElementById('modalContacto')).hide();
    $('#nc-nombre').val(''); $('#nc-cuenta').val('');

    AlkeUI.toast('Contacto "' + nombre.split(' ')[0] + '" agregado a tu agenda.');
    elegirContacto(nuevo);
  });
});