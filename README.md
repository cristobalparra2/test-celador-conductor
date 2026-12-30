# Test Celador Conductor — app móvil

## Web instalable (PWA) — se actualiza sola
Cuarta versión, además de la app de Muse, el APK y el IPA:
https://cristobalparra2.github.io/test-celador-conductor/app/

Es una carcasa en `app/` que carga la misma app de `www/` (la del APK/IPA),
así que cualquier cambio publicado en `www/` se refleja solo en la PWA al
abrirla con internet, sin reinstalar nada. Con service worker: tras la
primera carga funciona sin internet desde la caché. Misma sincronización
Supabase con su cuenta. Instrucciones de instalación (Android/tablet
Chrome «Instalar aplicación», iPhone Safari «Añadir a pantalla de inicio»)
en `app/INSTRUCCIONES-PWA.md`.

## Android (APK)
`Test-Celador-Conductor.apk` (en `~/workspace/your_files/`) es un APK debug firmado,
instalable por sideload en Android 8.0+ (minSdk 26): copiarlo al móvil, abrirlo y
permitir instalar apps de esa fuente si Android lo pide. No necesita internet:
lleva dentro el banco (6.961 preguntas, 60 señaladas excluidas), los 13 exámenes
oficiales, derogadas/anuladas y las 1.078 previsibles. El historial se guarda en
el propio dispositivo (localStorage del WebView).

Reconstruir: `./build-apk.sh` (usa el JDK 17 y el Android SDK de `tools/`,
compilación manual con aapt2/javac/d8/apksigner porque Gradle no pudo arrancar
su daemon en este entorno). También hay proyecto Capacitor completo en
`android/` para compilar con Android Studio/Gradle en un ordenador normal.

## iOS (IPA)
En este entorno Linux no se puede generar un IPA instalable: compilar y firmar
una app iOS exige macOS con Xcode y una cuenta/certificado de Apple; sin eso,
cualquier .ipa sería falso y no se instalaría en un iPhone normal. Por eso no
se entrega un IPA vacío.

Lo que sí se entrega es el proyecto iOS completo de Capacitor en `ios/`
(comprimido en `~/workspace/your_files/Test-Celador-Conductor-proyecto-iOS.zip`),
con la misma web app y datos en `ios/App/App/public`. Para obtener el IPA:
1. En un Mac con Xcode: `npm install && npx cap sync ios` en la raíz del proyecto.
2. Abrir `ios/App/App.xcworkspace` en Xcode.
3. En Signing & Capabilities, elegir tu equipo (Apple ID; con cuenta gratuita la
   app caduca a los 7 días, con cuenta de desarrollador de pago dura 1 año).
4. Conectar el iPhone y pulsar Run, o Product > Archive para generar el .ipa.

<!-- Relanzamiento de la compilación del IPA: 2026-12-28 -->
<!-- Relanzamiento de la compilación del IPA (2): 2026-12-28 -->
<!-- Relanzamiento de la compilación del IPA (3): 2026-12-28 -->
<!-- Relanzamiento de la compilación del IPA (4): 2026-12-28 -->
<!-- Relanzamiento de la compilación del IPA (5): 2026-12-28 -->
<!-- Relanzamiento de la compilación del IPA (6): 2026-12-28 -->
<!-- Relanzamiento de la compilación del IPA (7): 2026-12-29 -->
<!-- Relanzamiento de la compilación del IPA (8): 2026-12-29 -->
<!-- Relanzamiento de la compilación del IPA 1.130 (9): 2026-12-29 -->
<!-- Relanzamiento de la compilación del IPA 1.130 (10): 2026-12-29 -->
<!-- Relanzamiento de la compilación del IPA 1.130 (11): 2026-12-29 -->
<!-- Relanzamiento de la compilación del IPA 1.132 (12): 2026-12-30 -->
<!-- Relanzamiento de la compilación del IPA 1.132 (13): 2026-12-30 -->
<!-- Relanzamiento de la compilación del IPA 1.132 (14): 2026-12-30 -->
<!-- Relanzamiento de la compilación del IPA 1.132 (15): 2026-12-30 -->

Versión actual: 2.1 (clasificación total pregunta a pregunta, 30-12-2026).
