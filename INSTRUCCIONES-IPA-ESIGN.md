# Cómo obtener el IPA sin firmar y firmarlo con ESign (Windows)

La idea: GitHub compila la app en un Mac de la nube (gratis para repositorios
públicos; en privados consume minutos de macOS de tu cuenta), te descargas el
IPA **sin firmar** y lo firmas tú con ESign usando tu certificado.

## 1. Crear la cuenta y el repositorio en GitHub

1. Entra en https://github.com y crea una cuenta si no la tienes.
2. Pulsa **New repository**. Nombre, por ejemplo: `test-celador-conductor`.
   - Si lo pones **público**, los minutos de compilación en macOS son gratis
     e ilimitados, pero cualquiera puede ver el código y las preguntas.
   - Si lo pones **privado**, tienes minutos gratis al mes, pero los de macOS
     cuentan multiplicados (x10), así que no abuses de recompilar.
3. No marques "Add a README" ni .gitignore: el proyecto ya los lleva.

## 2. Subir el proyecto

Descomprime `Test-Celador-Conductor-proyecto-iOS.zip` en tu Windows. Dentro
está la carpeta del proyecto con, entre otras cosas:

- `.github/workflows/build-ipa.yml` ← la receta de compilación
- `ios/` ← proyecto iOS (Capacitor)
- `www/` ← la app web con todas las preguntas
- `package.json`, `package-lock.json`, `capacitor.config.json`
- `INSTRUCCIONES-IPA-ESIGN.md` ← este archivo

La forma más fácil sin instalar nada: en la página del repositorio vacío,
pulsa **uploading an existing file** y arrastra **el contenido** de la carpeta
del proyecto (no la carpeta en sí, sino lo de dentro, incluida la carpeta
oculta `.github`). Ojo: la subida web de GitHub tiene límite de archivos por
tanda; si te da problemas, instala **GitHub Desktop** (gratis, para Windows),
clona el repositorio, copia dentro el contenido del proyecto y pulsa
**Commit** y **Push**. Con GitHub Desktop es lo más fiable.

No subas `node_modules`, `tools`, `android` ni `manual` si los tuvieras: el
`.gitignore` ya los excluye y GitHub instala lo que necesita.

## 3. Ejecutar la compilación en Actions

1. En tu repositorio, entra en la pestaña **Actions**.
2. A la izquierda verás **Compilar IPA sin firmar**. Pulsa sobre él.
3. Botón **Run workflow** → **Run workflow** otra vez para confirmar.
   (También se ejecuta solo cada vez que subas cambios a la rama principal.)
4. Espera unos minutos a que el círculo se ponga verde. Si se pone rojo,
   entra en la ejecución, mira qué paso falló y pásame el error: lo arreglo.

## 4. Descargar el IPA

1. Entra en la ejecución terminada en verde.
2. Abajo, en **Artifacts**, descarga
   **Test-Celador-Conductor-IPA-sin-firmar** (es un .zip).
3. Descomprímelo: dentro está `Test-Celador-Conductor.ipa`, **sin firmar**.
   Ese archivo tal cual no se instala en el iPhone: hay que firmarlo.

## 5. Firmar e instalar con ESign

ESign firma el IPA con un certificado. Necesitas:

- Un certificado válido: archivo `.p12` + su contraseña + archivo
  `.mobileprovision` asociado. Sin certificado, ESign no puede firmar.
- Si tu certificado es de los que registran dispositivos, tu iPhone tiene
  que estar registrado con su **UDID** en ese certificado; si no, la app
  firmada no se instalará o se cerrará al abrir. El UDID se obtiene
  conectando el iPhone al PC (iTunes/Finder o webs de "get UDID").

Pasos generales en ESign:

1. Importa en ESign tu certificado (`.p12`, contraseña y
   `.mobileprovision`) si aún no lo tienes cargado.
2. Importa `Test-Celador-Conductor.ipa`.
3. Selecciona la app → **Firmar** (Sign), elige tu certificado y confirma.
   Deja el identificador como está: `es.cristobal.testceladorconductor`
   (si tu certificado exige otro bundle ID, ESign suele permitir cambiarlo
   al firmar).
4. Cuando acabe, instala la app firmada desde el propio ESign.
5. Si iOS dice "desarrollador no verificado": Ajustes → General →
   VPN y gestión de dispositivos → confía en el certificado.

## Caducidad y avisos honestos

- **La firma caduca según el certificado**, no según la app:
  - Con **Apple ID gratuito** (vía AltStore/Sideloadly, no ESign): **7 días**,
    y hay que volver a firmar. Máximo 3 apps así a la vez.
  - Con certificado de desarrollador de pago (99 $/año): 1 año.
  - Con certificados "enterprise" o de terceros que circulan por ahí: pueden
    ser **revocados por Apple en cualquier momento** y la app deja de abrir
    hasta refirmar con otro. Úsalos bajo tu responsabilidad.
- Al caducar la firma, la app no abre pero **tus datos e historial se
  conservan** si refirmas e instalas encima sin borrar la app.
- El historial del iPhone, el del APK Android y el de la app de Muse son
  independientes: no se sincronizan entre sí.
- Cada vez que quieras actualizar preguntas o funciones: me pides el cambio,
  te paso el proyecto actualizado, lo subes a GitHub, se recompila el IPA y
  lo refirmas. No hay que repetir todo el proceso de la cuenta.
