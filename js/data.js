const AlkeData = (() => {

  const USUARIO_DEMO = {
    email: 'evelyn@alke.com',
    password: 'alke2026',
    nombre: 'Evelyn Alvarez',
    cuenta: '**** **** **** 4026'
  };

  const SALDO_INICIAL = 1850000;

  const CONTACTOS = [
    { id: 1, nombre: 'Camila Rojas',    cuenta: 'CL-1122-3345', alias: 'cami.rojas' },
    { id: 2, nombre: 'Diego Fuentes',   cuenta: 'CL-9087-2210', alias: 'd.fuentes' },
    { id: 3, nombre: 'Valentina Soto',  cuenta: 'CL-5566-1234', alias: 'vale.soto' },
    { id: 4, nombre: 'Matías Herrera',  cuenta: 'CL-7788-4521', alias: 'matias.h' },
    { id: 5, nombre: 'Antonia Vega',    cuenta: 'CL-3344-9988', alias: 'anto.vega' },
    { id: 6, nombre: 'Sebastián Lagos', cuenta: 'CL-1010-2020', alias: 'seba.lagos' },
    { id: 7, nombre: 'Francisca Núñez', cuenta: 'CL-4455-6677', alias: 'fran.nunez' },
    { id: 8, nombre: 'Joaquín Pérez',   cuenta: 'CL-8899-0011', alias: 'joaco.perez' }
  ];

  const TX_INICIALES = [
    { id: 1, nombre: 'Camila Rojas',   tipo: 'Transferencia enviada',  fecha: '2026-06-28', monto: -45000,  estado: 'ok' },
    { id: 2, nombre: 'Depósito',       tipo: 'Carga de fondos',        fecha: '2026-06-27', monto:  300000, estado: 'ok' },
    { id: 3, nombre: 'Diego Fuentes',  tipo: 'Transferencia recibida', fecha: '2026-06-26', monto:  125000, estado: 'ok' },
    { id: 4, nombre: 'Valentina Soto', tipo: 'Transferencia enviada',  fecha: '2026-06-25', monto: -80000,  estado: 'ok' },
    { id: 5, nombre: 'Depósito',       tipo: 'Carga de fondos',        fecha: '2026-06-23', monto:  500000, estado: 'ok' },
    { id: 6, nombre: 'Matías Herrera', tipo: 'Transferencia enviada',  fecha: '2026-06-21', monto: -32500,  estado: 'pend' }
  ];

  function _get(clave, valorDefecto) {
    try {
      const v = sessionStorage.getItem(clave);
      return v ? JSON.parse(v) : valorDefecto;
    } catch (e) { return valorDefecto; }
  }
  function _set(clave, valor) {
    try { sessionStorage.setItem(clave, JSON.stringify(valor)); } catch (e) {}
  }

  function getSaldo()        { return _get('alke_saldo', SALDO_INICIAL); }
  function setSaldo(v)       { _set('alke_saldo', v); }
  function getTransacciones(){ return _get('alke_tx', TX_INICIALES); }
  function setTransacciones(arr) { _set('alke_tx', arr); }

  function agregarTransaccion(tx) {
    const lista = getTransacciones();
    tx.id = Date.now();
    lista.unshift(tx);
    setTransacciones(lista);
    return tx;
  }

  function estaLogueado() { return _get('alke_sesion', false) === true; }
  function iniciarSesion() { _set('alke_sesion', true); }
  function cerrarSesion()  {
    sessionStorage.removeItem('alke_sesion');
    sessionStorage.removeItem('alke_saldo');
    sessionStorage.removeItem('alke_tx');
  }

  function formatoCLP(num) {
    const signo = num < 0 ? '-' : '';
    const abs = Math.abs(num);
    return signo + '$' + abs.toLocaleString('es-CL');
  }

  return {
    USUARIO_DEMO, CONTACTOS,
    getSaldo, setSaldo,
    getTransacciones, setTransacciones, agregarTransaccion,
    estaLogueado, iniciarSesion, cerrarSesion,
    formatoCLP
  };
})();