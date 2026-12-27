#!/usr/bin/env bash
# publish-daily-radar.sh — Convierte el Tech Radar diario en post del blog sabatech.dev
# y lo publica.
#
# Comportamiento POR DEFECTO (PUBLISH_MODE=pr): genera y valida el post, crea la
# rama radar/<fecha> en un worktree efímero, la sube y abre un pull request con gh
# (el job automerge-radar del CI la fusiona sola si cumple las condiciones).
# PUBLISH_MODE=direct — comportamiento anterior (commit y push directos a main)
# para quien lo pida expresamente.
#
# Uso: publish-daily-radar.sh [YYYY-MM-DD]
# PUBLISH_REPO_DIR / PUBLISH_RADAR_DIR — sobrescriben los directorios por defecto
#                    (solo para pruebas en seco).
# Exit codes: 0 publicado/ya existía · 1 sin reporte · 2 error de git ·
#             3 post inválido (validación) · 5 rebase en conflicto
set -euo pipefail

PUBLISH_MODE="${PUBLISH_MODE:-pr}"
REPO_DIR="${PUBLISH_REPO_DIR:-/srv/repos/sabatech.dev}"
RADAR_DIR="${PUBLISH_RADAR_DIR:-/home/joker/.openclaw/workspace/reports/cron/tech-radar}"
DATE="${1:-$(date +%F)}"

# Resolver reporte: fecha pedida o la más reciente disponible (hasta 3 días atrás)
SRC=""
for i in 0 1 2; do
  CAND="$(date -d "$DATE - $i day" +%F 2>/dev/null || true)"
  [ -z "$CAND" ] && break
  if [ -f "$RADAR_DIR/$CAND.md" ]; then SRC="$RADAR_DIR/$CAND.md"; DATE="$CAND"; break; fi
done
if [ -z "$SRC" ]; then
  echo "NO_REPORT: sin reporte radar para $DATE ni 2 días anteriores"
  exit 1
fi
echo "SOURCE: $SRC"

SLUG="radar-tecnologico-$DATE"
DEST="$REPO_DIR/src/content/blog/$SLUG.md"
if [ -f "$DEST" ]; then
  echo "SKIP: $DEST ya existe"
  exit 0
fi

# Fecha en español
day=$(echo "$DATE" | cut -d- -f3 | sed 's/^0//')
mon=$(echo "$DATE" | cut -d- -f2)
year=$(echo "$DATE" | cut -d- -f1)
case $mon in
  01) mes="enero" ;;
  02) mes="febrero" ;;
  03) mes="marzo" ;;
  04) mes="abril" ;;
  05) mes="mayo" ;;
  06) mes="junio" ;;
  07) mes="julio" ;;
  08) mes="agosto" ;;
  09) mes="septiembre" ;;
  10) mes="octubre" ;;
  11) mes="noviembre" ;;
  12) mes="diciembre" ;;
  *) mes="$mon" ;;
esac
FECHA_ES="$day de $mes de $year"

# Título: la MISMA regla que el transformador (docs/blog/radar-post-template.md §5):
# "Radar Tecnológico: <titular del día>" (primera entrada del bloque de titulares,
# tope 72) o "Radar Tecnológico — <fecha>" si no hay titular o no cabe.
TITLE="$(node "$REPO_DIR/scripts/blog/transform-archive.mjs" --title --pubdate "$DATE" "$SRC" 2>/dev/null)" || TITLE=""
if [ -z "$TITLE" ]; then
  echo "WARNING: sin titular derivable; título de solo fecha" >&2
  TITLE="Radar Tecnológico — $FECHA_ES"
fi
# Escapar comillas y barras para no romper el escalar YAML del frontmatter (audit L6)
TITLE="${TITLE//\\/\\\\}"
TITLE="${TITLE//\"/\\\"}"

# Cuerpo: quitar H1 original y todo lo que venga del footer interno
BODY="$(awk '
  NR==1 && /^---[ \t]*\r?$/ { en_fm=1; next }
  en_fm { if (/^---[ \t]*\r?$/) en_fm=0; next }
  /^# / && !visto_h1 { visto_h1=1; next }
  /^## cita-check/ { exit }
  /^📄 Reporte completo/ { exit }
  { print }
' "$SRC" | sed '/./,$!d' )"

# El post se genera en un temporal y se valida AHÍ; solo si pasa la validación
# se mueve a su sitio (audit M4: sin post huérfano tras un fallo de validación).
POST_TMP="$(mktemp)"
WT=""
cleanup() {
  rm -f "$POST_TMP"
  if [ -n "$WT" ] && git -C "$REPO_DIR" worktree list 2>/dev/null | grep -q "$WT"; then
    git -C "$REPO_DIR" worktree remove --force "$WT" >/dev/null 2>&1 || true
  fi
}
trap cleanup EXIT

cat > "$POST_TMP" <<HDR
---
title: "$TITLE"
description: "Radar tecnológico diario de SabaTech: los movimientos que importan en lenguajes, IA, seguridad, infraestructura y frameworks, con fuentes verificadas. Edición del $FECHA_ES."
pubDate: "$DATE"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
---
HDR
printf '%s\n' "$BODY" >> "$POST_TMP"

# Validación estricta (docs/blog/radar-post-template.md): si el post no cumple,
# no se escribe nada en el repositorio y se sale con código 3 con los fallos.
VALIDATOR="$REPO_DIR/scripts/blog/validate-post.mjs"
if [ -f "$VALIDATOR" ]; then
  if ! VALIDATION="$(node "$VALIDATOR" --new "$POST_TMP")"; then
    echo "VALIDATION_FAILED: el post no cumple la plantilla (docs/blog/radar-post-template.md):"
    printf '%s\n' "$VALIDATION"
    exit 3
  fi
  echo "$VALIDATION"
else
  echo "WARNING: validador no encontrado en $VALIDATOR (¿aún sin fusionar?); se continúa sin validar"
fi

mv "$POST_TMP" "$DEST"
echo "POST_WRITTEN: $DEST"

cd "$REPO_DIR"

if [ "$PUBLISH_MODE" = "pr" ]; then
  # Modo revisión (audit L8): el post vive en una rama radar/<fecha> creada en un
  # WORKTREE EFÍMERO, sin cambiar la rama del checkout principal.
  BRANCH="radar/$DATE"
  WT="${REPO_DIR}-worktrees/radar-${DATE}"
  if [ -e "$WT" ]; then
    echo "ERROR: el worktree $WT ya existe; elimínalo antes de relanzar"
    exit 2
  fi
  git fetch origin main >>/dev/null 2>&1 || true
  git worktree add "$WT" -b "$BRANCH" origin/main >/dev/null 2>&1 \
    || git worktree add "$WT" "$BRANCH" >/dev/null 2>&1 \
    || { echo "ERROR: no se pudo crear el worktree para $BRANCH"; exit 2; }
  mkdir -p "$WT/src/content/blog"
  mv "$DEST" "$WT/src/content/blog/$SLUG.md"
  git -C "$WT" add "src/content/blog/$SLUG.md"
  if git -C "$WT" diff --cached --quiet; then
    echo "SKIP: sin cambios que commitear"
    git worktree remove "$WT"
    WT=""
    exit 0
  fi
  # A failed commit or push must not die silently: with `set -e` and discarded
  # output the post would vanish with the ephemeral worktree and no diagnosis.
  if ! git -C "$WT" -c user.name="Alfred (SabaTech)" -c user.email="alfred@sabatech.dev" \
      commit -m "blog: radar tecnológico $DATE" >/dev/null; then
    echo "ERROR: no se pudo hacer el commit del post en $BRANCH"; exit 4
  fi
  if ! git -C "$WT" push -u origin "$BRANCH"; then
    echo "ERROR: no se pudo subir la rama $BRANCH"; exit 4
  fi
  # audit L7: comprobar antes si el PR existe; cualquier otro fallo de gh sale no-cero
  if gh pr view "$BRANCH" --json url >/dev/null 2>&1; then
    echo "PR_EXISTS: $(gh pr view "$BRANCH" --json url -q .url)"
  else
    PR_URL="$(gh pr create --base main --head "$BRANCH" \
      --title "blog: radar tecnológico $DATE" \
      --body "Post diario del Radar Tecnológico, validado con \`scripts/blog/validate-post.mjs --new\`. Plantilla: \`docs/blog/radar-post-template.md\`.")"
    echo "PR_CREATED: $PR_URL"
  fi
  # The branch is born from origin/main with a single validated post, so ask for
  # the merge now: GitHub completes it once the required checks on `main` are green.
  if gh pr merge "$BRANCH" --auto --merge >/dev/null 2>&1; then
    echo "AUTOMERGE_ON: el pull request se fusionará cuando el CI esté en verde"
  else
    echo "AVISO: no se pudo activar la fusión automática de $BRANCH (revisa «Allow auto-merge» en el repositorio); hay que fusionarlo a mano"
  fi
  git worktree remove "$WT"
  WT=""
  echo "PR_MODE_DONE: pull request abierto; se publica solo cuando el CI esté en verde"
  exit 0
fi

git pull --rebase origin main >>/dev/null 2>&1 || {
  git rebase --abort 2>/dev/null || true
  echo "ERROR: git pull --rebase origin main falló (¿conflicto?); rebase abortado, resuelve a mano y relanza"
  exit 5
}
git add "src/content/blog/$SLUG.md"
if git diff --cached --quiet; then
  echo "SKIP: sin cambios que commitear"
  exit 0
fi
git -c user.name="Alfred (SabaTech)" -c user.email="alfred@sabatech.dev" \
  commit -m "blog: radar tecnológico $DATE" >>/dev/null
git push origin main
echo "PUBLISHED: $SLUG → origin/main (Cloudflare Pages deployará automáticamente)"
