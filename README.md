# 💳 Alke Wallet · Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white) ![jQuery](https://img.shields.io/badge/jQuery-3.7-0769AD?logo=jquery&logoColor=white)

Interfaz de una **billetera digital** que simula las operaciones básicas de un banco: iniciar sesión, consultar saldo, depositar, enviar dinero a contactos y revisar el historial de movimientos.

> Primera versión (frontend) del proyecto Alke Wallet. La versión con backend en Django está en [alke-wallet](https://github.com/evelyntec/alke-wallet).

## ✨ Funcionalidades

- **Inicio de sesión** con usuario de demostración.
- Panel principal con saldo disponible y accesos rápidos.
- **Depósitos** con validación de montos.
- **Envío de dinero** a contactos con buscador y autocompletado.
- **Historial de movimientos** con filtros.
- Estado de la sesión, saldo y movimientos guardados en `sessionStorage`.
- Diseño responsivo con Bootstrap 5.

## 🔑 Usuario de demostración

| Correo | Contraseña |
|---|---|
| `evelyn@alke.com` | `alke2026` |

*(Credenciales ficticias, solo para la demostración en el navegador.)*

## 📁 Estructura

```
├── index.html · login.html · menu.html
├── deposit.html · sendmoney.html · transactions.html
├── css/styles.css
└── js/
    ├── data.js          ← datos simulados y manejo de sessionStorage
    ├── common.js        ← utilidades compartidas
    └── login.js · menu.js · deposit.js · sendmoney.js · transactions.js
```

## ▶️ Cómo ejecutarlo

No requiere instalación: abre `index.html` en el navegador o publícalo con **GitHub Pages**.

---

## 👩‍💻 Autora

**Evelyn Álvarez Vásquez** · Técnica en Informática en formación (IPLACEX) · Profesora y Magíster en Didáctica de la Matemática

[![LinkedIn](https://img.shields.io/badge/LinkedIn-profesoraevelyn-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/profesoraevelyn/)
[![GitHub](https://img.shields.io/badge/GitHub-evelyntec-181717?logo=github&logoColor=white)](https://github.com/evelyntec)
[![Web](https://img.shields.io/badge/Web-profesoraevelyn.com-00B8D9?logo=googlechrome&logoColor=white)](https://profesoraevelyn.com)
