const AlkeUI = (() => {

  function protegerRuta() {
    if (!AlkeData.estaLogueado()) {
      window.location.href = 'login.html';
    }
  }

  function pintarNavbar(activa) {
    const links = [
      { href: 'menu.html',         txt: 'Inicio',       id: 'menu' },
      { href: 'deposit.html',      txt: 'Depositar',    id: 'deposit' },
      { href: 'sendmoney.html',    txt: 'Enviar',       id: 'sendmoney' },
      { href: 'transactions.html', txt: 'Movimientos',  id: 'transactions' }
    ];

    const logoSVG = `
      <span class="marca-logo">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 7h18v12H3z"/><path d="M3 10h18"/><circle cx="17" cy="14.5" r="1.3" fill="#fff" stroke="none"/>
        </svg>
      </span>`;

    const itemsHTML = links.map(l =>
      `<li class="nav-item">
         <a class="nav-link ${l.id === activa ? 'activo' : ''}" href="${l.href}">${l.txt}</a>
       </li>`).join('');

    return `
    <nav class="navbar navbar-expand-lg navbar-dark">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center" href="menu.html">
          <span class="marca">${logoSVG}<span class="marca-texto">Alke<span>Wallet</span></span></span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navContenido" aria-controls="navContenido"
                aria-expanded="false" aria-label="Abrir menú">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navContenido">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            ${itemsHTML}
            <li class="nav-item ms-lg-2">
              <button class="btn btn-claro btn-sm" id="btnSalir" type="button">Cerrar sesión</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>`;
  }

  function montarNavbar(activa) {
    const cont = document.getElementById('navbar-zona');
    if (!cont) return;
    cont.innerHTML = pintarNavbar(activa);
    const btn = document.getElementById('btnSalir');
    if (btn) btn.addEventListener('click', () => {
      AlkeData.cerrarSesion();
      window.location.href = 'login.html';
    });
  }

  function pintarFooter() {
    const cont = document.getElementById('footer-zona');
    const anio = new Date().getFullYear();
    const html = `
      <footer class="pie">
        <p>Alke Wallet — Solución de billetera digital segura y fácil de usar.</p>
        <p>Desarrollado por <span class="pie-marca">Evelyn Alvarez</span> ·
           <strong>BootCamp Python</strong> · ${anio >= 2026 ? anio : 2026}</p>
      </footer>`;
    if (cont) cont.innerHTML = html;
  }

  function toast(mensaje, tipo = 'exito') {
    let zona = document.querySelector('.toast-zona');
    if (!zona) {
      zona = document.createElement('div');
      zona.className = 'toast-zona';
      document.body.appendChild(zona);
    }
    const icoOk = `<svg class="t-ico" viewBox="0 0 24 24" fill="none" stroke="#1ca97c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
    const icoErr = `<svg class="t-ico" viewBox="0 0 24 24" fill="none" stroke="#e0436b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/></svg>`;
    const t = document.createElement('div');
    t.className = 'toast' + (tipo === 'error' ? ' error' : '');
    t.innerHTML = (tipo === 'error' ? icoErr : icoOk) + `<span>${mensaje}</span>`;
    zona.appendChild(t);
    $(t).hide().fadeIn(250);
    setTimeout(() => { $(t).fadeOut(300, () => t.remove()); }, 3200);
  }

  return { protegerRuta, montarNavbar, pintarFooter, toast };
})();