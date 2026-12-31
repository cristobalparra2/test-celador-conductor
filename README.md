# Test Celador Conductor — app móvil

## Regla permanente de Cristobal: «Siempre sean iguales» (2026-12-31)

Las cuatro versiones de la app —el espacio de Muse
(`~/workspace/ts-spaces/test-celador-conductor`, la referencia), el
APK de Android, el IPA de iPhone y la PWA— deben ser **siempre
iguales** en pantallas, textos, funciones y aspecto, y con el mismo
número de versión. Cada tanda de cambios se verifica contra el
espacio antes de entregar: ninguna versión se entrega con pantallas,
textos, funciones o aspecto distintos de los del espacio. Si algo no
puede ser igual en una versión, se le dice a Cristobal antes de
entregar, nunca se entrega distinta en silencio. La misma regla está
escrita en el `DATA-PLAN.md` del espacio.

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
