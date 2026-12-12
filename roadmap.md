# Correcciones solicitadas
- [x] Corregir únicamente los cuatro hallazgos seleccionados: lectura de eventos, recurrencias y cargas en event-images y event-media.
- [x] Ejecutar pruebas de las políticas y verificar que el nuevo análisis no detecta los cuatro hallazgos seleccionados.
- [x] Corregir recepción y manejo de enlaces de recuperación, incluidos enlaces vencidos.
- [x] Cambiar los botones del listado y mapa a «Ver Panorama».
- [x] Verificar los casos de recuperación con pruebas y sesión simulada, sin errores de ejecución.
- [ ] Corregir la dirección de los correos en Supabase: el usuario confirmó que abren localhost:3000. Requiere ajustar Site URL a https://evento-en-vista-app.lovable.app y autorizar https://evento-en-vista-app.lovable.app/reset-password y https://id-preview--049ea681-5f50-4c25-952f-3baef454bf19.lovable.app/reset-password en Redirect URLs. No hay acceso a esta configuración externa desde las herramientas disponibles.
- [x] Centralizar confirmación y recuperación para solicitar siempre la dirección publicada y comprobar las dos direcciones con pruebas.
- [ ] Verificar el cambio real de clave desde un correo nuevo después de actualizar las direcciones: requiere acceso al correo del usuario.