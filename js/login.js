$(function () {

  if (AlkeData.estaLogueado()) {
    window.location.href = 'menu.html';
    return;
  }

  const $form = $('#form-login');
  const $email = $('#email');
  const $pass  = $('#password');

  const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function limpiarError($input, idError) {
    $('#' + idError).text('');
    $input.css('border-color', '');
  }
  function marcarError($input, idError, msg) {
    $('#' + idError).text(msg);
    $input.css('border-color', 'var(--rojo)');
  }

  $email.on('input', () => limpiarError($email, 'err-email'));
  $pass.on('input', () => limpiarError($pass, 'err-password'));

  $form.on('submit', function (e) {
    e.preventDefault();
    let ok = true;

    const email = $email.val().trim();
    const pass  = $pass.val();

    if (!email) { marcarError($email, 'err-email', 'Ingresa tu correo.'); ok = false; }
    else if (!reEmail.test(email)) { marcarError($email, 'err-email', 'Correo no válido.'); ok = false; }

    if (!pass) { marcarError($pass, 'err-password', 'Ingresa tu contraseña.'); ok = false; }
    else if (pass.length < 6) { marcarError($pass, 'err-password', 'Mínimo 6 caracteres.'); ok = false; }

    if (!ok) return;

    const u = AlkeData.USUARIO_DEMO;
    if (email.toLowerCase() === u.email && pass === u.password) {
      AlkeData.iniciarSesion();
      $('#zona-alerta').html(`
        <div class="alerta exito">
          <svg viewBox="0 0 24 24" fill="none" stroke="#0f7355" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
          <span>¡Acceso correcto! Redirigiendo a tu billetera…</span>
        </div>`);
      setTimeout(() => window.location.href = 'menu.html', 900);
    } else {
      $('#zona-alerta').html(`
        <div class="alerta error">
          <svg viewBox="0 0 24 24" fill="none" stroke="#b32753" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg>
          <span>Correo o contraseña incorrectos. Revisa tus datos.</span>
        </div>`);
      $form.addClass('shake');
      setTimeout(() => $form.removeClass('shake'), 500);
    }
  });
});