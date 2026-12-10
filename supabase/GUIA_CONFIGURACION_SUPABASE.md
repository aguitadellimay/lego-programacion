# Guía de Instalación y Configuración de Supabase — ARENA BITY

Esta guía explica paso a paso cómo preparar el backend multijugador en tiempo real de **ARENA BITY** utilizando **Supabase** (PostgreSQL + RLS + RPCs server-side + Supabase Realtime).

> **Seguridad garantizada:** El frontend **solo utilizará la URL del proyecto y la clave pública (`anon` / `publishable` key)**. Nunca se expondrá ni pedirá la clave privada `service_role`. Toda escritura, validación de algoritmos/respuestas, control docente y cálculo de puntuaciones se ejecuta dentro de PostgreSQL mediante funciones `RPC` seguras y tablas privadas protegidas por **RLS**.

---

## Paso 1: Crear (o abrir) tu proyecto en Supabase

1. Ingresá a [https://supabase.com](https://supabase.com) e iniciá sesión.
2. Si todavía no tenés un proyecto, hacé clic en **New Project**:
   - **Name:** `arena-bity` (o el nombre que prefieras).
   - **Database Password:** elegí una contraseña segura y guardala.
   - **Region:** elegí la más cercana a tu escuela (por ejemplo, *South America (São Paulo)*).
3. Esperá 1–2 minutos hasta que el proyecto figure en estado **Active / Healthy**.

---

## Paso 2: Ejecutar la migración de esquema, RLS, Realtime y RPCs

1. En el menú lateral izquierdo de Supabase, abrí **SQL Editor**.
2. Hacé clic en **New query**.
3. Abrí el archivo local `supabase/01_arena_bity_schema.sql`, copiá **todo** su contenido y pegalo en el editor.
4. Presioná **Run** (o `Ctrl + Enter`).
5. Verificá que termine con el mensaje **Success. No rows returned** (sin errores en rojo).

### ¿Qué crea este archivo?
- **9 tablas organizadas por responsabilidad:**
  - Públicas en tiempo real (solo lectura acotada, **cero escritura directa**): `arena_rooms`, `arena_teams`, `arena_participants`, `arena_room_events`.
  - Privadas en el servidor (**cero lectura y cero escritura directa desde el navegador**): `arena_room_secrets`, `arena_participant_secrets`, `arena_challenges`, `arena_submissions`, `arena_room_results`.
- **Políticas RLS estrictas** en las 9 tablas.
- **Publicación Realtime (`supabase_realtime`)** activada automáticamente para `arena_rooms`, `arena_teams`, `arena_participants` y `arena_room_events` con `REPLICA IDENTITY FULL`.
- **Evaluadores reales en PostgreSQL** para los 3 juegos (*El Robot Perdido*, *El Desafío de las Repeticiones* y *Preguntas Relámpago*), cálculo de puntajes/bonificaciones e insignias educativas.
- **12 funciones RPC seguras** para docentes y estudiantes.

---

## Paso 3: Cargar el banco inicial de 33 desafíos (Nivel Secundario)

1. En **SQL Editor**, abrí una nueva consulta (**New query**).
2. Copiá **todo** el contenido de `supabase/02_arena_bity_challenges_seed.sql` y pegalo en el editor.
3. Presioná **Run**.
4. Confirmá que finaliza con **Success**.

### Desafíos incluidos:
- **El Robot Perdido (`robot_perdido`):** 9 desafíos (3 Inicial, 3 Intermedio, 3 Avanzado con `REPETIR` y `REPETIR` anidado).
- **El Desafío de las Repeticiones (`desafio_repeticiones`):** 9 desafíos cubriendo los 6 formatos pedagógicos (identificación, completar ciclos, predicción, refactorización, construcción en tablero con `AVANZAR`/`SALTAR`/`GIRAR`/`PINTAR`/`ESPERAR` y repeticiones anidadas).
- **Preguntas Relámpago (`preguntas_relampago`):** 15 preguntas (5 Inicial, 5 Intermedio, 5 Avanzado) cubriendo los 5 formatos y 8 ejes temáticos con explicación educativa.

---

## Paso 4: Verificar Realtime en el panel de Supabase

Aunque el script `01_arena_bity_schema.sql` ya registra las tablas en la publicación `supabase_realtime`, podés confirmarlo visualmente:

1. En el menú lateral izquierdo, andá a **Database → Publications** (o **Database → Replication**).
2. Abrí la publicación **`supabase_realtime`**.
3. Verificá que figuren marcadas exactamente estas 4 tablas:
   - `arena_rooms`
   - `arena_teams`
   - `arena_participants`
   - `arena_room_events`
4. Verificá que **NO** estén publicadas las tablas privadas (`arena_room_secrets`, `arena_participant_secrets`, `arena_challenges`, `arena_submissions`, `arena_room_results`).

*(Nota: **Realtime Presence** para detectar usuarios conectados/desconectados funciona sobre canales efímeros por sala `arena:room:<CODIGO>` y viene habilitado automáticamente en Supabase Realtime).*

---

## Paso 5: Ejecutar el script de verificación integral

1. En **SQL Editor**, abrí una nueva consulta (**New query**).
2. Copiá todo el contenido de `supabase/03_arena_bity_verify.sql` y pegalo.
3. Presioná **Run**.
4. Revisá los resultados:
   - **Tabla 1:** Las 9 tablas `arena_*` deben aparecer con `rls_activa = true` y estado `OK`.
   - **Tabla 2:** Las 4 tablas Realtime deben figurar como `OK - Publicada en supabase_realtime`.
   - **Tabla 3:** Deben figurar **33 desafíos** distribuidos así:
     - `robot_perdido`: 3 inicial, 3 intermedio, 3 avanzado
     - `desafio_repeticiones`: 3 inicial, 3 intermedio, 3 avanzado
     - `preguntas_relampago`: 5 inicial, 5 intermedio, 5 avanzado
   - **Tabla 4 (Permisos `anon`):**
     - `anon_insert`, `anon_update`, `anon_delete` deben ser **`false`** en las 9 tablas.
     - `anon_select` debe ser **`false`** en `arena_challenges`, `arena_participant_secrets`, `arena_room_results`, `arena_room_secrets` y `arena_submissions`.
     - `anon_select` debe ser **`true`** únicamente en `arena_rooms`, `arena_teams`, `arena_participants` y `arena_room_events`.
   - **Mensaje final (Messages / Notices):** Debe mostrar:
     `✅ VERIFICACIÓN COMPLETA EXITOSA: Tablas, RLS, Realtime, evaluadores server-side y RPCs de Arena Bity están 100% operativos.`

---

## Paso 6: Obtener los datos públicos para conectar el frontend

1. En el menú lateral izquierdo de Supabase, andá a **Project Settings → API** (o **API Keys**).
2. Copiá únicamente estos **dos valores públicos**:
   - **Project URL** (ejemplo: `https://xxxxxxxxxxxx.supabase.co`)
   - **anon public key** (o *Publishable key*, ejemplo: `eyJhbGciOi...` o `sb_publishable_...`)

> ⚠️ **IMPORTANTE:** **NO** copies ni compartas la clave **`service_role` / `secret`**. Esa clave jamás se usa en el navegador ni se guarda en el repositorio.

---

## Paso 7: Confirmación para avanzar a la ETAPA 3

Una vez ejecutados los pasos 1 a 6, respondé en el chat confirmando que `03_arena_bity_verify.sql` dio **OK** y compartime:
1. `Project URL`
2. `anon public key`

Con esos dos datos continuaremos inmediatamente con la **ETAPA 3 (Sistema de salas multijugador en vivo)**, la **ETAPA 4 (Los 3 juegos interactivos)**, la **ETAPA 5 (Puntuación, equipos, colaborativo e informes)** y la **ETAPA 6 (Pruebas reales multijugador en múltiples navegadores)**.
