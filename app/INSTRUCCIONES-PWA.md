# Test Celador Conductor — versión web instalable (PWA)

La cuarta versión de la app: una sola web que se instala en el móvil, la
tablet y el iPhone, y **se actualiza sola** en todos. Es la misma app que
llevan el APK y el IPA (carga el mismo `www/` del repositorio), con el
mismo contenido, las mismas funciones y la misma sincronización con tu
cuenta: inicia sesión con el icono de perfil y tu progreso viaja entre
dispositivos igual que en las demás versiones.

**Dirección:** https://cristobalparra2.github.io/test-celador-conductor/app/

## Instalarla

### Android y tablet (Chrome)
1. Abre la dirección de arriba en Chrome.
2. Toca el botón «⬇ Instalar la app» si aparece, o el menú ⋮ de Chrome →
   «Instalar aplicación» (en algunos móviles: «Añadir a pantalla de inicio»).
3. Confirma «Instalar». Queda el icono con la ambulancia en tu pantalla,
   como una app más, a pantalla completa.

### iPhone (Safari)
1. Abre la dirección de arriba en **Safari** (tiene que ser Safari, no Chrome).
2. Toca el botón Compartir (el cuadrado con la flecha hacia arriba).
3. Baja y toca «Añadir a pantalla de inicio» → «Añadir».
4. Queda el icono en tu pantalla de inicio y se abre a pantalla completa.

## Cómo se actualiza sola

- La PWA no lleva una copia propia de la app: cada vez que la abres con
  internet carga la versión más reciente publicada en `www/` de este
  repositorio, la misma que se mete en el APK y el IPA. Cuando se publica
  un cambio, la PWA lo tiene al abrirla, sin reinstalar ni descargar nada.
- Los datos (preguntas, exámenes, temario, tarjetas) se guardan en la
  caché del dispositivo la primera vez y se renuevan en segundo plano
  cuando cambian.
- **Sin internet** funciona tras la primera carga con conexión: preguntas,
  exámenes, temario y tarjetas van en caché, y tu progreso se guarda en el
  dispositivo y se sincroniza al volver la conexión, igual que en el APK/IPA.

## Límites honestos

- La primera carga necesita internet (descarga unos 10 MB de datos).
- En iPhone es un acceso de Safari a pantalla completa, no una app de la
  App Store: iOS puede borrar la caché si pasa mucho tiempo sin abrirla o
  si el móvil va justo de espacio; en ese caso, al abrirla con internet se
  descarga de nuevo y tu progreso sigue a salvo en tu cuenta sincronizada.
- El progreso local de la PWA es independiente del APK/IPA hasta que
  inicias sesión: con la sesión iniciada, todo se sincroniza entre las
  cuatro versiones.
