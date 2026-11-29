# NexArena — versión corregida

Abre la carpeta en VS Code y ejecuta index.html con Live Server. Alternativamente ejecuta `python -m http.server 8000` en esta carpeta y visita http://localhost:8000.

Único HTML: index.html. Las seis portadas del catálogo se cargan desde assets/images. El CSS activo está en css/site.css y los módulos en js/.

Registro local: nombre, GamerTag, correo y contraseña de mínimo seis caracteres. Las cuentas nuevas son jugadores. Para cerrar sesión usa el botón de la barra lateral. Cuentas demo: gamer@nexarena.gg / 123 (jugador); admin@nexarena.gg / admin (administrador, selecciona el rol correspondiente).

Esta es una demostración frontend: localStorage guarda cuentas y sesiones en el navegador, incluso las contraseñas sin cifrar. No uses contraseñas reales ni publiques esta autenticación como sistema seguro. Para producción se necesita backend, base de datos y autorización del servidor. Los datos de chat y estadísticas son simulados.

Validación: sintaxis JavaScript comprobada con Node; rutas de las seis portadas comprobadas. El navegador de pruebas bloqueó la navegación local, por lo que no se pudo completar una prueba visual de extremo a extremo.
