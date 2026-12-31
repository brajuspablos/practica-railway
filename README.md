# Lista de precios

La página consulta GET /api/productos al abrirse y al pulsar Actualizar. Express lee MySQL y devuelve JSON. El navegador solo recibe los nombres y precios. Usá datos de práctica porque cualquiera con el enlace podrá verlos.

## 1. GitHub

Descomprimí el ZIP. Creá un repositorio vacío en https://github.com/new llamado practica-railway, sin README, licencia ni .gitignore. Abrí Git Bash dentro de la carpeta que contiene package.json y ejecutá estos comandos (ajustá el usuario si corresponde).

    git init -b main
    git add .
    git status
    git commit -m "Primera lista de precios con Express y MySQL"
    git remote add origin https://github.com/brajuspablos/practica-railway.git
    git push -u origin main

## 2. MySQL en Railway

Entrá en https://railway.com con GitHub y creá un proyecto vacío. Agregá MySQL desde New → Database. Esperá a que arranque. En MySQL → Settings → Networking, si todavía no hay acceso público, agregá Public Access (TCP Proxy) para el puerto interno 3306. Si la cuenta tiene restricciones de red, revisá https://railway.com/verify y los límites del plan antes de continuar.

## 3. Desde tu PC

En MySQL → Connect buscá la conexión pública. En PowerShell, reemplazá HOST_PUBLICO y PUERTO_PUBLICO por los valores del proxy y USUARIO y BASE por MYSQLUSER y MYSQLDATABASE. El puerto externo suele ser diferente de 3306. No uses el host privado de Railway desde tu PC.

    mysqlsh --mysql --sql -h HOST_PUBLICO -P PUERTO_PUBLICO -u USUARIO -D BASE --ssl-mode=REQUIRED -p

Ingresá MYSQLPASSWORD cuando la pida. Si PowerShell no reconoce mysqlsh, instalá MySQL Shell desde https://dev.mysql.com/downloads/shell/ y volvé a abrir la terminal.

En MySQL Shell, verificá la base con SELECT DATABASE(); y pegá el contenido de tabla.sql. Después probá lo siguiente.

    INSERT INTO productos (nombre, precio) VALUES ('Yerba', 2500.00);
    SELECT * FROM productos;

## 4. Web en el mismo proyecto

Agregá otro servicio desde New → GitHub Repo y elegí practica-railway. Dejá la raíz del repositorio como directorio de la app. En Variables del servicio web creá MYSQL_URL como referencia a MYSQL_URL del servicio MySQL. Si se llama MySQL, el valor es:

    ${{MySQL.MYSQL_URL}}

Aplicá los cambios y desplegá. Si el primer arranque falló antes de agregar la variable, volvé a desplegar. Railway ejecuta npm start. En Settings → Networking → Generate Domain generá el enlace del servicio web. Abrilo y comprobá que figura Yerba. No abras index.html con doble clic.

## 5. Tu primera modificación

En MySQL Shell ejecutá:

    UPDATE productos SET precio = 2800 WHERE nombre = 'Yerba';

Pulsá Actualizar en la página. Cambiar los datos no requiere otro commit. Para practicar Git, cambiá el título en public/index.html, guardá y ejecutá en Git Bash:

    git add public/index.html
    git commit -m "Cambio el título"
    git push

Con el despliegue automático activo, Railway publicará el cambio. Nunca subas contraseñas ni URLs de conexión al repositorio. Podés desactivar el proxy público de MySQL cuando termines de practicar y volver a habilitarlo cuando necesites entrar desde tu PC. Revisá el nuevo host y puerto si lo recreás.
