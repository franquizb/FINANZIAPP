# Ejecuta un script con la credencial de Google (secreto del entorno GOOGLE_APPLICATION_CREDENTIALS_JSON).
# La credencial se escribe en un archivo temporal (0600) y se borra al terminar.
# Uso: bash drive.sh <script.cjs|.js> [args...]  → node <script> $FBT $SA [args...]
#      bash drive.sh <script.sh>                  → bash <script.sh> con FBT y SA en el entorno
SP=/tmp/claude-0/s/026694574786/scratchpad
FBT=$SP/fbt
SA=$(mktemp "$SP/.sa-XXXXXX.json"); chmod 600 "$SA"
trap 'rm -f "$SA"' EXIT
printf '%s' "$GOOGLE_APPLICATION_CREDENTIALS_JSON" > "$SA"
S=$1; shift
case "$S" in
  *.sh) FBT=$FBT SA=$SA bash "$S" "$@";;
  *) node "$S" "$FBT" "$SA" "$@";;
esac
