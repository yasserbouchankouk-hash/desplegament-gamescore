# desplegament-gamescore

Project for **Desplegament d'aplicacions web (RA1)**: a small API (Node + Express) plus a web page, packaged with Docker and started together with Docker Compose.

## What is each file for

| File | What it is | Who reads it |
|---|---|---|
| `gamescore/gamescore-api/server.js` | The API code: `POST /player`, `POST /score`, `GET /leaderboard` | `node` |
| `gamescore/gamescore-api/package.json` | List of libraries (Express) | `npm install` |
| `gamescore/gamescore-api/Dockerfile` | Recipe to build the API image | `docker build` |
| `gamescore/gamescore-frontend/index.html` | Web page that shows the top 10 | the browser (served by nginx) |
| `gamescore/gamescore-frontend/Dockerfile` | Recipe to build the web page image | `docker build` |
| `gamescore/docker-compose.yml` | Starts API + web page together | `docker compose` |
| `CHEATSHEET.md` | One-page summary of Express, Docker, Apache | you, to study |

## In class (new machine) - 4 steps

```bash
# 1. get the files
git clone https://github.com/yasserbouchankouk-hash/desplegament-gamescore
cd desplegament-gamescore/gamescore

# 2. build and start everything
docker compose up --build -d
```
(If you see `unknown flag: --build`: `sudo apt update && sudo apt install -y docker-compose-v2`.
If docker is missing: `sudo apt install docker.io -y && sudo service docker start`. Add `sudo` before `docker` if you get "permission denied".)

3. Check it runs: `docker compose ps` (two services `Up`).
4. Open in the browser:
   - API: http://localhost:3000/leaderboard (shows `[]` at first)
   - Web page: http://localhost:8080 (if you see an old page, clear the cache)

Add players and points so the page has data:
```bash
curl -X POST http://localhost:3000/player -H "Content-Type: application/json" -d '{"name":"Yasser"}'
curl -X POST http://localhost:3000/score  -H "Content-Type: application/json" -d '{"playerId":1,"points":250}'
```
Reload http://localhost:8080 and you will see the ranking.

Stop everything: `docker compose down`

## Useful commands

```bash
docker compose logs api     # what the API printed
docker ps -a                # all containers
docker images               # all images
```

## Run the API without Docker (to test only)
```bash
cd gamescore/gamescore-api
npm install
node server.js
```

## Notes
- Data is stored in memory (arrays): it is lost when the API restarts. A real database comes later.
- `node_modules` is not uploaded (see `.gitignore`); `npm install` / `docker build` create it.
- Copy to a second GitHub account (e.g. ITB): `git remote add itb <url-of-the-other-repo>` then `git push itb main`.
