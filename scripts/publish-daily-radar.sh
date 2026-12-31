#!/usr/bin/env bash
# publish-daily-radar.sh — Convierte el Tech Radar diario en posts ES/EN del blog
# sabatech.dev y los publica.
#
# Comportamiento POR DEFECTO (PUBLISH_MODE=pr): genera y valida los posts, crea la
# rama radar/<fecha> en un worktree efímero, la sube y abre un pull request con gh
# (el job automerge-radar del CI la fusiona sola si cumple las condiciones).
# PUBLISH_MODE=direct — comportamiento anterior (commit y push directos a main)
# para quien lo pida expresamente.
# PUBLISH_DRY_RUN=1 — construye y valida los posts en un directorio temporal sin
# git ni push, imprime sus rutas y termina.
#
# Uso: publish-daily-radar.sh [YYYY-MM-DD]
# PUBLISH_REPO_DIR / PUBLISH_RADAR_DIR — sobrescriben los directorios por defecto
#                    (solo para pruebas en seco).
# Exit codes: 0 publicado/ya existía · 1 sin reporte · 2 error de git/guard ·
#             3 post inválido (validación) · 4 error de push/PR · 5 rebase en conflicto
set -euo pipefail

PUBLISH_MODE="${PUBLISH_MODE:-pr}"
REPO_DIR="${PUBLISH_REPO_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
DEFAULT_RADAR_DIR="/home/joker/.openclaw/workspace/reports/cron/tech-radar"
RADAR_DIR="${PUBLISH_RADAR_DIR:-$DEFAULT_RADAR_DIR}"
DATE="${1:-$(date +%F)}"
DRY_RUN="${PUBLISH_DRY_RUN:-0}"

# Only an OPEN pull request counts as existing: `gh pr view` also matches merged
# or closed PRs and silently blocked publishing when an old fixture PR existed.
resolve_pr() {
  local branch="$1" url
  if ! url="$(gh pr list --head "$branch" --state open --json url -q '.[0].url // empty')"; then
    echo "ERROR: no se pudo consultar los pull requests abiertos para $branch" >&2
    return 4
  fi
  if [ -n "$url" ] && [ "$url" != "null" ]; then
    echo "PR_EXISTS: $url"
    return 0
  fi
  if ! url="$(gh pr create --base main --head "$branch" \
      --title "blog: radar tecnológico $DATE" --body "$PR_BODY")"; then
    echo "ERROR: no se pudo abrir el pull request para $branch" >&2
    return 4
  fi
  echo "PR_CREATED: $url"
}

# Hidden mode for hermetic tests with a fake `gh` on PATH (never touches the real repo).
if [ "${1:-}" = "--check-open-pr" ]; then
  [ -n "${2:-}" ] || { echo "Uso: --check-open-pr <branch>" >&2; exit 2; }
  DATE="${3:-1970-01-01}"
  PR_BODY="PR resolution check"
  resolve_pr "$2"
  exit $?
fi

# Guard (incidente 30-dic-2026): una ejecución de prueba con un informe de fixture llegó
# al paso de PR y publicó una edición falsa. Fuera del modo seco sólo se publica desde el
# directorio real de informes; los tests usan PUBLISH_RADAR_DIR temporal y deben ir en seco.
# realpath -m canonicaliza también rutas inexistentes (la CI no tiene el directorio real).
canon_dir() { realpath -m -- "$1" 2>/dev/null || printf '%s' "$1"; }
if [ "$DRY_RUN" != "1" ] && [ "${PUBLISH_RADAR_DIR:-}" != "" ] && [ "$(canon_dir "$PUBLISH_RADAR_DIR")" != "$(canon_dir "$DEFAULT_RADAR_DIR")" ]; then
  echo "ERROR: se niega a publicar desde un directorio de informes alternativo ($PUBLISH_RADAR_DIR); usa PUBLISH_DRY_RUN=1" >&2
  exit 2
fi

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
DEST_EN="$REPO_DIR/src/content/blog/en/$SLUG.md"
EN_SRC="$RADAR_DIR/$DATE.en.md"
EN_BACKFILL=0

# Descripción: primera frase del párrafo de entrada del informe (≤ 160 caracteres).
# El guard de títulos rechaza la descripción boilerplate, así que cada edición lleva la suya.
derive_description() {
  awk 'NR == 1 && $0 == "---" { fm = 1; next } fm && $0 == "---" { fm = 0; next } !fm && NF && $0 !~ /^#/ && $0 !~ /^[-*>|]/ && $0 !~ /^\*/ { print; exit }' "$1" \
    | sed -E 's/^[[:space:]]+//; s/\*\*//g; s/\[([^]]+)\]\([^)]*\)/\1/g; s/[[:space:]]+$//' \
    | awk '{ if (match($0, /[.!?] /)) print substr($0, 1, RSTART); else print $0 }' \
    | awk '{ if (length($0) > 160) { s = substr($0, 1, 157); sub(/[[:space:]]*[^[:space:]]*$/, "", s); print s "…" } else print $0 }'
}
yaml_escape() { local v="$1"; v="${v//\\/\\\\}"; v="${v//\"/\\\"}"; printf '%s' "$v"; }
if [ -f "$DEST" ]; then
  if [ ! -f "$DEST_EN" ] && [ -f "$EN_SRC" ]; then
    EN_BACKFILL=1
    echo "BACKFILL_EN: $DEST_EN"
  elif [ -f "$DEST_EN" ] || [ ! -f "$EN_SRC" ]; then
    echo "SKIP: $DEST ya existe"
    exit 0
  fi
fi

DAY=$(echo "$DATE" | cut -d- -f3 | sed 's/^0//')
MON=$(echo "$DATE" | cut -d- -f2)
YEAR=$(echo "$DATE" | cut -d- -f1)
case $MON in
  01) MES_ES="enero";       MES_EN="January" ;;
  02) MES_ES="febrero";     MES_EN="February" ;;
  03) MES_ES="marzo";       MES_EN="March" ;;
  04) MES_ES="abril";       MES_EN="April" ;;
  05) MES_ES="mayo";        MES_EN="May" ;;
  06) MES_ES="junio";       MES_EN="June" ;;
  07) MES_ES="julio";       MES_EN="July" ;;
  08) MES_ES="agosto";      MES_EN="August" ;;
  09) MES_ES="septiembre";  MES_EN="September" ;;
  10) MES_ES="octubre";     MES_EN="October" ;;
  11) MES_ES="noviembre";   MES_EN="November" ;;
  12) MES_ES="diciembre";   MES_EN="December" ;;
  *)  MES_ES="$MON";        MES_EN="$MON" ;;
esac
FECHA_ES="$DAY de $MES_ES de $YEAR"
DATE_EN="$MES_EN $DAY, $YEAR"

# Título: la MISMA regla que el transformador (docs/blog/radar-post-template.md §5):
# "Radar Tecnológico: <titular del día>" (primera entrada del bloque de titulares,
# tope 72) o "Radar Tecnológico — <fecha>" si no hay titular o no cabe.
# La edición inglesa aplica esa misma extracción a su informe y la prefija «Tech Radar:».
if [ "$EN_BACKFILL" != "1" ]; then
  TITLE="$(node "$REPO_DIR/scripts/blog/transform-archive.mjs" --title --pubdate "$DATE" "$SRC" 2>/dev/null)" || TITLE=""
  if [ -z "$TITLE" ]; then
    echo "WARNING: sin titular derivable; título de solo fecha" >&2
    TITLE="Radar Tecnológico — $FECHA_ES"
  fi
  # Escapar comillas y barras para no romper el escalar YAML del frontmatter (audit L6)
  TITLE="${TITLE//\\/\\\\}"
  TITLE="${TITLE//\"/\\\"}"
  DESC_ES="$(derive_description "$SRC")"
  [ -z "$DESC_ES" ] && { echo "ERROR: sin párrafo de entrada del que derivar la descripción" >&2; exit 3; }
fi


EN_PENDING=0
if [ -f "$EN_SRC" ]; then
  EN_TITLE_RAW="$(node "$REPO_DIR/scripts/blog/transform-archive.mjs" --title --pubdate "$DATE" "$EN_SRC" 2>/dev/null)" || EN_TITLE_RAW=""
  EN_HEADLINE="${EN_TITLE_RAW#Radar Tecnológico: }"
  if [ "$EN_HEADLINE" = "$EN_TITLE_RAW" ] || [ -z "$EN_HEADLINE" ]; then
    EN_TITLE="Tech Radar — $DATE_EN"
  else
    EN_TITLE="Tech Radar: $EN_HEADLINE"
  fi
  EN_TITLE="${EN_TITLE//\\/\\\\}"
  EN_TITLE="${EN_TITLE//\"/\\\"}"
  DESC_EN="$(derive_description "$EN_SRC")"
  [ -z "$DESC_EN" ] && { echo "ERROR: sin párrafo de entrada del que derivar la descripción inglesa" >&2; exit 3; }
else
  EN_PENDING=1
  echo "ENGLISH_PENDING: English edition pending for $DATE"
fi

# Cuerpo: quitar H1 original y todo lo que venga del footer interno
extract_body() {
  awk '
    NR==1 && /^---[ \t]*\r?$/ { en_fm=1; next }
    en_fm { if (/^---[ \t]*\r?$/) en_fm=0; next }
    /^# / && !visto_h1 { visto_h1=1; next }
    /^## cita-check/ { exit }
    /^📄 Reporte completo/ { exit }
    { print }
  ' "$1" | sed '/./,$!d'
}
BODY="$(extract_body "$SRC")"

VALIDATOR="$REPO_DIR/scripts/blog/validate-post.mjs"
validate_post() {
  local file="$1"
  shift
  if [ -f "$VALIDATOR" ]; then
    if ! VALIDATION="$(node "$VALIDATOR" --new "$@" "$file")"; then
      echo "VALIDATION_FAILED: el post no cumple la plantilla (docs/blog/radar-post-template.md):"
      printf '%s\n' "$VALIDATION"
      exit 3
    fi
    echo "$VALIDATION"
  else
    echo "WARNING: validador no encontrado en $VALIDATOR (¿aún sin fusionar?); se continúa sin validar"
  fi
}

# El post se genera en un temporal y se valida AHÍ; solo si pasa la validación
# se mueve a su sitio (audit M4: sin post huérfano tras un fallo de validación).
WT=""
if [ "$DRY_RUN" = "1" ]; then
  DRY_DIR="$(mktemp -d)"
  mkdir -p "$DRY_DIR/src/content/blog/en"
  POST_TMP="$DRY_DIR/src/content/blog/$SLUG.md"
  POST_EN_TMP="$DRY_DIR/src/content/blog/en/$SLUG.md"
  echo "DRY_RUN: $DRY_DIR"
else
  POST_TMP="$(mktemp)"
  POST_EN_TMP="$(mktemp)"
  cleanup() {
    rm -f "$POST_TMP" "$POST_EN_TMP"
    if [ -n "$WT" ] && grep -q "$WT" < <(git -C "$REPO_DIR" worktree list 2>/dev/null); then
      git -C "$REPO_DIR" worktree remove --force "$WT" >/dev/null 2>&1 || true
    fi
  }
  trap cleanup EXIT
fi

if [ "$EN_BACKFILL" != "1" ]; then
  cat > "$POST_TMP" <<HDR
---
title: "$TITLE"
description: "$(yaml_escape "$DESC_ES")"
pubDate: "$DATE"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
---
HDR
  printf '%s\n' "$BODY" >> "$POST_TMP"
  validate_post "$POST_TMP"
fi

if [ "$EN_PENDING" = "0" ]; then
  EN_BODY="$(extract_body "$EN_SRC")"
  cat > "$POST_EN_TMP" <<HDR
---
title: "$EN_TITLE"
description: "$(yaml_escape "$DESC_EN")"
pubDate: "$DATE"
lang: "en"
author: "Alfred"
tags: ["radar-tecnologico", "news", "ai", "security", "languages", "infrastructure"]
---
HDR
  printf '%s\n' "$EN_BODY" >> "$POST_EN_TMP"
  validate_post "$POST_EN_TMP" --lang en
else
  rm -f "$POST_EN_TMP"
fi

if [ "$DRY_RUN" = "1" ]; then
  if [ "$EN_BACKFILL" != "1" ]; then echo "POST_WRITTEN: $POST_TMP"; fi
  if [ "$EN_PENDING" = "0" ]; then echo "POST_WRITTEN: $POST_EN_TMP"; fi
  exit 0
fi

if [ "$EN_BACKFILL" != "1" ]; then
  mv "$POST_TMP" "$DEST"
  echo "POST_WRITTEN: $DEST"
fi
if [ "$EN_PENDING" = "0" ]; then
  mkdir -p "$(dirname "$DEST_EN")"
  mv "$POST_EN_TMP" "$DEST_EN"
  echo "POST_WRITTEN: $DEST_EN"
fi
POST_EN_TMP=""

PR_BODY="Post diario del Radar Tecnológico, validado con \`scripts/blog/validate-post.mjs --new\`. Plantilla: \`docs/blog/radar-post-template.md\`."
if [ "$EN_PENDING" = "1" ]; then
  PR_BODY="$PR_BODY"$'\n\n'"English edition pending."
fi

cd "$REPO_DIR"

if [ "$PUBLISH_MODE" = "pr" ]; then
  # Modo revisión (audit L8): los posts viven en una rama radar/<fecha> creada en un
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
  mkdir -p "$WT/src/content/blog/en"
  if [ "$EN_BACKFILL" != "1" ]; then
    mv "$DEST" "$WT/src/content/blog/$SLUG.md"
    git -C "$WT" add "src/content/blog/$SLUG.md"
  fi
  if [ "$EN_PENDING" = "0" ]; then
    mv "$DEST_EN" "$WT/src/content/blog/en/$SLUG.md"
    git -C "$WT" add "src/content/blog/en/$SLUG.md"
  fi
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
  if ! PUSH_OUT="$(git -C "$WT" push -u origin "$BRANCH" 2>&1)"; then
    printf '%s\n' "$PUSH_OUT"
    echo "ERROR: no se pudo subir la rama $BRANCH" >&2
    if grep -Eiq 'rejected|non-fast-forward|fetch first' <<<"$PUSH_OUT"; then
      echo "ERROR: la rama remota $BRANCH existe con otra historia; bórrala (git push origin --delete $BRANCH) y relanza; no se hace force-push" >&2
    fi
    exit 4
  fi
  # audit L7: comprobar antes si hay un PR ABIERTO; cualquier otro fallo de gh sale no-cero
  resolve_pr "$BRANCH" || exit $?
  # The branch is born from origin/main with validated posts, so ask for the
  # merge now: GitHub completes it once the required checks on `main` are green.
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
if [ "$EN_BACKFILL" != "1" ]; then git add "src/content/blog/$SLUG.md"; fi
if [ "$EN_PENDING" = "0" ]; then git add "src/content/blog/en/$SLUG.md"; fi
if git diff --cached --quiet; then
  echo "SKIP: sin cambios que commitear"
  exit 0
fi
git -c user.name="Alfred (SabaTech)" -c user.email="alfred@sabatech.dev" \
  commit -m "blog: radar tecnológico $DATE" >>/dev/null
git push origin main
echo "PUBLISHED: $SLUG → origin/main (Cloudflare Pages deployará automáticamente)"
