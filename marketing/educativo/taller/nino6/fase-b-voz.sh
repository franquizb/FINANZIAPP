cd /home/user/finanziapp/marketing/educativo; unset SORTEO_PRUEBA
node "$(dirname "$0")/voz-fase.cjs" "$FBT" "$SA" es-no-tires-nino "$(node -p "require('./reels-voz/extenso-nino-tirar-es.js').DEPENDEN.join()" | tail -1)" 2
