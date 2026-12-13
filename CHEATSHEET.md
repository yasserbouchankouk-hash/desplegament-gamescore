# Xuleta · Express + Docker + Apache (1 pàgina)

## Express
- `app.use(express.json())` -> converteix el body JSON en `req.body`. Va ABANS de les rutes (Express executa de dalt a baix).
- Middleware = funció `(req,res,next)`; `next()` passa al següent, sense ell la petició es queda penjada.
- Ruta = mètode + camí: `app.post('/player', (req,res)=>{...})`.
- `req` = el que envia el client; `res` = la resposta.
- Codis: 200 OK (lectura), 201 creat, 400 error del client (dades dolentes).
- CORS: el navegador bloqueja crides entre orígens diferents; es permet amb la capçalera `Access-Control-Allow-Origin`.
- Dades en arrays = memòria volàtil: es perden al reiniciar (-> persistència = base de dades).
- npm: `npm init -y` (package.json = carnet d'identitat), `npm install express` (node_modules, no es puja a git -> .gitignore).
- Mètodes: GET llegir · POST crear · PUT substituir · PATCH modificar parcial · DELETE esborrar.

## Docker
- Imatge = plantilla de només lectura (el plat congelat). Contenidor = imatge en marxa (la ració). Dockerfile = la recepta.
- Contenidor != VM: comparteix el kernel de l'amfitrió, no arrenca cap SO; lleuger. Efímer: si l'esborres, es perden les dades de dins.
- Dockerfile: `FROM` base · `WORKDIR` carpeta de treball · `COPY` copia fitxers · `RUN` s'executa en construir · `EXPOSE` documenta el port · `CMD` què corre en arrencar.
- Capes + cau: copiar `package*.json` i fer `npm install` ABANS de copiar el codi evita reinstal·lar dependències a cada canvi.
- Comandes: `docker build -t nom .` · `docker run -d -p 3000:3000 --name nom imatge` (host:contenidor) · `docker ps` (`-a` tots) · `docker logs nom` · `docker stop nom` · `docker rm nom` · `docker images`.
- Docker Hub = registre d'imatges. Nom: `[registre/]usuari/imatge:tag`.
- Error típic: nom o port ja ocupat -> `docker ps -a`, `docker stop`, `docker rm`.

## Apache / LAMP
- Servidor web = programa que escolta un port i retorna el que hi ha en una carpeta.
- LAMP = Linux + Apache + MySQL + PHP. DocumentRoot: `/var/www/html`.
- Estàtic: fitxer ja escrit (index.html). Dinàmic: PHP genera l'HTML en cada petició, llegint de MySQL.
- `systemctl start|stop|status|enable apache2` (enable = arrenca sol amb el sistema).
- Comprovar: `ss -tlnp | grep apache2` (port) · `ps aux | grep apache2` (usuari) · `curl localhost`.
- Usuari `www-data`: mínim privilegi, no root.
- Logs: `/var/log/apache2/error.log` i `access.log` (`tail -f`).

## Virtualització
- Host = SO de la màquina; guest = SO dins la VM. Hipervisor tipus 1 sobre el hardware (ex. ESXi); tipus 2 sobre un SO (VirtualBox).
- VDI dinàmic creix a mesura que s'usa; fix reserva tot l'espai.
- NAT: la VM surt a internet a través de l'amfitrió. Guest Additions: resolució, portapapers, carpetes compartides. Snapshot: punt de restauració.
