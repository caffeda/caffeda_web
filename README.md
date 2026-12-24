# Portafolio David Cárdenas (CAFFEDA)

Sitio en HTML, CSS y JavaScript. No necesita instalación ni mensualidades. Se publica en GitHub Pages con el dominio caffedapics.com.

## 1. Publicar

caffedapics.com ya está conectado a tu repositorio, así que solo tienes que reemplazar los archivos.

GitHub recibe máximo 100 archivos por subida. Por eso se hace en dos tandas:

1. Descarga y descomprime el ZIP. Abre la carpeta `david-cardenas-portfolio`.
2. En github.com abre tu repositorio y pulsa **Add file → Upload files**.
3. **Primera tanda:** arrastra solo la carpeta `assets` (72 archivos). Espera a que terminen de cargar y pulsa **Commit changes**, en la rama `main`.
4. **Segunda tanda:** otra vez **Add file → Upload files**. Arrastra todo lo demás: `miniaturas`, `css`, `js` y los archivos sueltos, incluido `CNAME`. Pulsa **Commit changes**.
5. Espera unos minutos y abre https://caffedapics.com con Ctrl + F5.

Sube siempre lo que está DENTRO de la carpeta. `index.html` debe quedar en la raíz del repositorio, no dentro de otra carpeta.

De la versión anterior quedan sin uso `styles.css`, `script.js` y la carpeta `images`. No estorban y puedes borrarlos. No borres `trabajo.html` ni `sobre-mi.html`: ahora llevan a Deportes y a Perfil.

## 2. Conectar el dominio (solo si se desconecta o cambias de repositorio)

**En GitHub:** repositorio → **Settings → Pages**.
- Source: *Deploy from a branch*. Branch: `main`, carpeta `/ (root)`. Save.
- Custom domain: `caffedapics.com`. Save.

**En Porkbun:** Domain Management → caffedapics.com → **DNS**. En *Quick DNS Config* pulsa **Github** y confirma. Deben quedar estos registros:

| Tipo | Host | Valor |
|---|---|---|
| A | (vacío) | 185.199.108.153 |
| A | (vacío) | 185.199.109.153 |
| A | (vacío) | 185.199.110.153 |
| A | (vacío) | 185.199.111.153 |
| CNAME | www | TU-USUARIO.github.io |

Cambia TU-USUARIO por tu usuario de GitHub, sin el nombre del repositorio. Borra los registros A, ALIAS o CNAME que Porkbun trae por defecto para el dominio y para `www`. No toques los de correo (MX, TXT).

**Al final:** vuelve a Settings → Pages y marca **Enforce HTTPS**. Los cambios de DNS y el certificado pueden tardar hasta 24 horas.

## 3. Editar (todo está en `js/config.js`)

En GitHub: abre `js/config.js` → icono del lápiz → cambia el texto entre comillas → **Commit changes**.

- **Frase de portada:** `frase`. Mientras esté vacía aparece "David Cárdenas".
- **Aviso "Disponible para asignaciones":** `disponible`. Cambia `texto`, o pon `mostrar: false` para ocultarlo.
- **Textos de cada sección y línea de la portada:** `textos`.
- **Correo, teléfono, Instagram y logotipo:** `correo`, `telefono`, `instagram`, `logo`.
- **Portada:** `hero`. `segundos` es el tiempo entre fotos, `fotos` las de Deportes, `estudio` permite sumar algunas de Estudio al azar (`cuantas`) y `siempre` las que salen en todas las visitas.
- **Fotos grandes:** `destacadas` (`menuInicio` y `menuContacto` son las del menú). **Proyectos de Deportes:** `proyectos`.
- **Orden de las galerías:** `galerias`. Las fotos de cada galería avanzan de lado en el orden en que están escritas. En celular, dos horizontales seguidas salen una encima de otra. Mueve los nombres o las líneas.
- **Quitar una foto:** borra su nombre de la fila.
- **Títulos del Fotomaratón:** `titulo`, en la lista `fotos` del final.

**Foto nueva:** súbela a su carpeta dentro de `assets/images/` y escribe la ruta en la galería, por ejemplo `"assets/images/sports/motorsport/nueva.jpg"`. Mejor JPG o WebP, 2200 px el lado largo y menos de 800 KB.

Los títulos, las preguntas frecuentes y el texto legal se editan en cada `.html`. Las preguntas frecuentes están en `index.html` y en `contacto.html`: si cambias una, cámbiala en los dos.

**Direcciones:** los enlaces van sin `.html` (`caffedapics.com/contacto`). Los archivos sí conservan la extensión: no los renombres. Por eso los enlaces entre páginas no abren si pruebas la web desde tu computador.

## Movimiento y animaciones

- Al abrir o recargar el inicio sale la intro con el logo. Cualquier toque o giro de la rueda la salta.
- Al bajar, la portada deja de cambiar de foto y aparecen tu nombre y los datos.
- Las galerías se deslizan de lado: con el dedo, con el trackpad, arrastrando con el mouse, con las flechas de la pantalla o las del teclado. El scroll vertical no las mueve: pasa al siguiente proyecto.
- El scroll mueve solo posición y transparencia, que la tarjeta gráfica dibuja sin recalcular la página (Chrome y Edge 115 o más, Safari 26 o más, Firefox 159 o más). Los navegadores anteriores usan un respaldo con el mismo recorrido.
- El brillo de los títulos se ajusta en `css/styles.css`, variable `--brillo` (`--brillo:none` lo quita).
- Si el equipo del visitante tiene las animaciones apagadas, la web usa solo fundidos. En Windows se activan en **Configuración → Accesibilidad → Efectos visuales → Efectos de animación**.
- Para revisar el movimiento en un equipo que lo tenga apagado: `caffedapics.com/?animaciones=si` (vale mientras no cierres la pestaña; `?animaciones=no` lo quita).
- Si cambias archivos de `css` o `js`, el navegador puede tardar unos 10 minutos en mostrarlos. Ctrl + Shift + R lo fuerza.

## 4. Activar el formulario

1. Con el sitio publicado, envía una consulta de prueba desde Contacto.
2. FormSubmit te manda un correo de activación a davidfernandocarden@gmail.com (revisa spam). Confírmalo.
3. Envía otra prueba y comprueba que llega.

No funciona abriendo los archivos desde el computador. Si FormSubmit te da un código alias, puedes ponerlo en `alias`, dentro de `formulario`, para que tu correo no quede en el formulario.

## 5. Pendiente

- Frase de portada.
- Bocetos a lápiz, para ajustar la composición.
- Autorización de imagen de las personas fotografiadas; de sus representantes si son menores.
- Legal: `legal.html` ya está completa. El Decreto 1377 de 2013 (art. 13) pide también una dirección del responsable; hoy solo figuran ciudad, correo y teléfono. Conviene que la revise un abogado: es un texto informativo, no una certificación jurídica.
- Si agregas analítica, publicidad, videos u otro servicio externo, actualiza las secciones 5.16 y 5.18 y la fecha.

## Tipografías

Syne en tu nombre y los títulos; Urbanist SemiBold 600 en los textos, el menú y los botones (500 en los párrafos legales). Son de Google Fonts, licencia SIL OFL, incluidas en `assets/fonts/`. Para poner los títulos en mayúsculas, en `css/styles.css` cambia `--caja:none` por `--caja:uppercase`.
