Importante:

La carpeta node modules se crea corriendo en el terminal `npm install`.

Cuando copies el archivo o lo subas a github, la carpeta node_modules nunca se sube ni se transfiere.

Se recrea usando el commando.

Por que? Porque la carpeta tiende a pesar bastante y tiende a dar errores si se copia.

Asi que siempre verifica antes de iniciar, si tienes la carpeta.

Si la tienes no es necesario correr el comando.
Si no la tienes, corre `npm install` en el terminal.

Para github ya el projecto tiene un archivo `.gitignore` que ignora la carpeta node_modules al momento de subirla.
