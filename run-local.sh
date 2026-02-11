#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

print_step() {
  echo
  echo "===================================================="
  echo "$1"
  echo "===================================================="
}

check_cmd() {
  local cmd="$1"
  local msg="$2"
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "[ERROR] No se encontró '$cmd'."
    echo "$msg"
    exit 1
  fi
}

print_step "1) Verificando herramientas instaladas"
check_cmd node "Instalá Node.js desde https://nodejs.org (recomendado versión 20 LTS)."
check_cmd npm "npm viene junto con Node.js."
check_cmd docker "Instalá Docker Desktop desde https://www.docker.com/products/docker-desktop/."

if ! docker compose version >/dev/null 2>&1; then
  echo "[ERROR] Docker está instalado pero 'docker compose' no responde."
  echo "Abrí Docker Desktop y esperá a que termine de iniciar."
  exit 1
fi

echo "[OK] Herramientas detectadas correctamente."

print_step "2) Instalando dependencias de backend"
cd "$ROOT_DIR/backend"
npm install

echo "[OK] Dependencias backend instaladas."

print_step "3) Instalando dependencias de frontend"
cd "$ROOT_DIR/frontend"
npm install

echo "[OK] Dependencias frontend instaladas."

print_step "4) Levantando PostgreSQL con Docker"
cd "$ROOT_DIR/docker"
docker compose up -d postgres

echo "[OK] Base de datos levantada en puerto 5432."

print_step "5) Iniciando backend en una terminal nueva"
if command -v gnome-terminal >/dev/null 2>&1; then
  gnome-terminal -- bash -lc "cd '$ROOT_DIR/backend' && npm run dev; exec bash"
elif command -v open >/dev/null 2>&1; then
  open -a Terminal "$ROOT_DIR/backend"
  echo "Ejecutá manualmente: npm run dev"
else
  echo "No pude abrir una terminal automáticamente."
  echo "Abrí una terminal y ejecutá: cd '$ROOT_DIR/backend' && npm run dev"
fi

print_step "6) Iniciando frontend en una terminal nueva"
if command -v gnome-terminal >/dev/null 2>&1; then
  gnome-terminal -- bash -lc "cd '$ROOT_DIR/frontend' && npm run dev -- --host 0.0.0.0; exec bash"
elif command -v open >/dev/null 2>&1; then
  open -a Terminal "$ROOT_DIR/frontend"
  echo "Ejecutá manualmente: npm run dev -- --host 0.0.0.0"
else
  echo "No pude abrir una terminal automáticamente."
  echo "Abrí otra terminal y ejecutá: cd '$ROOT_DIR/frontend' && npm run dev -- --host 0.0.0.0"
fi

print_step "7) URLs para usar"
echo "Frontend: http://localhost:5173"
echo "Backend API: http://localhost:4000/api"
echo "Documentación API: http://localhost:4000/api/docs"

echo
echo "Listo. Si algo falla, revisá el texto del error en la terminal correspondiente."
