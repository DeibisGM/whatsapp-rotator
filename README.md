# whatsapp-rotator

Cada visita a la URL redirige a uno de varios números de WhatsApp (aleatorio). Sin interfaz, sin preguntas.

## Configurar
En Vercel → Settings → Environment Variables:

`WHATSAPP_NUMBERS` = `51999111222,51999333444,51999555666` (código de país + número, sin `+`)

Opcional: `/?text=Hola` precarga el mensaje.
