/**
 * platformerQuestions.js - Banco de preguntas pedagógicas y motor de aleatoriedad
 * Desafío final: Instrucciones - Lego Familiar
 *
 * Contenidos estrictamente adaptados a Educación Primaria (1.º a 5.º grado):
 * 1. Qué es una instrucción (orden clara que indica qué hacer).
 * 2. Qué es un algoritmo (conjunto de pasos ordenados para resolver una tarea).
 * 3. Qué significa programar (darle instrucciones a una computadora o robot).
 *
 * Operaciones matemáticas simples adaptadas por grado:
 * - 1.°: Sumas sencillas con números pequeños
 * - 2.°: Restas sencillas y sumas fáciles con números pequeños (resultado positivo)
 * - 3.°: Sumas y restas simples con números de hasta dos cifras
 * - 4.°: Operaciones combinadas sencillas de 2 pasos (solo sumas y restas)
 * - 5.°: Operaciones combinadas sencillas con números de 2 cifras (solo sumas y restas)
 *
 * Banco de 240 preguntas distribuidas equitativamente:
 * - 5 grados (1.º a 5.º grado)
 * - 4 categorías (instrucciones, programacion, algoritmos, matematica)
 * - Exactamente 12 preguntas por combinación.
 */

const BITY_QUESTION_BANK = [
  {
    "id": "g1_instrucciones_1",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "¿Qué es una instrucción?",
    "options": [
      {
        "text": "Una orden que indica qué acción debe hacer Bity o una computadora.",
        "isCorrect": true
      },
      {
        "text": "Un dibujo de muchos colores.",
        "isCorrect": false
      },
      {
        "text": "Una canción para bailar.",
        "isCorrect": false
      }
    ],
    "explanation": "Una instrucción es una indicación u orden clara que dice qué acción realizar."
  },
  {
    "id": "g1_instrucciones_2",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si queremos que Bity camine hacia adelante, ¿cuál es la instrucción correcta?",
    "options": [
      {
        "text": "Avanzar 1 paso",
        "isCorrect": true
      },
      {
        "text": "Dormir una siesta",
        "isCorrect": false
      },
      {
        "text": "Quedarse quieto",
        "isCorrect": false
      }
    ],
    "explanation": "«Avanzar 1 paso» le indica a Bity que se desplace hacia el frente."
  },
  {
    "id": "g1_instrucciones_3",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si le damos a Bity la orden «Saltar», ¿qué acción realiza?",
    "options": [
      {
        "text": "Da un salto hacia arriba.",
        "isCorrect": true
      },
      {
        "text": "Se apaga por completo.",
        "isCorrect": false
      },
      {
        "text": "Camina hacia atrás.",
        "isCorrect": false
      }
    ],
    "explanation": "La orden «Saltar» hace que Bity se impulse hacia arriba."
  },
  {
    "id": "g1_instrucciones_4",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "¿Para qué necesita instrucciones un robot como Bity?",
    "options": [
      {
        "text": "Para saber qué camino seguir y cumplir su misión.",
        "isCorrect": true
      },
      {
        "text": "Para funcionar sin encenderse.",
        "isCorrect": false
      },
      {
        "text": "Para moverse sin que nadie le diga nada.",
        "isCorrect": false
      }
    ],
    "explanation": "Los robots necesitan instrucciones para saber con exactitud qué hacer."
  },
  {
    "id": "g1_instrucciones_5",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si un semáforo peatonal se pone en verde, ¿qué instrucción nos indica?",
    "options": [
      {
        "text": "Cruzar la calle con cuidado.",
        "isCorrect": true
      },
      {
        "text": "Esperar en la vereda sin moverse.",
        "isCorrect": false
      },
      {
        "text": "Retroceder a casa.",
        "isCorrect": false
      }
    ],
    "explanation": "La luz verde peatonal es una señal que indica la orden de cruzar."
  },
  {
    "id": "g1_instrucciones_6",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "¿Cuál de estas es una instrucción clara para Bity?",
    "options": [
      {
        "text": "Girar a la derecha",
        "isCorrect": true
      },
      {
        "text": "Hacer algo divertido",
        "isCorrect": false
      },
      {
        "text": "Mañana tal vez",
        "isCorrect": false
      }
    ],
    "explanation": "«Girar a la derecha» es una orden directa y comprensible."
  },
  {
    "id": "g1_instrucciones_7",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si la orden dice «Retroceder 1 paso», ¿hacia dónde se mueve Bity?",
    "options": [
      {
        "text": "Hacia atrás.",
        "isCorrect": true
      },
      {
        "text": "Hacia adelante.",
        "isCorrect": false
      },
      {
        "text": "Hacia arriba.",
        "isCorrect": false
      }
    ],
    "explanation": "Retroceder significa moverse hacia atrás."
  },
  {
    "id": "g1_instrucciones_8",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "En la escuela, ¿cuál es una instrucción clara de la maestra?",
    "options": [
      {
        "text": "Abrir el cuaderno en la página 5.",
        "isCorrect": true
      },
      {
        "text": "El sol es de color amarillo.",
        "isCorrect": false
      },
      {
        "text": "Hoy es un día soleado.",
        "isCorrect": false
      }
    ],
    "explanation": "«Abrir el cuaderno en la página 5» es una orden concreta que indica una acción a realizar."
  },
  {
    "id": "g1_instrucciones_9",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si Bity está frente a un charco pequeño, ¿qué orden le ayuda a superarlo sin mojarse?",
    "options": [
      {
        "text": "Saltar el charco",
        "isCorrect": true
      },
      {
        "text": "Sentarse en el agua",
        "isCorrect": false
      },
      {
        "text": "Caminar hacia abajo",
        "isCorrect": false
      }
    ],
    "explanation": "Saltar permite elevarse y pasar por encima del charco sin tocar el agua."
  },
  {
    "id": "g1_instrucciones_10",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si le damos a Bity una orden incompleta como «Avanzar» sin decirle cuánto, ¿qué sucede?",
    "options": [
      {
        "text": "Bity no sabe cuántos pasos debe dar.",
        "isCorrect": true
      },
      {
        "text": "Bity camina exactamente 100 pasos.",
        "isCorrect": false
      },
      {
        "text": "Bity adivina nuestro pensamiento.",
        "isCorrect": false
      }
    ],
    "explanation": "Una instrucción incompleta deja dudas y la máquina no sabe cómo actuar."
  },
  {
    "id": "g1_instrucciones_11",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si queremos que Bity recoja una batería del suelo, ¿qué instrucción le damos al estar sobre ella?",
    "options": [
      {
        "text": "Agarrar la batería",
        "isCorrect": true
      },
      {
        "text": "Mirar hacia el cielo",
        "isCorrect": false
      },
      {
        "text": "Dar tres vueltas",
        "isCorrect": false
      }
    ],
    "explanation": "La instrucción «Agarrar la batería» realiza la recolección del objeto."
  },
  {
    "id": "g1_instrucciones_12",
    "grade": 1,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si le decimos a Bity «Detenerse», ¿qué hace el robot?",
    "options": [
      {
        "text": "Se queda quieto en su lugar.",
        "isCorrect": true
      },
      {
        "text": "Corre hacia adelante.",
        "isCorrect": false
      },
      {
        "text": "Salta sin parar.",
        "isCorrect": false
      }
    ],
    "explanation": "«Detenerse» le ordena finalizar el movimiento y permanecer en su sitio."
  },
  {
    "id": "g1_programacion_1",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Qué significa programar?",
    "options": [
      {
        "text": "Darle instrucciones a una computadora o a un robot para que haga una tarea.",
        "isCorrect": true
      },
      {
        "text": "Comprar una computadora en una tienda.",
        "isCorrect": false
      },
      {
        "text": "Limpiar la pantalla de la computadora.",
        "isCorrect": false
      }
    ],
    "explanation": "Programar consiste en indicar mediante órdenes qué debe hacer una máquina."
  },
  {
    "id": "g1_programacion_2",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Quién le dice a Bity qué tiene que hacer en cada momento?",
    "options": [
      {
        "text": "La persona que lo programa con instrucciones.",
        "isCorrect": true
      },
      {
        "text": "La computadora sola sin ayuda.",
        "isCorrect": false
      },
      {
        "text": "Nadie, el robot adivina todo.",
        "isCorrect": false
      }
    ],
    "explanation": "Bity cumple únicamente las instrucciones que una persona le programó."
  },
  {
    "id": "g1_programacion_3",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Las computadoras pueden pensar solas como las personas?",
    "options": [
      {
        "text": "No, solo siguen las instrucciones que les programamos.",
        "isCorrect": true
      },
      {
        "text": "Sí, piensan y deciden por su cuenta.",
        "isCorrect": false
      },
      {
        "text": "Sí, saben todo sin instrucciones.",
        "isCorrect": false
      }
    ],
    "explanation": "Las computadoras no piensan; ejecutan estrictamente las órdenes que reciben."
  },
  {
    "id": "g1_programacion_4",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Cuando programamos a Bity, ¿en qué orden realiza las acciones?",
    "options": [
      {
        "text": "En el orden en que colocamos las instrucciones.",
        "isCorrect": true
      },
      {
        "text": "En cualquier orden al azar.",
        "isCorrect": false
      },
      {
        "text": "Al revés de lo que escribimos.",
        "isCorrect": false
      }
    ],
    "explanation": "Bity sigue la lista de instrucciones paso a paso, una tras otra."
  },
  {
    "id": "g1_programacion_5",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Qué hace el botón verde «Play» o «Iniciar» en el juego?",
    "options": [
      {
        "text": "Comienza a ejecutar las instrucciones programadas.",
        "isCorrect": true
      },
      {
        "text": "Borra todas las instrucciones.",
        "isCorrect": false
      },
      {
        "text": "Apaga la computadora.",
        "isCorrect": false
      }
    ],
    "explanation": "El botón Iniciar activa la ejecución de las órdenes preparadas."
  },
  {
    "id": "g1_programacion_6",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Si programamos a Bity para llegar al cohete, ¿qué debemos darle?",
    "options": [
      {
        "text": "Una lista de instrucciones paso a paso hasta el cohete.",
        "isCorrect": true
      },
      {
        "text": "Un dibujo de un cohete.",
        "isCorrect": false
      },
      {
        "text": "Ninguna orden, solo mirar la pantalla.",
        "isCorrect": false
      }
    ],
    "explanation": "Para alcanzar la meta se requiere una secuencia ordenada de pasos."
  },
  {
    "id": "g1_programacion_7",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Quién es un programador o programadora?",
    "options": [
      {
        "text": "Una persona que crea instrucciones para computadoras o robots.",
        "isCorrect": true
      },
      {
        "text": "Una persona que solo mira dibujos animados.",
        "isCorrect": false
      },
      {
        "text": "Un robot que fabrica tornillos.",
        "isCorrect": false
      }
    ],
    "explanation": "Un programador o programadora diseña las órdenes que guían a las máquinas."
  },
  {
    "id": "g1_programacion_8",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Si queremos que Bity salude con la mano, ¿qué tenemos que hacer?",
    "options": [
      {
        "text": "Programar la instrucción de levantar y mover la mano.",
        "isCorrect": true
      },
      {
        "text": "Esperar a que Bity lo adivine solo.",
        "isCorrect": false
      },
      {
        "text": "Apretar cualquier botón sin mirar.",
        "isCorrect": false
      }
    ],
    "explanation": "Para que un personaje realice una acción específica, debemos programar su instrucción."
  },
  {
    "id": "g1_programacion_9",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Qué podemos crear cuando aprendemos a programar?",
    "options": [
      {
        "text": "Juegos divertidos, historias y robots que nos ayudan.",
        "isCorrect": true
      },
      {
        "text": "Solamente cuentas difíciles.",
        "isCorrect": false
      },
      {
        "text": "Nada, la programación no crea nada.",
        "isCorrect": false
      }
    ],
    "explanation": "Programar nos permite crear videojuegos, animaciones y soluciones útiles."
  },
  {
    "id": "g1_programacion_10",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Si cambiamos de lugar dos instrucciones en nuestro programa, ¿qué sucede?",
    "options": [
      {
        "text": "Bity hará las acciones en un orden diferente.",
        "isCorrect": true
      },
      {
        "text": "Bity siempre hace lo mismo sin importar el orden.",
        "isCorrect": false
      },
      {
        "text": "La computadora se apaga de inmediato.",
        "isCorrect": false
      }
    ],
    "explanation": "Al cambiar el orden de las instrucciones, cambia la secuencia en que actúa el robot."
  },
  {
    "id": "g1_programacion_11",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Un robot como Bity puede funcionar sin un programa de instrucciones?",
    "options": [
      {
        "text": "No, sin instrucciones se queda quieto sin saber qué hacer.",
        "isCorrect": true
      },
      {
        "text": "Sí, camina solo a donde él quiera.",
        "isCorrect": false
      },
      {
        "text": "Sí, adivina el camino sin ayuda.",
        "isCorrect": false
      }
    ],
    "explanation": "Los robots dependen por completo de las instrucciones programadas para actuar."
  },
  {
    "id": "g1_programacion_12",
    "grade": 1,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Después de armar un programa para Bity, ¿qué hacemos para ver si funciona?",
    "options": [
      {
        "text": "Probarlo y observar si Bity cumple la tarea.",
        "isCorrect": true
      },
      {
        "text": "Cerrar los ojos y no mirar.",
        "isCorrect": false
      },
      {
        "text": "Borrarlo enseguida sin probar nada.",
        "isCorrect": false
      }
    ],
    "explanation": "Probar el programa permite verificar que las instrucciones logren la meta esperada."
  },
  {
    "id": "g1_algoritmos_1",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "¿Qué es un algoritmo?",
    "options": [
      {
        "text": "Un conjunto de pasos ordenados para realizar una tarea o resolver un problema.",
        "isCorrect": true
      },
      {
        "text": "Una máquina para cortar papel.",
        "isCorrect": false
      },
      {
        "text": "Un dibujo en el pizarrón.",
        "isCorrect": false
      }
    ],
    "explanation": "Un algoritmo es una serie de pasos ordenados para alcanzar un objetivo."
  },
  {
    "id": "g1_algoritmos_2",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para lavarse las manos: ¿cuál es el primer paso?",
    "options": [
      {
        "text": "Abrir la canilla y mojarse las manos.",
        "isCorrect": true
      },
      {
        "text": "Secarse con la toalla limpia.",
        "isCorrect": false
      },
      {
        "text": "Guardar el jabón sin abrir el agua.",
        "isCorrect": false
      }
    ],
    "explanation": "El primer paso para lavarse las manos es mojárselas con agua de la canilla."
  },
  {
    "id": "g1_algoritmos_3",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para ponerse las zapatillas: ¿qué paso va antes?",
    "options": [
      {
        "text": "Ponerse las medias.",
        "isCorrect": true
      },
      {
        "text": "Atarse los cordones de la zapatilla.",
        "isCorrect": false
      },
      {
        "text": "Salir corriendo a jugar.",
        "isCorrect": false
      }
    ],
    "explanation": "Antes de calzarse las zapatillas, es necesario ponerse las medias."
  },
  {
    "id": "g1_algoritmos_4",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para armar una torre de 2 bloques Lego: ¿cuál es el primer paso?",
    "options": [
      {
        "text": "Apoyar el primer bloque sobre la mesa.",
        "isCorrect": true
      },
      {
        "text": "Poner el segundo bloque en el aire.",
        "isCorrect": false
      },
      {
        "text": "Desarmar la torre completa.",
        "isCorrect": false
      }
    ],
    "explanation": "Toda construcción comienza apoyando la pieza base sobre una superficie."
  },
  {
    "id": "g1_algoritmos_5",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para comer una banana: ¿cuál es el primer paso de este algoritmo?",
    "options": [
      {
        "text": "Pelar la cáscara de la banana.",
        "isCorrect": true
      },
      {
        "text": "Tirar la banana entera a la basura.",
        "isCorrect": false
      },
      {
        "text": "Morder la cáscara sin abrirla.",
        "isCorrect": false
      }
    ],
    "explanation": "Para comer una banana, primero hay que pelarla."
  },
  {
    "id": "g1_algoritmos_6",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para dibujar una carita feliz en un papel: ¿qué paso va primero?",
    "options": [
      {
        "text": "Dibujar el círculo de la cara.",
        "isCorrect": true
      },
      {
        "text": "Pintar los ojos en el aire.",
        "isCorrect": false
      },
      {
        "text": "Guardar los lápices en la mochila.",
        "isCorrect": false
      }
    ],
    "explanation": "Primero se traza el contorno de la cara y luego se dibujan los rasgos adentro."
  },
  {
    "id": "g1_algoritmos_7",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Si Bity tiene que avanzar 2 pasos hasta la bandera: ¿cómo es el algoritmo?",
    "options": [
      {
        "text": "Paso 1: Avanzar 1 paso. Paso 2: Avanzar 1 paso.",
        "isCorrect": true
      },
      {
        "text": "Paso 1: Retroceder. Paso 2: Quedarse quieto.",
        "isCorrect": false
      },
      {
        "text": "Paso 1: Girar sin parar.",
        "isCorrect": false
      }
    ],
    "explanation": "Avanzar dos pasos sucesivos permite alcanzar la bandera al frente."
  },
  {
    "id": "g1_algoritmos_8",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para regar una planta: 1. Poner agua en la regadera, 2. Echar agua a la tierra... ¿cuál es el primer paso?",
    "options": [
      {
        "text": "Poner agua en la regadera.",
        "isCorrect": true
      },
      {
        "text": "Guardar la regadera vacía.",
        "isCorrect": false
      },
      {
        "text": "Cortar las hojas de la planta.",
        "isCorrect": false
      }
    ],
    "explanation": "Para poder regar, el paso inicial indispensable es cargar la regadera con agua."
  },
  {
    "id": "g1_algoritmos_9",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "¿Por qué los pasos de un algoritmo deben estar ordenados?",
    "options": [
      {
        "text": "Para que la tarea salga bien y logremos lo que queremos.",
        "isCorrect": true
      },
      {
        "text": "Para que sea muy difícil de entender.",
        "isCorrect": false
      },
      {
        "text": "Porque el orden no tiene ninguna importancia.",
        "isCorrect": false
      }
    ],
    "explanation": "Seguir los pasos en su orden correcto asegura completar la tarea sin errores."
  },
  {
    "id": "g1_algoritmos_10",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Si en un algoritmo de 3 pasos falta el paso del medio, ¿qué sucede?",
    "options": [
      {
        "text": "La tarea queda incompleta y puede salir mal.",
        "isCorrect": true
      },
      {
        "text": "La tarea se completa mucho más rápido.",
        "isCorrect": false
      },
      {
        "text": "No pasa nada, sale perfecto igual.",
        "isCorrect": false
      }
    ],
    "explanation": "Omitir un paso intermedio interrumpe la secuencia y perjudica el resultado."
  },
  {
    "id": "g1_algoritmos_11",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para cepillarte los dientes, ¿qué hacés primero?",
    "options": [
      {
        "text": "Poner pasta dental en el cepillo.",
        "isCorrect": true
      },
      {
        "text": "Enjuagarte la boca al terminar.",
        "isCorrect": false
      },
      {
        "text": "Guardar el cepillo en el vaso.",
        "isCorrect": false
      }
    ],
    "explanation": "El paso inicial para el cepillado es colocar pasta dental en el cepillo."
  },
  {
    "id": "g1_algoritmos_12",
    "grade": 1,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Si seguimos los pasos de un algoritmo con atención, ¿qué logramos?",
    "options": [
      {
        "text": "Completar la tarea con éxito.",
        "isCorrect": true
      },
      {
        "text": "Equivocarnos siempre en el camino.",
        "isCorrect": false
      },
      {
        "text": "Que el robot no se mueva nunca.",
        "isCorrect": false
      }
    ],
    "explanation": "Seguir los pasos ordenadamente permite alcanzar el resultado esperado."
  },
  {
    "id": "g1_matematica_1",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity necesita energía! ¿Cuánto es 5 + 4?",
    "options": [
      {
        "text": "9",
        "isCorrect": true
      },
      {
        "text": "8",
        "isCorrect": false
      },
      {
        "text": "10",
        "isCorrect": false
      }
    ],
    "explanation": "5 más 4 es igual a 9."
  },
  {
    "id": "g1_matematica_2",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity calcula su salto! ¿Cuánto es 9 + 3?",
    "options": [
      {
        "text": "12",
        "isCorrect": true
      },
      {
        "text": "11",
        "isCorrect": false
      },
      {
        "text": "13",
        "isCorrect": false
      }
    ],
    "explanation": "9 más 3 es igual a 12."
  },
  {
    "id": "g1_matematica_3",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity recarga su batería! ¿Cuánto es 6 + 2?",
    "options": [
      {
        "text": "8",
        "isCorrect": true
      },
      {
        "text": "7",
        "isCorrect": false
      },
      {
        "text": "9",
        "isCorrect": false
      }
    ],
    "explanation": "6 más 2 es igual a 8."
  },
  {
    "id": "g1_matematica_4",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity mide la distancia a la meta! ¿Cuánto es 7 + 5?",
    "options": [
      {
        "text": "12",
        "isCorrect": true
      },
      {
        "text": "10",
        "isCorrect": false
      },
      {
        "text": "13",
        "isCorrect": false
      }
    ],
    "explanation": "7 más 5 es igual a 12."
  },
  {
    "id": "g1_matematica_5",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity esquiva un obstáculo! ¿Cuánto es 4 + 3?",
    "options": [
      {
        "text": "7",
        "isCorrect": true
      },
      {
        "text": "6",
        "isCorrect": false
      },
      {
        "text": "8",
        "isCorrect": false
      }
    ],
    "explanation": "4 más 3 es igual a 7."
  },
  {
    "id": "g1_matematica_6",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity cuenta sus pasos! ¿Cuánto es 8 + 4?",
    "options": [
      {
        "text": "12",
        "isCorrect": true
      },
      {
        "text": "11",
        "isCorrect": false
      },
      {
        "text": "14",
        "isCorrect": false
      }
    ],
    "explanation": "8 más 4 es igual a 12."
  },
  {
    "id": "g1_matematica_7",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity analiza el camino! ¿Cuánto es 6 + 5?",
    "options": [
      {
        "text": "11",
        "isCorrect": true
      },
      {
        "text": "10",
        "isCorrect": false
      },
      {
        "text": "12",
        "isCorrect": false
      }
    ],
    "explanation": "6 más 5 es igual a 11."
  },
  {
    "id": "g1_matematica_8",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity repara su motor! ¿Cuánto es 3 + 6?",
    "options": [
      {
        "text": "9",
        "isCorrect": true
      },
      {
        "text": "8",
        "isCorrect": false
      },
      {
        "text": "10",
        "isCorrect": false
      }
    ],
    "explanation": "3 más 6 es igual a 9."
  },
  {
    "id": "g1_matematica_9",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity conecta un cable! ¿Cuánto es 7 + 4?",
    "options": [
      {
        "text": "11",
        "isCorrect": true
      },
      {
        "text": "12",
        "isCorrect": false
      },
      {
        "text": "9",
        "isCorrect": false
      }
    ],
    "explanation": "7 más 4 es igual a 11."
  },
  {
    "id": "g1_matematica_10",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity enciende sus luces! ¿Cuánto es 5 + 3?",
    "options": [
      {
        "text": "8",
        "isCorrect": true
      },
      {
        "text": "9",
        "isCorrect": false
      },
      {
        "text": "7",
        "isCorrect": false
      }
    ],
    "explanation": "5 más 3 es igual a 8."
  },
  {
    "id": "g1_matematica_11",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity sube a la plataforma! ¿Cuánto es 8 + 2?",
    "options": [
      {
        "text": "10",
        "isCorrect": true
      },
      {
        "text": "9",
        "isCorrect": false
      },
      {
        "text": "11",
        "isCorrect": false
      }
    ],
    "explanation": "8 más 2 es igual a 10."
  },
  {
    "id": "g1_matematica_12",
    "grade": 1,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity alcanza la batería dorada! ¿Cuánto es 9 + 4?",
    "options": [
      {
        "text": "13",
        "isCorrect": true
      },
      {
        "text": "12",
        "isCorrect": false
      },
      {
        "text": "14",
        "isCorrect": false
      }
    ],
    "explanation": "9 más 4 es igual a 13."
  },
  {
    "id": "g2_instrucciones_1",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "¿Por qué una instrucción para Bity debe ser muy clara y precisa?",
    "options": [
      {
        "text": "Porque los robots no adivinan; hacen exactamente lo que les ordenamos.",
        "isCorrect": true
      },
      {
        "text": "Porque los robots prefieren órdenes largas y difíciles.",
        "isCorrect": false
      },
      {
        "text": "Porque da igual cómo se escriban las órdenes.",
        "isCorrect": false
      }
    ],
    "explanation": "Los robots no tienen intuición; procesan con precisión únicamente lo indicado."
  },
  {
    "id": "g2_instrucciones_2",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Entre estas opciones, ¿cuál es una instrucción clara de movimiento?",
    "options": [
      {
        "text": "Avanzar 3 casilleros hacia el frente",
        "isCorrect": true
      },
      {
        "text": "Moverse un poco hacia allá",
        "isCorrect": false
      },
      {
        "text": "Pasear un ratito",
        "isCorrect": false
      }
    ],
    "explanation": "«Avanzar 3 casilleros hacia el frente» especifica la acción, la cantidad y la dirección."
  },
  {
    "id": "g2_instrucciones_3",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si le pedimos a Bity que gire a la derecha y gira a la izquierda, ¿siguió la orden?",
    "options": [
      {
        "text": "No, porque giró hacia el lado opuesto al que se le indicó.",
        "isCorrect": true
      },
      {
        "text": "Sí, porque girar hacia cualquier lado es lo mismo.",
        "isCorrect": false
      },
      {
        "text": "Sí, porque los robots eligen hacia dónde girar.",
        "isCorrect": false
      }
    ],
    "explanation": "Seguir una orden implica cumplir exactamente la dirección indicada."
  },
  {
    "id": "g2_instrucciones_4",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si Bity mira hacia adelante y le ordenamos «Girar a la derecha», ¿hacia dónde queda mirando?",
    "options": [
      {
        "text": "Hacia su lado derecho.",
        "isCorrect": true
      },
      {
        "text": "Hacia atrás directamente.",
        "isCorrect": false
      },
      {
        "text": "Hacia su lado izquierdo.",
        "isCorrect": false
      }
    ],
    "explanation": "Un giro a la derecha orienta el frente de Bity 90 grados hacia su derecha."
  },
  {
    "id": "g2_instrucciones_5",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si le decimos a Bity «Dar 2 pasos adelante y luego 1 paso atrás», ¿dónde queda ubicado?",
    "options": [
      {
        "text": "A 1 paso hacia adelante de donde empezó.",
        "isCorrect": true
      },
      {
        "text": "A 3 pasos hacia adelante.",
        "isCorrect": false
      },
      {
        "text": "En el mismo lugar donde empezó.",
        "isCorrect": false
      }
    ],
    "explanation": "Avanzar 2 y retroceder 1 resulta en un avance neto de 1 paso (2 − 1 = 1)."
  },
  {
    "id": "g2_instrucciones_6",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "¿Cuál es la diferencia entre un deseo y una instrucción en programación?",
    "options": [
      {
        "text": "El deseo expresa lo que esperamos; la instrucción ordena una acción concreta («Avanzar 2 pasos»).",
        "isCorrect": true
      },
      {
        "text": "Son exactamente lo mismo.",
        "isCorrect": false
      },
      {
        "text": "El deseo solo se usa en computadoras.",
        "isCorrect": false
      }
    ],
    "explanation": "Una instrucción es un mandato ejecutable, no una simple expresión de deseo."
  },
  {
    "id": "g2_instrucciones_7",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Para que Bity recoja un bloque del suelo, ¿cuál es la secuencia correcta de instrucciones?",
    "options": [
      {
        "text": "1. Caminar hasta el bloque. 2. Agacharse. 3. Agarrar el bloque.",
        "isCorrect": true
      },
      {
        "text": "1. Agarrar el bloque antes de llegar. 2. Caminar.",
        "isCorrect": false
      },
      {
        "text": "1. Caminar. 2. Irse sin levantar el bloque.",
        "isCorrect": false
      }
    ],
    "explanation": "Primero hay que desplazarse hasta el objeto, descender y finalmente tomarlo."
  },
  {
    "id": "g2_instrucciones_8",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si una instrucción dice «Detenerse frente a la línea roja», ¿cuándo debe parar Bity?",
    "options": [
      {
        "text": "En el momento exacto en que llega a la línea roja.",
        "isCorrect": true
      },
      {
        "text": "Antes de empezar a caminar.",
        "isCorrect": false
      },
      {
        "text": "Mucho después de haber cruzado la línea.",
        "isCorrect": false
      }
    ],
    "explanation": "La orden establece una condición de parada precisa al alcanzar la línea."
  },
  {
    "id": "g2_instrucciones_9",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "¿Qué sucede si le damos a Bity dos instrucciones contrarias al mismo tiempo, como «Avanzar y Retroceder»?",
    "options": [
      {
        "text": "Se genera una confusión porque no puede ir hacia adelante y hacia atrás a la vez.",
        "isCorrect": true
      },
      {
        "text": "El robot se divide en dos robots iguales.",
        "isCorrect": false
      },
      {
        "text": "El robot vuela por el aire.",
        "isCorrect": false
      }
    ],
    "explanation": "Órdenes opuestas simultáneas son incompatibles físicamente."
  },
  {
    "id": "g2_instrucciones_10",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "¿Por qué es importante comprobar que Bity cumplió una instrucción antes de darle la siguiente?",
    "options": [
      {
        "text": "Para asegurarnos de que está en la posición correcta para continuar la misión.",
        "isCorrect": true
      },
      {
        "text": "Para que Bity descanse mucho tiempo.",
        "isCorrect": false
      },
      {
        "text": "Porque las órdenes se borran solas si no esperamos.",
        "isCorrect": false
      }
    ],
    "explanation": "Verificar la posición intermedia garantiza que la siguiente acción se ejecute desde el punto correcto."
  },
  {
    "id": "g2_instrucciones_11",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "Si Bity necesita recorrer una distancia de 4 casilleros, ¿cuál instrucción cumple esa meta?",
    "options": [
      {
        "text": "Avanzar 4 casilleros",
        "isCorrect": true
      },
      {
        "text": "Retroceder 4 casilleros",
        "isCorrect": false
      },
      {
        "text": "Girar 4 veces en el mismo lugar",
        "isCorrect": false
      }
    ],
    "explanation": "«Avanzar 4 casilleros» cubre exactamente la distancia requerida hacia adelante."
  },
  {
    "id": "g2_instrucciones_12",
    "grade": 2,
    "category": "instrucciones",
    "difficulty": "facil",
    "question": "En un semáforo peatonal, la luz roja es una instrucción que significa:",
    "options": [
      {
        "text": "Detenerse y esperar en la vereda sin cruzar.",
        "isCorrect": true
      },
      {
        "text": "Cruzar corriendo rápidamente.",
        "isCorrect": false
      },
      {
        "text": "Cerrar los ojos y caminar.",
        "isCorrect": false
      }
    ],
    "explanation": "La luz roja peatonal ordena esperar de forma segura hasta que el paso esté habilitado."
  },
  {
    "id": "g2_programacion_1",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Qué es un programa de computadora?",
    "options": [
      {
        "text": "Una lista ordenada de instrucciones que una máquina sigue para cumplir una tarea.",
        "isCorrect": true
      },
      {
        "text": "Una película animada que miramos en televisión.",
        "isCorrect": false
      },
      {
        "text": "Una caja vacía sin nada adentro.",
        "isCorrect": false
      }
    ],
    "explanation": "Un programa es una secuencia estructurada de órdenes para resolver una tarea."
  },
  {
    "id": "g2_programacion_2",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Por qué los programadores escriben las instrucciones en una lista ordenada?",
    "options": [
      {
        "text": "Porque la computadora las lee y ejecuta una tras otra en ese orden.",
        "isCorrect": true
      },
      {
        "text": "Porque a la computadora le gusta mezclar las órdenes.",
        "isCorrect": false
      },
      {
        "text": "Para que nadie las pueda entender.",
        "isCorrect": false
      }
    ],
    "explanation": "El orden de la lista determina la secuencia temporal en que se realizan las acciones."
  },
  {
    "id": "g2_programacion_3",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Si Bity no llega a la meta que programamos, ¿dónde está el problema?",
    "options": [
      {
        "text": "En las instrucciones que escribimos; debemos revisarlas y corregirlas.",
        "isCorrect": true
      },
      {
        "text": "En que la computadora cambió las órdenes por su cuenta.",
        "isCorrect": false
      },
      {
        "text": "En que la meta se movió de planeta sola.",
        "isCorrect": false
      }
    ],
    "explanation": "Los errores en el resultado se originan en las instrucciones dadas por el programador."
  },
  {
    "id": "g2_programacion_4",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Qué hace una persona cuando programa a un robot?",
    "options": [
      {
        "text": "Diseña y escribe las instrucciones que guían los movimientos del robot.",
        "isCorrect": true
      },
      {
        "text": "Espera a que el robot aprenda solo sin darle órdenes.",
        "isCorrect": false
      },
      {
        "text": "Le pide al robot que adivine el juego.",
        "isCorrect": false
      }
    ],
    "explanation": "Programar es la acción humana de diseñar las órdenes que la máquina ejecutará."
  },
  {
    "id": "g2_programacion_5",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Por qué es una buena idea planificar el camino de Bity en un papel antes de programarlo?",
    "options": [
      {
        "text": "Porque nos ayuda a pensar los pasos correctos antes de poner las instrucciones.",
        "isCorrect": true
      },
      {
        "text": "Porque la computadora no enciende si no usamos papel.",
        "isCorrect": false
      },
      {
        "text": "Para gastar lápices de colores.",
        "isCorrect": false
      }
    ],
    "explanation": "Planificar previamente organiza las ideas y previene equivocaciones."
  },
  {
    "id": "g2_programacion_6",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Si programamos un juego donde Bity salta al presionar la tecla espacio, ¿qué le enseñamos a la máquina?",
    "options": [
      {
        "text": "Que cuando alguien toque esa tecla, debe ejecutar la instrucción de saltar.",
        "isCorrect": true
      },
      {
        "text": "Que apague la pantalla cuando toquen la tecla.",
        "isCorrect": false
      },
      {
        "text": "Que el juego termine de inmediato.",
        "isCorrect": false
      }
    ],
    "explanation": "Se vincula una entrada del usuario con una instrucción programada de salto."
  },
  {
    "id": "g2_programacion_7",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Qué significa que un programa se ejecute paso a paso?",
    "options": [
      {
        "text": "Que realiza la primera instrucción, luego la segunda y luego la tercera, en orden.",
        "isCorrect": true
      },
      {
        "text": "Que hace todas las instrucciones al mismo instante.",
        "isCorrect": false
      },
      {
        "text": "Que ejecuta solo la última instrucción de la lista.",
        "isCorrect": false
      }
    ],
    "explanation": "La ejecución secuencial avanza ordenadamente instrucción por instrucción."
  },
  {
    "id": "g2_programacion_8",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Para que Bity recolecte 2 monedas seguidas en una línea recta, ¿qué instrucciones programamos?",
    "options": [
      {
        "text": "Avanzar, tomar moneda, avanzar, tomar moneda.",
        "isCorrect": true
      },
      {
        "text": "Saltar, girar, retroceder, detenerse.",
        "isCorrect": false
      },
      {
        "text": "Tomar moneda sin haberse movido hasta ella.",
        "isCorrect": false
      }
    ],
    "explanation": "La secuencia debe combinar desplazamientos con acciones de recolección en cada posición."
  },
  {
    "id": "g2_programacion_9",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Una computadora puede cambiar por su cuenta las instrucciones que le diste?",
    "options": [
      {
        "text": "No, las computadoras ejecutan exactamente lo que el programador les indicó.",
        "isCorrect": true
      },
      {
        "text": "Sí, cambian de idea cuando están encendidas mucho tiempo.",
        "isCorrect": false
      },
      {
        "text": "Sí, inventan órdenes nuevas según el clima.",
        "isCorrect": false
      }
    ],
    "explanation": "Las máquinas son estrictamente deterministas: siguen el programa sin alteraciones."
  },
  {
    "id": "g2_programacion_10",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "¿Cómo sabemos si nuestro programa está bien hecho?",
    "options": [
      {
        "text": "Al ejecutarlo, Bity realiza la tarea que nos propusimos sin equivocarse.",
        "isCorrect": true
      },
      {
        "text": "Porque tiene muchos botones brillantes aunque no funcione.",
        "isCorrect": false
      },
      {
        "text": "Porque es muy largo y nadie lo entiende.",
        "isCorrect": false
      }
    ],
    "explanation": "El éxito de un programa se comprueba cuando cumple la meta esperada de forma correcta."
  },
  {
    "id": "g2_programacion_11",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Si queremos que Bity encienda una luz azul al llegar a la meta, ¿dónde ponemos esa orden?",
    "options": [
      {
        "text": "Al final de las instrucciones, justo después de llegar a la meta.",
        "isCorrect": true
      },
      {
        "text": "Al principio de todo, antes de empezar a caminar.",
        "isCorrect": false
      },
      {
        "text": "En ningún lado, la luz prende sola.",
        "isCorrect": false
      }
    ],
    "explanation": "La instrucción de celebración debe ubicarse al concluir el recorrido hacia la meta."
  },
  {
    "id": "g2_programacion_12",
    "grade": 2,
    "category": "programacion",
    "difficulty": "facil",
    "question": "Aprender a programar nos ayuda principalmente a:",
    "options": [
      {
        "text": "Pensar de forma ordenada para resolver problemas paso a paso.",
        "isCorrect": true
      },
      {
        "text": "Adivinar respuestas sin pensar.",
        "isCorrect": false
      },
      {
        "text": "Memorizar listas sin entender qué significan.",
        "isCorrect": false
      }
    ],
    "explanation": "La programación fomenta el razonamiento lógico, el orden y la resolución metódica de problemas."
  },
  {
    "id": "g2_algoritmos_1",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "¿Cuáles son los momentos principales de un algoritmo?",
    "options": [
      {
        "text": "Un punto de inicio, una serie de pasos ordenados y un resultado final.",
        "isCorrect": true
      },
      {
        "text": "Un dibujo, una pausa y nada más.",
        "isCorrect": false
      },
      {
        "text": "Empezar por el final y terminar en el inicio.",
        "isCorrect": false
      }
    ],
    "explanation": "Todo algoritmo parte de un estado inicial, ejecuta pasos secuenciales y arriba a una meta."
  },
  {
    "id": "g2_algoritmos_2",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "¿Por qué tenemos que ordenar los pasos de un algoritmo?",
    "options": [
      {
        "text": "Porque si los pasos están desordenados, la tarea no se puede completar correctamente.",
        "isCorrect": true
      },
      {
        "text": "Porque a las computadoras no les gusta que las tareas salgan rápido.",
        "isCorrect": false
      },
      {
        "text": "Porque el orden no cambia el resultado final.",
        "isCorrect": false
      }
    ],
    "explanation": "El orden asegura que cada acción se realice cuando las condiciones previas están listas."
  },
  {
    "id": "g2_algoritmos_3",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "En la secuencia para abrir una puerta: 1. Acercarse a la puerta, 2. Girar el picaporte, 3. Empujar la puerta. ¿Qué paso falta si solo decimos «Acercarse y empujar»?",
    "options": [
      {
        "text": "Girar el picaporte para destrabar la puerta.",
        "isCorrect": true
      },
      {
        "text": "Pintar la puerta de verde.",
        "isCorrect": false
      },
      {
        "text": "Cerrar la puerta con llave.",
        "isCorrect": false
      }
    ],
    "explanation": "Sin accionar el picaporte, la puerta permanece trabada y no se abre."
  },
  {
    "id": "g2_algoritmos_4",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Bity sigue este algoritmo: «Avanzar 2 pasos, Girar a la derecha, Avanzar 1 paso». ¿Cuántos pasos caminó en total?",
    "options": [
      {
        "text": "Caminó 3 pasos en total.",
        "isCorrect": true
      },
      {
        "text": "Caminó 2 pasos en total.",
        "isCorrect": false
      },
      {
        "text": "Caminó 5 pasos en total.",
        "isCorrect": false
      }
    ],
    "explanation": "Dio 2 pasos al inicio y 1 paso tras el giro: 2 + 1 = 3 pasos caminados."
  },
  {
    "id": "g2_algoritmos_5",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para guardar los útiles en la cartuchera: ¿cuál de estas acciones NO pertenece a ese algoritmo?",
    "options": [
      {
        "text": "Regar una planta del jardín.",
        "isCorrect": true
      },
      {
        "text": "Guardar el lápiz.",
        "isCorrect": false
      },
      {
        "text": "Cerrar el cierre de la cartuchera.",
        "isCorrect": false
      }
    ],
    "explanation": "Regar una planta es una acción ajena a la tarea de guardar útiles en la cartuchera."
  },
  {
    "id": "g2_algoritmos_6",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "¿Por qué una receta sencilla para hacer una ensalada de frutas es un algoritmo?",
    "options": [
      {
        "text": "Porque indica los pasos ordenados que debemos seguir para prepararla.",
        "isCorrect": true
      },
      {
        "text": "Porque las frutas se pelan y cortan solas sin pasos.",
        "isCorrect": false
      },
      {
        "text": "Porque solo se puede hacer con una computadora.",
        "isCorrect": false
      }
    ],
    "explanation": "Una receta es un conjunto estructurado de pasos orientados a preparar un plato."
  },
  {
    "id": "g2_algoritmos_7",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para enviar un dibujo por sobre: 1. Poner el dibujo en el sobre, 2. Cerrar el sobre, 3. Escribir el destinatario. ¿Cuál es el paso 1?",
    "options": [
      {
        "text": "Poner el dibujo adentro del sobre.",
        "isCorrect": true
      },
      {
        "text": "Cerrar el sobre vacío.",
        "isCorrect": false
      },
      {
        "text": "Romper el sobre en pedacitos.",
        "isCorrect": false
      }
    ],
    "explanation": "El paso inicial es colocar el contenido adentro del sobre."
  },
  {
    "id": "g2_algoritmos_8",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Si un robot encuentra un charco y su algoritmo dice «Saltar sobre el charco», ¿qué acción realiza?",
    "options": [
      {
        "text": "Realiza un salto para superar el charco sin tocar el agua.",
        "isCorrect": true
      },
      {
        "text": "Se queda parado dentro del agua.",
        "isCorrect": false
      },
      {
        "text": "Vuelve al punto de partida.",
        "isCorrect": false
      }
    ],
    "explanation": "La acción de salto permite sobrepasar el obstáculo limpiamente."
  },
  {
    "id": "g2_algoritmos_9",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Algoritmo para cruzar la calle: 1. Llegar a la esquina, 2. Mirar el semáforo peatonal... ¿cuál es el paso 3?",
    "options": [
      {
        "text": "Cruzar cuando la luz peatonal esté en verde.",
        "isCorrect": true
      },
      {
        "text": "Cruzar corriendo con luz roja.",
        "isCorrect": false
      },
      {
        "text": "Regresar a casa sin cruzar.",
        "isCorrect": false
      }
    ],
    "explanation": "El cruce seguro se realiza cuando la señal peatonal autoriza el paso en verde."
  },
  {
    "id": "g2_algoritmos_10",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Para apagar una lámpara: 1. Acercarse a la perilla, 2. Presionar el interruptor... ¿cuál es el resultado?",
    "options": [
      {
        "text": "La lámpara se apaga.",
        "isCorrect": true
      },
      {
        "text": "La lámpara cambia de lugar sola.",
        "isCorrect": false
      },
      {
        "text": "La lámpara se enciende más fuerte.",
        "isCorrect": false
      }
    ],
    "explanation": "Accionar el interruptor de una lámpara encendida interrumpe la corriente y la apaga."
  },
  {
    "id": "g2_algoritmos_11",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Si cambiamos el orden de los pasos al vestirnos e intentamos poner los zapatos antes que las medias, ¿qué sucede?",
    "options": [
      {
        "text": "No podemos ponernos las medias porque los zapatos cubren los pies.",
        "isCorrect": true
      },
      {
        "text": "Las medias se ponen solas por encima.",
        "isCorrect": false
      },
      {
        "text": "No cambia nada, es exactamente igual.",
        "isCorrect": false
      }
    ],
    "explanation": "Invertir el orden lógico hace imposible completar la tarea."
  },
  {
    "id": "g2_algoritmos_12",
    "grade": 2,
    "category": "algoritmos",
    "difficulty": "facil",
    "question": "Cuando un algoritmo de tres pasos se completa con éxito, ¿qué conseguimos?",
    "options": [
      {
        "text": "Resolver la tarea de forma correcta siguiendo cada paso en su momento.",
        "isCorrect": true
      },
      {
        "text": "Que el problema siga sin resolverse.",
        "isCorrect": false
      },
      {
        "text": "Tener que empezar de nuevo obligatoriamente.",
        "isCorrect": false
      }
    ],
    "explanation": "Completar la secuencia en el orden debido permite alcanzar la solución buscada."
  },
  {
    "id": "g2_matematica_1",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity calcula su batería! ¿Cuánto es 15 − 2?",
    "options": [
      {
        "text": "13",
        "isCorrect": true
      },
      {
        "text": "12",
        "isCorrect": false
      },
      {
        "text": "14",
        "isCorrect": false
      }
    ],
    "explanation": "15 menos 2 es igual a 13."
  },
  {
    "id": "g2_matematica_2",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity gasta energía en una carrera! ¿Cuánto es 12 − 4?",
    "options": [
      {
        "text": "8",
        "isCorrect": true
      },
      {
        "text": "7",
        "isCorrect": false
      },
      {
        "text": "9",
        "isCorrect": false
      }
    ],
    "explanation": "12 menos 4 es igual a 8."
  },
  {
    "id": "g2_matematica_3",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity recarga sus celdas! ¿Cuánto es 18 − 5?",
    "options": [
      {
        "text": "13",
        "isCorrect": true
      },
      {
        "text": "14",
        "isCorrect": false
      },
      {
        "text": "12",
        "isCorrect": false
      }
    ],
    "explanation": "18 menos 5 es igual a 13."
  },
  {
    "id": "g2_matematica_4",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity suma dos baterías medianas! ¿Cuánto es 7 + 6?",
    "options": [
      {
        "text": "13",
        "isCorrect": true
      },
      {
        "text": "12",
        "isCorrect": false
      },
      {
        "text": "14",
        "isCorrect": false
      }
    ],
    "explanation": "7 más 6 es igual a 13."
  },
  {
    "id": "g2_matematica_5",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity ajusta su sensor de distancia! ¿Cuánto es 16 − 3?",
    "options": [
      {
        "text": "13",
        "isCorrect": true
      },
      {
        "text": "11",
        "isCorrect": false
      },
      {
        "text": "14",
        "isCorrect": false
      }
    ],
    "explanation": "16 menos 3 es igual a 13."
  },
  {
    "id": "g2_matematica_6",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity desciende una plataforma! ¿Cuánto es 14 − 5?",
    "options": [
      {
        "text": "9",
        "isCorrect": true
      },
      {
        "text": "8",
        "isCorrect": false
      },
      {
        "text": "10",
        "isCorrect": false
      }
    ],
    "explanation": "14 menos 5 es igual a 9."
  },
  {
    "id": "g2_matematica_7",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity comparte energía con un amigo! ¿Cuánto es 19 − 7?",
    "options": [
      {
        "text": "12",
        "isCorrect": true
      },
      {
        "text": "11",
        "isCorrect": false
      },
      {
        "text": "13",
        "isCorrect": false
      }
    ],
    "explanation": "19 menos 7 es igual a 12."
  },
  {
    "id": "g2_matematica_8",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity recolecta chips de energía! ¿Cuánto es 8 + 7?",
    "options": [
      {
        "text": "15",
        "isCorrect": true
      },
      {
        "text": "14",
        "isCorrect": false
      },
      {
        "text": "16",
        "isCorrect": false
      }
    ],
    "explanation": "8 más 7 es igual a 15."
  },
  {
    "id": "g2_matematica_9",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity calibra su escudo! ¿Cuánto es 20 − 6?",
    "options": [
      {
        "text": "14",
        "isCorrect": true
      },
      {
        "text": "13",
        "isCorrect": false
      },
      {
        "text": "15",
        "isCorrect": false
      }
    ],
    "explanation": "20 menos 6 es igual a 14."
  },
  {
    "id": "g2_matematica_10",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity mide la altura del salto! ¿Cuánto es 17 − 4?",
    "options": [
      {
        "text": "13",
        "isCorrect": true
      },
      {
        "text": "12",
        "isCorrect": false
      },
      {
        "text": "15",
        "isCorrect": false
      }
    ],
    "explanation": "17 menos 4 es igual a 13."
  },
  {
    "id": "g2_matematica_11",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity reduce la velocidad de frenado! ¿Cuánto es 13 − 5?",
    "options": [
      {
        "text": "8",
        "isCorrect": true
      },
      {
        "text": "9",
        "isCorrect": false
      },
      {
        "text": "7",
        "isCorrect": false
      }
    ],
    "explanation": "13 menos 5 es igual a 8."
  },
  {
    "id": "g2_matematica_12",
    "grade": 2,
    "category": "matematica",
    "difficulty": "facil",
    "question": "¡Bity conecta dos baterías auxiliares! ¿Cuánto es 9 + 6?",
    "options": [
      {
        "text": "15",
        "isCorrect": true
      },
      {
        "text": "14",
        "isCorrect": false
      },
      {
        "text": "16",
        "isCorrect": false
      }
    ],
    "explanation": "9 más 6 es igual a 15."
  },
  {
    "id": "g3_instrucciones_1",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Bity tiene la secuencia: 1. Caminar a la puerta, 2. Entrar a la nave. ¿Qué instrucción falta en el medio para poder ingresar?",
    "options": [
      {
        "text": "Abrir la puerta",
        "isCorrect": true
      },
      {
        "text": "Pintar la puerta",
        "isCorrect": false
      },
      {
        "text": "Apagar las luces de la sala",
        "isCorrect": false
      }
    ],
    "explanation": "Para entrar a la nave, antes de cruzar la abertura es indispensable abrir la puerta."
  },
  {
    "id": "g3_instrucciones_2",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Para guardar un juguete en una caja con tapa: ¿cuál instrucción está fuera de lugar si la ponemos al inicio de todo?",
    "options": [
      {
        "text": "Cerrar la tapa de la caja",
        "isCorrect": true
      },
      {
        "text": "Caminar hacia la caja",
        "isCorrect": false
      },
      {
        "text": "Levantar el juguete del suelo",
        "isCorrect": false
      }
    ],
    "explanation": "No se puede cerrar la tapa antes de haber colocado el juguete adentro de la caja."
  },
  {
    "id": "g3_instrucciones_3",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Bity recibe estas instrucciones: 1. Avanzar 2 pasos, 2. Tomar la llave, 3. Abrir el cofre. Si falta el paso 2, ¿qué problema ocurre?",
    "options": [
      {
        "text": "Bity no puede abrir el cofre porque no tiene la llave en sus manos.",
        "isCorrect": true
      },
      {
        "text": "El cofre se abre solo sin necesidad de llave.",
        "isCorrect": false
      },
      {
        "text": "Bity atraviesa el cofre cerrado.",
        "isCorrect": false
      }
    ],
    "explanation": "Sin la llave recogida en el paso 2, la cerradura del cofre permanece cerrada."
  },
  {
    "id": "g3_instrucciones_4",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "¿Qué problema tiene una orden que no explica bien qué hacer, como por ejemplo «Moverse un poco»?",
    "options": [
      {
        "text": "Es una orden imprecisa y el robot no sabe hacia dónde ni cuántos pasos dar.",
        "isCorrect": true
      },
      {
        "text": "Es una orden perfecta que cualquier computadora entiende.",
        "isCorrect": false
      },
      {
        "text": "Hace que el robot avance el doble de rápido.",
        "isCorrect": false
      }
    ],
    "explanation": "Una orden ambigua carece de parámetros y la máquina no sabe cómo interpretarla."
  },
  {
    "id": "g3_instrucciones_5",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Si la meta de Bity está a 3 pasos de distancia y la orden dice «Avanzar 1 paso», ¿qué instrucción falta para llegar?",
    "options": [
      {
        "text": "Avanzar 2 pasos más.",
        "isCorrect": true
      },
      {
        "text": "Retroceder 3 pasos.",
        "isCorrect": false
      },
      {
        "text": "Girar en el mismo lugar.",
        "isCorrect": false
      }
    ],
    "explanation": "Para cubrir los 3 pasos totales se deben sumar 2 pasos adicionales al paso inicial."
  },
  {
    "id": "g3_instrucciones_6",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Bity debe cruzar un pozo: 1. Correr hacia el pozo, 2. Aterrizar del otro lado. ¿Qué instrucción fundamental falta entre ambos pasos?",
    "options": [
      {
        "text": "Saltar con fuerza sobre el pozo.",
        "isCorrect": true
      },
      {
        "text": "Caminar hacia el fondo del pozo.",
        "isCorrect": false
      },
      {
        "text": "Detenerse para siempre.",
        "isCorrect": false
      }
    ],
    "explanation": "El impulso del salto es la orden necesaria para sobrevolar el espacio del pozo."
  },
  {
    "id": "g3_instrucciones_7",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "En una lista de instrucciones, ¿por qué cada orden debe estar en su posición exacta?",
    "options": [
      {
        "text": "Porque si una orden se ejecuta antes de tiempo, la acción falla.",
        "isCorrect": true
      },
      {
        "text": "Porque el orden de las instrucciones nunca influye.",
        "isCorrect": false
      },
      {
        "text": "Porque a los robots les da igual qué hacer primero.",
        "isCorrect": false
      }
    ],
    "explanation": "El momento de ejecución de cada orden condiciona el resultado de toda la secuencia."
  },
  {
    "id": "g3_instrucciones_8",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Bity quiere pintar una pared: 1. Mojar el pincel en la pintura, 2. Pasar el pincel por la pared. ¿Qué orden corresponde colocar al terminar?",
    "options": [
      {
        "text": "Limpiar y guardar el pincel en su lugar.",
        "isCorrect": true
      },
      {
        "text": "Tirar la pintura al suelo.",
        "isCorrect": false
      },
      {
        "text": "Desarmar la pared.",
        "isCorrect": false
      }
    ],
    "explanation": "Al concluir la tarea, la instrucción final correcta es limpiar y guardar los útiles."
  },
  {
    "id": "g3_instrucciones_9",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Si un robot debe cruzar un puente levadizo: ¿qué instrucción debe verificar antes de cruzar?",
    "options": [
      {
        "text": "Comprobar que el puente esté bajo y seguro para pisar.",
        "isCorrect": true
      },
      {
        "text": "Comprobar que sea de noche.",
        "isCorrect": false
      },
      {
        "text": "Girar cinco veces sobre sí mismo.",
        "isCorrect": false
      }
    ],
    "explanation": "Verificar que el puente esté abajo previene que el robot caiga al agua."
  },
  {
    "id": "g3_instrucciones_10",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Tenemos la secuencia: 1. Abrir la heladera, 2. Sacar la manzana, 3. ¿...?, 4. Comer la manzana. ¿Cuál es el paso 3 más adecuado?",
    "options": [
      {
        "text": "Lavar la manzana con agua limpia.",
        "isCorrect": true
      },
      {
        "text": "Guardar la manzana en el horno caliente.",
        "isCorrect": false
      },
      {
        "text": "Pintar la manzana con témpera.",
        "isCorrect": false
      }
    ],
    "explanation": "Por higiene, antes de ingerir la fruta fresca se debe lavar adecuadamente."
  },
  {
    "id": "g3_instrucciones_11",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Si Bity debe girar hacia el cohete que está a su izquierda, pero la orden dice «Girar a la derecha», ¿cuál es el error?",
    "options": [
      {
        "text": "La instrucción tiene la dirección equivocada; debe girar a la izquierda.",
        "isCorrect": true
      },
      {
        "text": "La orden está perfecta, Bity llegará igual.",
        "isCorrect": false
      },
      {
        "text": "El cohete debe moverse solo hacia Bity.",
        "isCorrect": false
      }
    ],
    "explanation": "El sentido de giro indicado es opuesto al que conduce hacia la meta."
  },
  {
    "id": "g3_instrucciones_12",
    "grade": 3,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Para encender la linterna de Bity: ¿cuál es la instrucción correcta?",
    "options": [
      {
        "text": "Presionar el botón de encendido de la linterna.",
        "isCorrect": true
      },
      {
        "text": "Sacar las pilas de la linterna.",
        "isCorrect": false
      },
      {
        "text": "Tapar la linterna con cinta oscura.",
        "isCorrect": false
      }
    ],
    "explanation": "Presionar el interruptor activa el circuito de luz de la linterna."
  },
  {
    "id": "g3_programacion_1",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "En un programa para Bity, ¿qué significa que las instrucciones se lean en secuencia?",
    "options": [
      {
        "text": "Que la computadora ejecuta una instrucción después de otra, en el orden establecido.",
        "isCorrect": true
      },
      {
        "text": "Que elige instrucciones al azar sin ningún orden.",
        "isCorrect": false
      },
      {
        "text": "Que solo ejecuta la última instrucción y nada más.",
        "isCorrect": false
      }
    ],
    "explanation": "La secuencia garantiza que cada orden ocurra en su turno sin saltos arbitrarios."
  },
  {
    "id": "g3_programacion_2",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si queremos que Bity avance 3 pasos y luego salude, ¿cómo organizamos el programa?",
    "options": [
      {
        "text": "Primero colocamos las órdenes de avanzar y después la de saludar.",
        "isCorrect": true
      },
      {
        "text": "Primero saludar y nunca avanzar.",
        "isCorrect": false
      },
      {
        "text": "Poner todas las órdenes mezcladas sin importar el orden.",
        "isCorrect": false
      }
    ],
    "explanation": "La estructura secuencial refleja el orden temporal exacto de las acciones deseadas."
  },
  {
    "id": "g3_programacion_3",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Qué hace el programador cuando encuentra un error en el recorrido de Bity?",
    "options": [
      {
        "text": "Revisa la lista de instrucciones para encontrar cuál está equivocada o desordenada y la corrige.",
        "isCorrect": true
      },
      {
        "text": "Apaga la computadora y no juega nunca más.",
        "isCorrect": false
      },
      {
        "text": "Espera que el robot aprenda solo sin cambiar nada.",
        "isCorrect": false
      }
    ],
    "explanation": "La revisión sistemática de las órdenes permite localizar y corregir el error."
  },
  {
    "id": "g3_programacion_4",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Por qué una computadora no puede corregir sola una orden equivocada que escribió el usuario?",
    "options": [
      {
        "text": "Porque las computadoras no piensan por sí mismas; cumplen fielmente lo programado.",
        "isCorrect": true
      },
      {
        "text": "Porque prefieren que el juego termine rápido.",
        "isCorrect": false
      },
      {
        "text": "Porque las computadoras no saben leer números.",
        "isCorrect": false
      }
    ],
    "explanation": "Las computadoras carecen de juicio propio y ejecutan exactamente el código recibido."
  },
  {
    "id": "g3_programacion_5",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si en un programa colocamos la orden «Girar a la derecha» dos veces seguidas, ¿qué giro realiza Bity?",
    "options": [
      {
        "text": "Gira dos veces seguidas hacia su derecha.",
        "isCorrect": true
      },
      {
        "text": "Gira una vez a la derecha y otra a la izquierda.",
        "isCorrect": false
      },
      {
        "text": "No gira nada y camina hacia atrás.",
        "isCorrect": false
      }
    ],
    "explanation": "Cada instrucción de giro produce un cambio de dirección en el sentido indicado."
  },
  {
    "id": "g3_programacion_6",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Para que Bity dibuje un triángulo en el suelo, ¿qué necesita su programa?",
    "options": [
      {
        "text": "Instrucciones que combinen avanzar en línea recta y girar en cada esquina.",
        "isCorrect": true
      },
      {
        "text": "Solo una instrucción de avanzar 100 pasos.",
        "isCorrect": false
      },
      {
        "text": "Ninguna instrucción de giro.",
        "isCorrect": false
      }
    ],
    "explanation": "Trazar una figura poligonal requiere alternar avances lineales con giros en los vértices."
  },
  {
    "id": "g3_programacion_7",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si un programa tiene 5 instrucciones y la número 3 tiene un error, ¿qué sucede con las instrucciones 1 y 2?",
    "options": [
      {
        "text": "Las instrucciones 1 y 2 se ejecutan normalmente antes de llegar al error.",
        "isCorrect": true
      },
      {
        "text": "No se ejecuta ninguna instrucción desde el principio.",
        "isCorrect": false
      },
      {
        "text": "Se ejecutan al revés.",
        "isCorrect": false
      }
    ],
    "explanation": "La ejecución secuencial cumple las primeras órdenes válidas hasta alcanzar el fallo."
  },
  {
    "id": "g3_programacion_8",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Qué ventaja tiene guardar nuestro programa de instrucciones en la computadora?",
    "options": [
      {
        "text": "Que podemos volver a probarlo, mejorarlo o reutilizarlo cuando queramos.",
        "isCorrect": true
      },
      {
        "text": "Que la computadora se bloquea para siempre.",
        "isCorrect": false
      },
      {
        "text": "Ninguna, los programas se usan una sola vez.",
        "isCorrect": false
      }
    ],
    "explanation": "Almacenar el programa permite la reutilización, la prueba continua y el perfeccionamiento."
  },
  {
    "id": "g3_programacion_9",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si queremos que un personaje salte cuando el jugador presiona un botón, ¿qué vinculamos al programar?",
    "options": [
      {
        "text": "La acción de presionar el botón con la instrucción de salto del personaje.",
        "isCorrect": true
      },
      {
        "text": "El botón con apagar la pantalla.",
        "isCorrect": false
      },
      {
        "text": "El botón con retroceder 10 casilleros.",
        "isCorrect": false
      }
    ],
    "explanation": "Se asocia el evento del control con la rutina de movimiento de salto."
  },
  {
    "id": "g3_programacion_10",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Por qué es importante que las instrucciones tengan nombres claros y comprensibles?",
    "options": [
      {
        "text": "Para que cualquier persona pueda leer el programa y entender qué hace.",
        "isCorrect": true
      },
      {
        "text": "Para que sea imposible de descifrar.",
        "isCorrect": false
      },
      {
        "text": "Porque las computadoras solo leen palabras secretas.",
        "isCorrect": false
      }
    ],
    "explanation": "La legibilidad del código facilita el trabajo en equipo y la detección de fallas."
  },
  {
    "id": "g3_programacion_11",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si un robot llega al final de un camino y queremos que vuelva, ¿qué instrucciones agregamos?",
    "options": [
      {
        "text": "Instrucciones de giro y de avance para recorrer el camino de regreso.",
        "isCorrect": true
      },
      {
        "text": "Una orden para que se apague la pantalla.",
        "isCorrect": false
      },
      {
        "text": "Ninguna orden, los robots vuelven solos volando.",
        "isCorrect": false
      }
    ],
    "explanation": "El retorno requiere instrucciones explícitas de cambio de orientación y avance."
  },
  {
    "id": "g3_programacion_12",
    "grade": 3,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Cuando dos programadores revisan juntos las instrucciones de un programa, ¿qué buscan?",
    "options": [
      {
        "text": "Asegurarse de que el programa sea claro, ordenado y cumpla la tarea sin errores.",
        "isCorrect": true
      },
      {
        "text": "Borrar todo el trabajo para empezar de cero sin motivos.",
        "isCorrect": false
      },
      {
        "text": "Hacer que el programa sea confuso.",
        "isCorrect": false
      }
    ],
    "explanation": "La revisión entre pares ayuda a detectar omisiones y verificar la calidad de la solución."
  },
  {
    "id": "g3_algoritmos_1",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "¿Cómo se llama una lista de pasos ordenados para realizar una tarea o resolver un problema?",
    "options": [
      {
        "text": "Algoritmo",
        "isCorrect": true
      },
      {
        "text": "Adivinanza",
        "isCorrect": false
      },
      {
        "text": "Canción infantil",
        "isCorrect": false
      }
    ],
    "explanation": "Un algoritmo es la definición ordenada de pasos que resuelven un problema determinado."
  },
  {
    "id": "g3_algoritmos_2",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "¿Qué le sucede a un algoritmo si dos pasos importantes se intercambian de lugar?",
    "options": [
      {
        "text": "El resultado final cambia y la tarea puede salir mal o no completarse.",
        "isCorrect": true
      },
      {
        "text": "El algoritmo siempre funciona igual sin importar el orden.",
        "isCorrect": false
      },
      {
        "text": "El algoritmo se arregla solo automáticamente.",
        "isCorrect": false
      }
    ],
    "explanation": "Alterar el orden de los pasos modifica la lógica y puede impedir alcanzar el objetivo."
  },
  {
    "id": "g3_algoritmos_3",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Para preparar una tostada con manteca: 1. Tostar el pan en la tostadora, 2. Untar la manteca sobre el pan caliente. ¿Qué pasaría si invertimos el orden?",
    "options": [
      {
        "text": "Pondríamos manteca en pan frío antes de meterlo a la tostadora, lo cual es incorrecto.",
        "isCorrect": true
      },
      {
        "text": "La tostada se prepara sola más rápido.",
        "isCorrect": false
      },
      {
        "text": "No cambia nada, es exactamente igual.",
        "isCorrect": false
      }
    ],
    "explanation": "La manteca se derrite sobre el pan caliente; colocarla antes puede quemar la tostadora."
  },
  {
    "id": "g3_algoritmos_4",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Si un algoritmo para que Bity llegue a su cohete olvida el paso de «Abrir la escotilla», ¿qué ocurre?",
    "options": [
      {
        "text": "Bity llega hasta el cohete pero no puede entrar para despegar.",
        "isCorrect": true
      },
      {
        "text": "El cohete despega con Bity afuera sin problemas.",
        "isCorrect": false
      },
      {
        "text": "La escotilla se abre sola aunque no le demos la orden.",
        "isCorrect": false
      }
    ],
    "explanation": "Sin abrir el acceso a la cabina, Bity no puede abordar el cohete."
  },
  {
    "id": "g3_algoritmos_5",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Para ordenar tres números de menor a mayor (2, 8, 5), ¿cuál es el resultado del algoritmo?",
    "options": [
      {
        "text": "2, 5, 8",
        "isCorrect": true
      },
      {
        "text": "8, 5, 2",
        "isCorrect": false
      },
      {
        "text": "5, 8, 2",
        "isCorrect": false
      }
    ],
    "explanation": "Al ordenar de menor a mayor se ubica primero el 2, luego el 5 y finalmente el 8."
  },
  {
    "id": "g3_algoritmos_6",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "En un algoritmo de pasos repetidos: 1. Avanzar, 2. Girar, 3. Avanzar, 4. Girar... ¿cuál es el paso 5?",
    "options": [
      {
        "text": "Avanzar",
        "isCorrect": true
      },
      {
        "text": "Girar",
        "isCorrect": false
      },
      {
        "text": "Detenerse para siempre",
        "isCorrect": false
      }
    ],
    "explanation": "La secuencia sigue un patrón alternado: los pasos impares son «Avanzar» y los pares son «Girar»."
  },
  {
    "id": "g3_algoritmos_7",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "En este algoritmo para regar una planta: 1. Llenar la regadera con agua, 2. Guardar la regadera en el armario, 3. Echar agua a la tierra de la maceta. ¿Cuál es el paso que está fuera de lugar?",
    "options": [
      {
        "text": "El paso 2 (Guardar la regadera), porque primero hay que echar el agua a la maceta y guardar la regadera al final.",
        "isCorrect": true
      },
      {
        "text": "El paso 1 (Llenar la regadera), porque la regadera debe usarse vacía.",
        "isCorrect": false
      },
      {
        "text": "El paso 3 (Echar el agua), porque las plantas no necesitan agua.",
        "isCorrect": false
      }
    ],
    "explanation": "Guardar la regadera debe ser el paso final de la tarea; si la guardamos en el paso 2, no podemos regar la tierra de la planta."
  },
  {
    "id": "g3_algoritmos_8",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Si seguimos un algoritmo para armar un juguete de bloques pero nos saltamos el paso de la base, ¿qué pasa?",
    "options": [
      {
        "text": "El juguete no tendrá apoyo y se caerá al intentar colocar las piezas de arriba.",
        "isCorrect": true
      },
      {
        "text": "El juguete queda más firme y fuerte.",
        "isCorrect": false
      },
      {
        "text": "Las piezas flotan solas en el aire.",
        "isCorrect": false
      }
    ],
    "explanation": "Omitir los cimientos estructurales hace que la construcción colapse."
  },
  {
    "id": "g3_algoritmos_9",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "¿Qué es lo primero que debemos hacer antes de escribir los pasos de un algoritmo?",
    "options": [
      {
        "text": "Entender claramente cuál es el problema o la tarea que queremos resolver.",
        "isCorrect": true
      },
      {
        "text": "Escribir órdenes sin saber qué queremos lograr.",
        "isCorrect": false
      },
      {
        "text": "Apretar botones al azar.",
        "isCorrect": false
      }
    ],
    "explanation": "Comprender la meta es el punto de partida indispensable para definir los pasos correctos."
  },
  {
    "id": "g3_algoritmos_10",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Para cruzar un laberinto sencillo, ¿qué busca un buen algoritmo?",
    "options": [
      {
        "text": "Encontrar un camino continuo desde la entrada hasta la salida evitando los callejones sin salida.",
        "isCorrect": true
      },
      {
        "text": "Chocar contra las paredes.",
        "isCorrect": false
      },
      {
        "text": "Quedarse en la entrada sin caminar.",
        "isCorrect": false
      }
    ],
    "explanation": "La meta algorítmica en un laberinto es conectar inicio y fin esquivando bloqueos."
  },
  {
    "id": "g3_algoritmos_11",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Si un algoritmo tiene un paso repetido innecesariamente, como «Girar a la derecha 4 veces seguidas en el mismo lugar»: ¿hacia dónde queda mirando?",
    "options": [
      {
        "text": "Queda mirando exactamente al mismo lugar donde ya estaba.",
        "isCorrect": true
      },
      {
        "text": "Queda mirando hacia atrás.",
        "isCorrect": false
      },
      {
        "text": "Queda mirando hacia el suelo.",
        "isCorrect": false
      }
    ],
    "explanation": "Cuatro giros de 90° completan 360° y devuelven al robot a su orientación original."
  },
  {
    "id": "g3_algoritmos_12",
    "grade": 3,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "¿Por qué es útil compartir nuestro algoritmo con un compañero para que lo lea?",
    "options": [
      {
        "text": "Para comprobar si los pasos son claros y fáciles de seguir sin confusiones.",
        "isCorrect": true
      },
      {
        "text": "Para que nadie más pueda resolver la tarea.",
        "isCorrect": false
      },
      {
        "text": "Porque los algoritmos no deben leerse nunca.",
        "isCorrect": false
      }
    ],
    "explanation": "Un segundo lector ayuda a comprobar si las instrucciones son comprensibles y no dejan dudas."
  },
  {
    "id": "g3_matematica_1",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity calcula su propulsión! ¿Cuánto es 17 + 3?",
    "options": [
      {
        "text": "20",
        "isCorrect": true
      },
      {
        "text": "19",
        "isCorrect": false
      },
      {
        "text": "21",
        "isCorrect": false
      }
    ],
    "explanation": "17 más 3 es igual a 20."
  },
  {
    "id": "g3_matematica_2",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity analiza la distancia a la base! ¿Cuánto es 24 − 4?",
    "options": [
      {
        "text": "20",
        "isCorrect": true
      },
      {
        "text": "18",
        "isCorrect": false
      },
      {
        "text": "22",
        "isCorrect": false
      }
    ],
    "explanation": "24 menos 4 es igual a 20."
  },
  {
    "id": "g3_matematica_3",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity suma energía para el radar! ¿Cuánto es 12 + 6?",
    "options": [
      {
        "text": "18",
        "isCorrect": true
      },
      {
        "text": "17",
        "isCorrect": false
      },
      {
        "text": "19",
        "isCorrect": false
      }
    ],
    "explanation": "12 más 6 es igual a 18."
  },
  {
    "id": "g3_matematica_4",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity gasta reserva de escudo! ¿Cuánto es 28 − 8?",
    "options": [
      {
        "text": "20",
        "isCorrect": true
      },
      {
        "text": "22",
        "isCorrect": false
      },
      {
        "text": "18",
        "isCorrect": false
      }
    ],
    "explanation": "28 menos 8 es igual a 20."
  },
  {
    "id": "g3_matematica_5",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity potencia sus motores! ¿Cuánto es 35 + 5?",
    "options": [
      {
        "text": "40",
        "isCorrect": true
      },
      {
        "text": "38",
        "isCorrect": false
      },
      {
        "text": "42",
        "isCorrect": false
      }
    ],
    "explanation": "35 más 5 es igual a 40."
  },
  {
    "id": "g3_matematica_6",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity desciende una pendiente! ¿Cuánto es 42 − 12?",
    "options": [
      {
        "text": "30",
        "isCorrect": true
      },
      {
        "text": "28",
        "isCorrect": false
      },
      {
        "text": "32",
        "isCorrect": false
      }
    ],
    "explanation": "42 menos 12 es igual a 30."
  },
  {
    "id": "g3_matematica_7",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity recarga sus baterías secundarias! ¿Cuánto es 19 + 5?",
    "options": [
      {
        "text": "24",
        "isCorrect": true
      },
      {
        "text": "23",
        "isCorrect": false
      },
      {
        "text": "25",
        "isCorrect": false
      }
    ],
    "explanation": "19 más 5 es igual a 24."
  },
  {
    "id": "g3_matematica_8",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity reduce la potencia de frenado! ¿Cuánto es 30 − 7?",
    "options": [
      {
        "text": "23",
        "isCorrect": true
      },
      {
        "text": "22",
        "isCorrect": false
      },
      {
        "text": "24",
        "isCorrect": false
      }
    ],
    "explanation": "30 menos 7 es igual a 23."
  },
  {
    "id": "g3_matematica_9",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity añade una batería de reserva! ¿Cuánto es 25 + 10?",
    "options": [
      {
        "text": "35",
        "isCorrect": true
      },
      {
        "text": "34",
        "isCorrect": false
      },
      {
        "text": "36",
        "isCorrect": false
      }
    ],
    "explanation": "25 más 10 es igual a 35."
  },
  {
    "id": "g3_matematica_10",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity calibra los sensores de ruta! ¿Cuánto es 38 − 6?",
    "options": [
      {
        "text": "32",
        "isCorrect": true
      },
      {
        "text": "31",
        "isCorrect": false
      },
      {
        "text": "33",
        "isCorrect": false
      }
    ],
    "explanation": "38 menos 6 es igual a 32."
  },
  {
    "id": "g3_matematica_11",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity suma energía para el gran salto! ¿Cuánto es 22 + 8?",
    "options": [
      {
        "text": "30",
        "isCorrect": true
      },
      {
        "text": "28",
        "isCorrect": false
      },
      {
        "text": "31",
        "isCorrect": false
      }
    ],
    "explanation": "22 más 8 es igual a 30."
  },
  {
    "id": "g3_matematica_12",
    "grade": 3,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity ajusta la presión del propulsor! ¿Cuánto es 45 − 5?",
    "options": [
      {
        "text": "40",
        "isCorrect": true
      },
      {
        "text": "39",
        "isCorrect": false
      },
      {
        "text": "41",
        "isCorrect": false
      }
    ],
    "explanation": "45 menos 5 es igual a 40."
  },
  {
    "id": "g4_instrucciones_1",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Comparamos dos secuencias para avanzar 3 metros: Secuencia A («Avanzar 3»). Secuencia B («Avanzar 1, Retroceder 1, Avanzar 3»). ¿Cuál es más directa?",
    "options": [
      {
        "text": "La Secuencia A, porque no tiene pasos innecesarios que hagan perder tiempo.",
        "isCorrect": true
      },
      {
        "text": "La Secuencia B, porque caminar hacia atrás hace que el robot sea más rápido.",
        "isCorrect": false
      },
      {
        "text": "Son idénticas en cantidad de movimientos.",
        "isCorrect": false
      }
    ],
    "explanation": "La secuencia A alcanza la meta de forma directa sin desperdiciar pasos en retrocesos inútiles."
  },
  {
    "id": "g4_instrucciones_2",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Si Bity necesita ir a la derecha y luego adelante: ¿cuál de estas secuencias es la correcta?",
    "options": [
      {
        "text": "1. Girar a la derecha. 2. Avanzar.",
        "isCorrect": true
      },
      {
        "text": "1. Avanzar hacia adelante. 2. Girar a la derecha.",
        "isCorrect": false
      },
      {
        "text": "1. Girar a la izquierda. 2. Retroceder.",
        "isCorrect": false
      }
    ],
    "explanation": "Primero se orienta el frente de Bity girando a la derecha y luego se avanza en esa nueva dirección."
  },
  {
    "id": "g4_instrucciones_3",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Un robot debe esquivar una roca que está justo adelante: ¿qué secuencia de instrucciones resuelve el problema?",
    "options": [
      {
        "text": "Girar a un lado, avanzar para esquivar la roca, girar de nuevo y continuar hacia la meta.",
        "isCorrect": true
      },
      {
        "text": "Avanzar directo contra la roca hasta chocarla.",
        "isCorrect": false
      },
      {
        "text": "Quedarse quieto frente a la roca para siempre.",
        "isCorrect": false
      }
    ],
    "explanation": "Rodear un obstáculo requiere desviar la trayectoria, avanzar el tramo del bloqueo y retomar el rumbo."
  },
  {
    "id": "g4_instrucciones_4",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Si un programa tiene dos instrucciones seguidas: «Girar a la izquierda» y después «Girar a la derecha», ¿hacia dónde queda mirando Bity?",
    "options": [
      {
        "text": "Queda mirando exactamente hacia la misma dirección en la que comenzó.",
        "isCorrect": true
      },
      {
        "text": "Queda mirando hacia atrás.",
        "isCorrect": false
      },
      {
        "text": "Queda mirando hacia el suelo.",
        "isCorrect": false
      }
    ],
    "explanation": "Dos giros en sentidos opuestos de igual magnitud se anulan mutuamente."
  },
  {
    "id": "g4_instrucciones_5",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "¿Por qué un robot no debe adivinar lo que queremos que haga y necesita instrucciones claras?",
    "options": [
      {
        "text": "Porque no tiene pensamiento propio; solo puede ejecutar con exactitud las órdenes que se le programaron.",
        "isCorrect": true
      },
      {
        "text": "Porque prefiere hacer lo contrario de lo que le pedimos.",
        "isCorrect": false
      },
      {
        "text": "Porque los robots adivinan el futuro.",
        "isCorrect": false
      }
    ],
    "explanation": "Las máquinas carecen de intuición; solo procesan las órdenes literales que recibieron."
  },
  {
    "id": "g4_instrucciones_6",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Comparamos: Camino 1 (4 instrucciones sencillas) y Camino 2 (8 instrucciones para llegar al mismo lugar). ¿Cuál elegimos y por qué?",
    "options": [
      {
        "text": "El Camino 1, porque llega a la misma meta con menos pasos y de forma más clara.",
        "isCorrect": true
      },
      {
        "text": "El Camino 2, porque mientras más larga la orden, mejor funciona el robot.",
        "isCorrect": false
      },
      {
        "text": "Cualquiera, no importa cuántos pasos demos.",
        "isCorrect": false
      }
    ],
    "explanation": "El camino más corto optimiza el tiempo y reduce las posibilidades de error."
  },
  {
    "id": "g4_instrucciones_7",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Bity debe encender 3 luces en orden: Luz 1, Luz 2 y Luz 3. ¿Qué instrucción debe colocarse primero?",
    "options": [
      {
        "text": "La instrucción para encender la Luz 1.",
        "isCorrect": true
      },
      {
        "text": "La instrucción para apagar todo el tablero.",
        "isCorrect": false
      },
      {
        "text": "La instrucción de encender la Luz 3.",
        "isCorrect": false
      }
    ],
    "explanation": "Si el orden pedido es 1, 2 y 3, la primera orden de la secuencia debe encender la Luz 1."
  },
  {
    "id": "g4_instrucciones_8",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Si una orden dice «Avanzar 2 casilleros» pero el camino termina en 1 casillero por un precipicio, ¿qué instrucción debemos poner?",
    "options": [
      {
        "text": "Cambiar la orden a «Avanzar 1 casillero» y luego girar para evitar caer al precipicio.",
        "isCorrect": true
      },
      {
        "text": "Dejar «Avanzar 2 casilleros» sin corregir nada.",
        "isCorrect": false
      },
      {
        "text": "Apagar el monitor sin corregir la orden.",
        "isCorrect": false
      }
    ],
    "explanation": "Adaptar la distancia al terreno evita que Bity caiga al vacío."
  },
  {
    "id": "g4_instrucciones_9",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "¿Qué significa organizar las instrucciones de forma lógica?",
    "options": [
      {
        "text": "Colocar cada orden en el momento preciso en que debe ocurrir para que la tarea sea posible.",
        "isCorrect": true
      },
      {
        "text": "Mezclar las instrucciones para que parezca un juego de azar.",
        "isCorrect": false
      },
      {
        "text": "Poner todas las órdenes juntas al final.",
        "isCorrect": false
      }
    ],
    "explanation": "La lógica de una secuencia requiere que cada acción tenga las condiciones previas cumplidas para ejecutarse."
  },
  {
    "id": "g4_instrucciones_10",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Si Bity debe recoger una llave y abrir un cofre, ¿por qué no podemos poner «Abrir cofre» antes de «Recoger llave»?",
    "options": [
      {
        "text": "Porque se necesita tener la llave en la mano antes de poder abrir la cerradura del cofre.",
        "isCorrect": true
      },
      {
        "text": "Porque el cofre se puede abrir con las manos vacías sin la llave.",
        "isCorrect": false
      },
      {
        "text": "Porque la llave desaparece si la tocamos.",
        "isCorrect": false
      }
    ],
    "explanation": "No es posible utilizar un objeto antes de haberlo adquirido."
  },
  {
    "id": "g4_instrucciones_11",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Dos alumnos programan a Bity para dar una vuelta cuadrada: Alumno A usa 4 avances y 4 giros. Alumno B usa 10 avances y 8 giros. ¿Qué podemos decir?",
    "options": [
      {
        "text": "El Alumno A organizó su secuencia de forma más eficiente y clara.",
        "isCorrect": true
      },
      {
        "text": "El Alumno B lo hizo mejor porque gastó más instrucciones.",
        "isCorrect": false
      },
      {
        "text": "Ninguno pudo dibujar un cuadrado.",
        "isCorrect": false
      }
    ],
    "explanation": "Un cuadrado regular se compone de 4 lados iguales y 4 esquinas de 90°."
  },
  {
    "id": "g4_instrucciones_12",
    "grade": 4,
    "category": "instrucciones",
    "difficulty": "medio",
    "question": "Si queremos que Bity se detenga exactamente en la meta, ¿qué instrucción colocamos al final?",
    "options": [
      {
        "text": "La instrucción de detenerse o finalizar la misión.",
        "isCorrect": true
      },
      {
        "text": "Una instrucción de reiniciar todo el nivel.",
        "isCorrect": false
      },
      {
        "text": "Una orden de saltar hacia atrás.",
        "isCorrect": false
      }
    ],
    "explanation": "La instrucción de detención concluye el recorrido de forma controlada en la posición objetivo."
  },
  {
    "id": "g4_programacion_1",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Cuál es la función principal de programar en una computadora o robot?",
    "options": [
      {
        "text": "Darle una serie de instrucciones organizadas para que resuelva una tarea o problema.",
        "isCorrect": true
      },
      {
        "text": "Hacer dibujos en la pantalla sin ningún orden.",
        "isCorrect": false
      },
      {
        "text": "Desarmar el teclado y el monitor.",
        "isCorrect": false
      }
    ],
    "explanation": "Programar es estructurar soluciones mediante secuencias de órdenes ejecutables."
  },
  {
    "id": "g4_programacion_2",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si un robot ejecuta una instrucción equivocada que escribimos nosotros, ¿de quién es la responsabilidad?",
    "options": [
      {
        "text": "Del programador que escribió la instrucción; el robot solo cumplió la orden recibida.",
        "isCorrect": true
      },
      {
        "text": "Del robot, porque desobedeció a propósito.",
        "isCorrect": false
      },
      {
        "text": "De la pantalla por mostrar la orden.",
        "isCorrect": false
      }
    ],
    "explanation": "El robot es un ejecutor neutral; la lógica proviene del programador."
  },
  {
    "id": "g4_programacion_3",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Por qué es conveniente dividir un recorrido largo de Bity en pequeños tramos más cortos?",
    "options": [
      {
        "text": "Porque hace que sea más fácil de planificar, programar y revisar paso a paso.",
        "isCorrect": true
      },
      {
        "text": "Porque las computadoras solo aceptan 2 pasos por día.",
        "isCorrect": false
      },
      {
        "text": "Para que el juego tarde muchas horas en cargar.",
        "isCorrect": false
      }
    ],
    "explanation": "La descomposición en subtareas simplifica la resolución y facilita encontrar errores."
  },
  {
    "id": "g4_programacion_4",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si Bity tiene que avanzar 5 casillas, pero pusimos «Avanzar 3 casillas», ¿cómo corregimos el programa?",
    "options": [
      {
        "text": "Cambiamos el número de pasos a 5, o agregamos una orden de avanzar 2 casillas más.",
        "isCorrect": true
      },
      {
        "text": "Borramos todo el juego y no jugamos más.",
        "isCorrect": false
      },
      {
        "text": "Esperamos que la meta se mueva sola 2 casillas hacia Bity.",
        "isCorrect": false
      }
    ],
    "explanation": "Ajustar el parámetro numérico o añadir el tramo faltante alcanza la distancia requerida."
  },
  {
    "id": "g4_programacion_5",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Por qué las instrucciones de un programa deben escribirse con total precisión?",
    "options": [
      {
        "text": "Porque las computadoras interpretan las órdenes de manera literal, sin suponer lo que queríamos decir.",
        "isCorrect": true
      },
      {
        "text": "Porque a las computadoras les gustan las órdenes confusas.",
        "isCorrect": false
      },
      {
        "text": "Para que el programa tarde más en funcionar.",
        "isCorrect": false
      }
    ],
    "explanation": "La literalidad del procesamiento exige exactitud en cada parámetro."
  },
  {
    "id": "g4_programacion_6",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Qué puede pasar si cambiamos el orden de las instrucciones en un programa?",
    "options": [
      {
        "text": "El robot ejecutará las acciones en una secuencia distinta y puede no alcanzar la meta esperada.",
        "isCorrect": true
      },
      {
        "text": "El robot siempre llega a la misma meta sin importar el orden.",
        "isCorrect": false
      },
      {
        "text": "La computadora se apaga de inmediato.",
        "isCorrect": false
      }
    ],
    "explanation": "El orden de ejecución determina la trayectoria y el desenlace de la tarea."
  },
  {
    "id": "g4_programacion_7",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Al programar una animación de Bity caminando, ¿qué órdenes se repiten de forma ordenada?",
    "options": [
      {
        "text": "Mover la pierna derecha, mover la pierna izquierda y avanzar un paso.",
        "isCorrect": true
      },
      {
        "text": "Apagar la luz y dormir una siesta.",
        "isCorrect": false
      },
      {
        "text": "Desarmar el robot en piezas.",
        "isCorrect": false
      }
    ],
    "explanation": "La marcha animada se compone de la alternancia rítmica de pasos y avances."
  },
  {
    "id": "g4_programacion_8",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si queremos comprobar si una parte de nuestro programa funciona bien, ¿qué podemos hacer?",
    "options": [
      {
        "text": "Probar esa parte paso por paso observando cómo responde el robot.",
        "isCorrect": true
      },
      {
        "text": "No mirar la pantalla y confiar en la suerte.",
        "isCorrect": false
      },
      {
        "text": "Cambiar todas las instrucciones al azar.",
        "isCorrect": false
      }
    ],
    "explanation": "La verificación modular paso a paso permite aislar aciertos y desvíos."
  },
  {
    "id": "g4_programacion_9",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Por qué dos programas diferentes pueden resolver el mismo desafío de Bity?",
    "options": [
      {
        "text": "Porque puede haber más de un camino o combinación de pasos válidos para llegar a la misma meta.",
        "isCorrect": true
      },
      {
        "text": "Porque las computadoras no prestan atención a las órdenes.",
        "isCorrect": false
      },
      {
        "text": "Porque solo existe una sola forma de programar en el mundo.",
        "isCorrect": false
      }
    ],
    "explanation": "Existen múltiples rutas algorítmicas válidas para alcanzar un mismo objetivo."
  },
  {
    "id": "g4_programacion_10",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "Si un programa tiene muchas instrucciones desordenadas e innecesarias, ¿qué conviene hacer?",
    "options": [
      {
        "text": "Limpiar y ordenar la lista para que solo queden las instrucciones indispensables.",
        "isCorrect": true
      },
      {
        "text": "Agregar 50 órdenes más para confundir al robot.",
        "isCorrect": false
      },
      {
        "text": "Dejarlo desordenado para que tarde más tiempo.",
        "isCorrect": false
      }
    ],
    "explanation": "Simplificar y ordenar el programa mejora su claridad, velocidad y mantenimiento."
  },
  {
    "id": "g4_programacion_11",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Qué ocurre si un robot recibe una orden que no sabe realizar porque no fue programada?",
    "options": [
      {
        "text": "No la puede ejecutar y se detiene sin completar la acción.",
        "isCorrect": true
      },
      {
        "text": "La inventa solo con imaginación.",
        "isCorrect": false
      },
      {
        "text": "El robot se rompe en pedacitos.",
        "isCorrect": false
      }
    ],
    "explanation": "Las máquinas solo reconocen el conjunto de órdenes previamente definidas en su sistema."
  },
  {
    "id": "g4_programacion_12",
    "grade": 4,
    "category": "programacion",
    "difficulty": "medio",
    "question": "¿Cómo ayuda la programación a desarrollar el pensamiento lógico?",
    "options": [
      {
        "text": "Nos enseña a ordenar ideas, anticipar resultados y buscar soluciones paso a paso.",
        "isCorrect": true
      },
      {
        "text": "Haciendo que no tengamos que pensar nunca más.",
        "isCorrect": false
      },
      {
        "text": "Obligándonos a memorizar palabras sin sentido.",
        "isCorrect": false
      }
    ],
    "explanation": "Estructurar programas entrena la capacidad de análisis y resolución sistemática."
  },
  {
    "id": "g4_algoritmos_1",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "¿Qué es un algoritmo en informática?",
    "options": [
      {
        "text": "Una secuencia de pasos ordenados y finitos que conducen a la resolución de un problema.",
        "isCorrect": true
      },
      {
        "text": "Una pieza de metal que se pone dentro del teclado.",
        "isCorrect": false
      },
      {
        "text": "Un cable largo que conecta dos pantallas.",
        "isCorrect": false
      }
    ],
    "explanation": "El algoritmo es el diseño metodológico de la solución independiente del soporte."
  },
  {
    "id": "g4_algoritmos_2",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "¿Qué puede pasar si cambiamos el orden de los pasos en un algoritmo?",
    "options": [
      {
        "text": "El resultado se altera y la tarea puede salir mal o quedar incompleta.",
        "isCorrect": true
      },
      {
        "text": "El resultado siempre es el mismo sin importar el orden.",
        "isCorrect": false
      },
      {
        "text": "La computadora arregla el orden automáticamente.",
        "isCorrect": false
      }
    ],
    "explanation": "La alteración de la secuencia destruye las condiciones lógicas de ejecución."
  },
  {
    "id": "g4_algoritmos_3",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Para preparar una taza de chocolatada tenemos este algoritmo: 1. Servir la leche en la taza. 2. Agregar una cucharada de cacao. 3. Revolver con la cuchara. ¿Qué sucede si cambiamos el orden y ponemos el paso 3 antes del paso 1 y del paso 2?",
    "options": [
      {
        "text": "Estaríamos revolviendo con la cuchara en una taza vacía, antes de tener la leche y el cacao servidos.",
        "isCorrect": true
      },
      {
        "text": "La chocolatada queda lista igual de rápido sin necesidad de poner leche.",
        "isCorrect": false
      },
      {
        "text": "El cacao se disuelve automáticamente en el aire antes de tocar la taza.",
        "isCorrect": false
      }
    ],
    "explanation": "El orden de los pasos es indispensable en un algoritmo: no se puede mezclar ingredientes en un vaso antes de haberlos colocado."
  },
  {
    "id": "g4_algoritmos_4",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "En una pista recta de 3 casillas (A - B - C), Bity está en la casilla A y la meta es la C. ¿Cuál de estas secuencias permite llegar a la meta?",
    "options": [
      {
        "text": "Avanzar a la casilla B y luego avanzar a la casilla C.",
        "isCorrect": true
      },
      {
        "text": "Retroceder a la casilla B y quedarse quieto.",
        "isCorrect": false
      },
      {
        "text": "Saltar en la casilla A sin moverse de lugar.",
        "isCorrect": false
      }
    ],
    "explanation": "Desplazarse secuencialmente por las posiciones intermedias conecta el punto inicial con la meta."
  },
  {
    "id": "g4_algoritmos_5",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Para lavarse los dientes en 4 pasos: 1. Poner pasta, 2. Cepillar los dientes, 3. Enjuagarse la boca, 4. Secarse con la toalla. ¿Qué pasaría si el paso 3 se coloca antes del paso 2?",
    "options": [
      {
        "text": "Nos enjuagaríamos la boca antes de cepillar los dientes, por lo que el cepillado no cumpliría su función.",
        "isCorrect": true
      },
      {
        "text": "Los dientes se limpian el doble de rápido.",
        "isCorrect": false
      },
      {
        "text": "No cambia nada, da igual cepillarse antes o después.",
        "isCorrect": false
      }
    ],
    "explanation": "El enjuague retira los restos tras la acción de cepillado; invertirlo anula el proceso."
  },
  {
    "id": "g4_algoritmos_6",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Si comparamos dos algoritmos para armar la mochila: uno revisa cada bolsillo con orden y otro mete cosas al azar, ¿cuál es mejor?",
    "options": [
      {
        "text": "El algoritmo ordenado, porque asegura que no olvidemos ningún elemento importante.",
        "isCorrect": true
      },
      {
        "text": "El algoritmo al azar, porque no requiere pensar.",
        "isCorrect": false
      },
      {
        "text": "Son iguales, da lo mismo olvidar los cuadernos.",
        "isCorrect": false
      }
    ],
    "explanation": "El método ordenado garantiza exhaustividad y previene olvidos."
  },
  {
    "id": "g4_algoritmos_7",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "¿Por qué un algoritmo debe tener un paso de finalización bien definido?",
    "options": [
      {
        "text": "Para que la tarea se dé por terminada en el momento adecuado y no continúe sin rumbo.",
        "isCorrect": true
      },
      {
        "text": "Para que la computadora se apague sola a los 2 minutos.",
        "isCorrect": false
      },
      {
        "text": "Porque los algoritmos nunca deben terminar.",
        "isCorrect": false
      }
    ],
    "explanation": "La condición de parada asegura que el proceso concluya una vez alcanzado el objetivo."
  },
  {
    "id": "g4_algoritmos_8",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "En un algoritmo de rescate, Bity debe: 1. Ubicar la señal de auxilio, 2. Trazar el camino, 3. Acudir al lugar. ¿Qué sucedería si se salta el paso 1?",
    "options": [
      {
        "text": "No sabría hacia dónde dirigirse porque no conoce la ubicación del rescate.",
        "isCorrect": true
      },
      {
        "text": "Llegaría más rápido sin importar dónde esté la señal.",
        "isCorrect": false
      },
      {
        "text": "El rescate se completa solo automáticamente.",
        "isCorrect": false
      }
    ],
    "explanation": "Omitir la etapa de detección impide trazar una trayectoria orientada a la meta."
  },
  {
    "id": "g4_algoritmos_9",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Si un algoritmo tiene un paso repetido que no aporta nada, como «Avanzar 0 pasos», ¿qué conviene hacer?",
    "options": [
      {
        "text": "Eliminar ese paso innecesario para que el algoritmo sea más limpio y directo.",
        "isCorrect": true
      },
      {
        "text": "Dejarlo muchas veces para que el robot se canse.",
        "isCorrect": false
      },
      {
        "text": "Borrar todo el algoritmo entero.",
        "isCorrect": false
      }
    ],
    "explanation": "Depurar instrucciones inocuas optimiza la claridad y el desempeño del algoritmo."
  },
  {
    "id": "g4_algoritmos_10",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Para armar una figura con 3 piezas Lego encastrables: Pieza base, Pieza media y Pieza superior. ¿En qué orden deben colocarse?",
    "options": [
      {
        "text": "1. Pieza base, 2. Pieza media, 3. Pieza superior.",
        "isCorrect": true
      },
      {
        "text": "1. Pieza superior en el aire, 2. Pieza media, 3. Pieza base.",
        "isCorrect": false
      },
      {
        "text": "1. Pieza media, 2. Pieza superior, 3. Pieza base al final.",
        "isCorrect": false
      }
    ],
    "explanation": "El ensamblaje físico progresivo exige asentar la base antes de encastrar los pisos superiores."
  },
  {
    "id": "g4_algoritmos_11",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "¿Por qué los algoritmos se utilizan tanto en la vida cotidiana como en la tecnología?",
    "options": [
      {
        "text": "Porque proporcionan un método claro y seguro para resolver tareas paso a paso en cualquier ámbito.",
        "isCorrect": true
      },
      {
        "text": "Porque solo sirven para jugar en teléfonos.",
        "isCorrect": false
      },
      {
        "text": "Porque impiden que las personas piensen por sí mismas.",
        "isCorrect": false
      }
    ],
    "explanation": "El pensamiento algorítmico es universal: estructura procedimientos en cualquier actividad humana."
  },
  {
    "id": "g4_algoritmos_12",
    "grade": 4,
    "category": "algoritmos",
    "difficulty": "medio",
    "question": "Al terminar de diseñar un algoritmo, ¿cuál es la mejor manera de verificar que es correcto?",
    "options": [
      {
        "text": "Seguir cada paso en orden con atención y comprobar si se llega al resultado deseado.",
        "isCorrect": true
      },
      {
        "text": "No revisarlo y asumir que nunca falla.",
        "isCorrect": false
      },
      {
        "text": "Cambiar todos los pasos antes de probarlo.",
        "isCorrect": false
      }
    ],
    "explanation": "La traza paso a paso valida la solidez lógica de la secuencia diseñada."
  },
  {
    "id": "g4_matematica_1",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity calibra su energía! ¿Cuánto es 21 + 6 − 2?",
    "options": [
      {
        "text": "25",
        "isCorrect": true
      },
      {
        "text": "24",
        "isCorrect": false
      },
      {
        "text": "27",
        "isCorrect": false
      }
    ],
    "explanation": "21 + 6 = 27; luego 27 − 2 = 25."
  },
  {
    "id": "g4_matematica_2",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity ajusta la telemetría! ¿Cuánto es 30 − 5 + 3?",
    "options": [
      {
        "text": "28",
        "isCorrect": true
      },
      {
        "text": "27",
        "isCorrect": false
      },
      {
        "text": "29",
        "isCorrect": false
      }
    ],
    "explanation": "30 − 5 = 25; luego 25 + 3 = 28."
  },
  {
    "id": "g4_matematica_3",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity calcula la ruta espacial! ¿Cuánto es 14 + 8 − 4?",
    "options": [
      {
        "text": "18",
        "isCorrect": true
      },
      {
        "text": "17",
        "isCorrect": false
      },
      {
        "text": "19",
        "isCorrect": false
      }
    ],
    "explanation": "14 + 8 = 22; luego 22 − 4 = 18."
  },
  {
    "id": "g4_matematica_4",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity gestiona la carga de la nave! ¿Cuánto es 25 + 10 − 5?",
    "options": [
      {
        "text": "30",
        "isCorrect": true
      },
      {
        "text": "32",
        "isCorrect": false
      },
      {
        "text": "28",
        "isCorrect": false
      }
    ],
    "explanation": "25 + 10 = 35; luego 35 − 5 = 30."
  },
  {
    "id": "g4_matematica_5",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity mide el consumo de propulsores! ¿Cuánto es 18 − 6 + 4?",
    "options": [
      {
        "text": "16",
        "isCorrect": true
      },
      {
        "text": "15",
        "isCorrect": false
      },
      {
        "text": "17",
        "isCorrect": false
      }
    ],
    "explanation": "18 − 6 = 12; luego 12 + 4 = 16."
  },
  {
    "id": "g4_matematica_6",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity suma y resta energía de vuelo! ¿Cuánto es 32 + 5 − 3?",
    "options": [
      {
        "text": "34",
        "isCorrect": true
      },
      {
        "text": "33",
        "isCorrect": false
      },
      {
        "text": "35",
        "isCorrect": false
      }
    ],
    "explanation": "32 + 5 = 37; luego 37 − 3 = 34."
  },
  {
    "id": "g4_matematica_7",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity reconfigura el generador! ¿Cuánto es 27 − 7 + 6?",
    "options": [
      {
        "text": "26",
        "isCorrect": true
      },
      {
        "text": "25",
        "isCorrect": false
      },
      {
        "text": "27",
        "isCorrect": false
      }
    ],
    "explanation": "27 − 7 = 20; luego 20 + 6 = 26."
  },
  {
    "id": "g4_matematica_8",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity equilibra las baterías auxiliares! ¿Cuánto es 16 + 9 − 5?",
    "options": [
      {
        "text": "20",
        "isCorrect": true
      },
      {
        "text": "19",
        "isCorrect": false
      },
      {
        "text": "21",
        "isCorrect": false
      }
    ],
    "explanation": "16 + 9 = 25; luego 25 − 5 = 20."
  },
  {
    "id": "g4_matematica_9",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity evalúa la altitud de vuelo! ¿Cuánto es 35 − 10 + 5?",
    "options": [
      {
        "text": "30",
        "isCorrect": true
      },
      {
        "text": "29",
        "isCorrect": false
      },
      {
        "text": "31",
        "isCorrect": false
      }
    ],
    "explanation": "35 − 10 = 25; luego 25 + 5 = 30."
  },
  {
    "id": "g4_matematica_10",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity calcula la velocidad de crucero! ¿Cuánto es 20 + 12 − 4?",
    "options": [
      {
        "text": "28",
        "isCorrect": true
      },
      {
        "text": "26",
        "isCorrect": false
      },
      {
        "text": "30",
        "isCorrect": false
      }
    ],
    "explanation": "20 + 12 = 32; luego 32 − 4 = 28."
  },
  {
    "id": "g4_matematica_11",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity calibra el escudo térmico! ¿Cuánto es 40 − 8 + 3?",
    "options": [
      {
        "text": "35",
        "isCorrect": true
      },
      {
        "text": "34",
        "isCorrect": false
      },
      {
        "text": "36",
        "isCorrect": false
      }
    ],
    "explanation": "40 − 8 = 32; luego 32 + 3 = 35."
  },
  {
    "id": "g4_matematica_12",
    "grade": 4,
    "category": "matematica",
    "difficulty": "medio",
    "question": "¡Bity completa la secuencia de energía! ¿Cuánto es 15 + 15 − 6?",
    "options": [
      {
        "text": "24",
        "isCorrect": true
      },
      {
        "text": "23",
        "isCorrect": false
      },
      {
        "text": "25",
        "isCorrect": false
      }
    ],
    "explanation": "15 + 15 = 30; luego 30 − 6 = 24."
  },
  {
    "id": "g5_instrucciones_1",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "¿Cuál es la diferencia principal entre una indicación ambigua y una instrucción precisa en un recorrido?",
    "options": [
      {
        "text": "La indicación ambigua no define cuánto ni hacia dónde («Moverse hacia allá»); la instrucción precisa indica dirección y cantidad exacta («Avanzar 4 casilleros al frente»).",
        "isCorrect": true
      },
      {
        "text": "No existe ninguna diferencia; las computadoras interpretan ambas por igual.",
        "isCorrect": false
      },
      {
        "text": "La indicación ambigua es más corta y por eso siempre funciona mejor.",
        "isCorrect": false
      }
    ],
    "explanation": "La precisión en la magnitud y orientación elimina ambigüedades en la ejecución."
  },
  {
    "id": "g5_instrucciones_2",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "Bity está en una pista recta dividida en casilleros numerados del 1 al 10. Está parado en el casillero 2, mirando hacia adelante. Si recibe la orden «Avanzar 3 casilleros», ¿en qué casillero queda parado?",
    "options": [
      {
        "text": "En el casillero 5 (porque 2 + 3 = 5).",
        "isCorrect": true
      },
      {
        "text": "En el casillero 4 (porque avanzó 2 casilleros).",
        "isCorrect": false
      },
      {
        "text": "En el casillero 6 (porque contó el casillero 2 dos veces).",
        "isCorrect": false
      }
    ],
    "explanation": "Al partir de la posición 2 y desplazarse 3 unidades hacia adelante, se arriba a la posición 5 (2 + 3 = 5)."
  },
  {
    "id": "g5_instrucciones_3",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "En un recorrido con obstáculos, ¿por qué es fundamental indicar tanto la distancia como el sentido de giro?",
    "options": [
      {
        "text": "Porque si solo indicamos el giro sin la distancia, el robot no sabe cuántos pasos debe avanzar en esa nueva dirección.",
        "isCorrect": true
      },
      {
        "text": "Porque a los robots solo les gusta girar y no caminar.",
        "isCorrect": false
      },
      {
        "text": "Porque la distancia se calcula sola sin instrucciones.",
        "isCorrect": false
      }
    ],
    "explanation": "La navegación espacial requiere la definición conjunta de orientación y desplazamiento."
  },
  {
    "id": "g5_instrucciones_4",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "Si una instrucción dice «Avanzar hasta encontrar la línea amarilla», ¿qué condición debe verificar el sensor de Bity en cada paso?",
    "options": [
      {
        "text": "Comprobar si el suelo que pisa es de color amarillo para saber cuándo detenerse.",
        "isCorrect": true
      },
      {
        "text": "Mirar si el cielo tiene estrellas.",
        "isCorrect": false
      },
      {
        "text": "Contar cuántos segundos pasaron desde el inicio.",
        "isCorrect": false
      }
    ],
    "explanation": "La orden establece una condición de parada vinculada a la detección sensorial del color amarillo."
  },
  {
    "id": "g5_instrucciones_5",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "Bity debe recoger 3 gemas en línea recta separadas por 2 casilleros cada una. ¿Qué secuencia de instrucciones describe esa tarea?",
    "options": [
      {
        "text": "Avanzar 2, recoger gema, avanzar 2, recoger gema, avanzar 2, recoger gema.",
        "isCorrect": true
      },
      {
        "text": "Recoger gema 3 veces seguidas sin avanzar ningún casillero.",
        "isCorrect": false
      },
      {
        "text": "Avanzar 6 casilleros y recoger una sola gema.",
        "isCorrect": false
      }
    ],
    "explanation": "Se repite la estructura de desplazamiento de 2 casilleros seguida de la acción de recolección en cada gema."
  },
  {
    "id": "g5_instrucciones_6",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "Si cambiamos una instrucción en medio de una secuencia de 6 pasos, ¿qué consecuencias tiene sobre los pasos siguientes?",
    "options": [
      {
        "text": "Todos los pasos posteriores se ejecutarán desde la nueva posición o dirección que dejó la orden modificada.",
        "isCorrect": true
      },
      {
        "text": "Los pasos posteriores no sufren ningún cambio y llegan al mismo lugar.",
        "isCorrect": false
      },
      {
        "text": "El programa se borra por completo.",
        "isCorrect": false
      }
    ],
    "explanation": "Los movimientos son relativos a la posición y orientación acumulada en los pasos previos."
  },
  {
    "id": "g5_instrucciones_7",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "En un tablero de casilleros numerados del 1 al 10 en línea recta, Bity empieza ubicado en el casillero 1, mirando hacia adelante (hacia el casillero 10). Si le damos las instrucciones: «Paso 1: Avanzar 1 casillero. Paso 2: Avanzar 2 casilleros», ¿en qué casillero termina su recorrido?",
    "options": [
      {
        "text": "En el casillero 4 (porque parte del 1 y avanza un total de 1 + 2 = 3 casilleros; 1 + 3 = 4).",
        "isCorrect": true
      },
      {
        "text": "En el casillero 3 (porque no contó el casillero inicial donde ya estaba parado).",
        "isCorrect": false
      },
      {
        "text": "En el casillero 5 (porque sumó un casillero extra que no estaba en las órdenes).",
        "isCorrect": false
      }
    ],
    "explanation": "Bity inicia en el casillero 1. Con el paso 1 pasa al casillero 2. Con el paso 2 avanza dos casilleros más y llega al casillero 4. La meta alcanzada es exactamente el casillero 4."
  },
  {
    "id": "g5_instrucciones_8",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "¿Qué ocurre si en una secuencia de instrucciones para abordar la nave colocamos «Subir a la cabina» antes de «Caminar hasta la nave»?",
    "options": [
      {
        "text": "La instrucción fallará porque Bity todavía no está cerca de la nave para poder subir a ella.",
        "isCorrect": true
      },
      {
        "text": "La nave vendrá volando a buscar a Bity.",
        "isCorrect": false
      },
      {
        "text": "No ocurre nada, Bity sube igual a la distancia.",
        "isCorrect": false
      }
    ],
    "explanation": "Para interactuar físicamente con un objeto, primero se debe alcanzar su ubicación espacial."
  },
  {
    "id": "g5_instrucciones_9",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "Si Bity está en el casillero 5 de una pista recta y recibe la secuencia: «Retroceder 2 casilleros, Avanzar 4 casilleros», ¿a qué casillero llega?",
    "options": [
      {
        "text": "Al casillero 7 (porque 5 − 2 = 3; luego 3 + 4 = 7).",
        "isCorrect": true
      },
      {
        "text": "Al casillero 9 (porque sumó todos los números sin retroceder).",
        "isCorrect": false
      },
      {
        "text": "Al casillero 3 (porque olvidó el avance final).",
        "isCorrect": false
      }
    ],
    "explanation": "Partiendo de 5: retroceder 2 deja la posición en 3; avanzar 4 traslada la posición final a 7."
  },
  {
    "id": "g5_instrucciones_10",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "¿Por qué una regla sencilla como «Si hay un muro enfrente: girar a la derecha» hace más seguro el recorrido de Bity?",
    "options": [
      {
        "text": "Porque le permite reaccionar a tiempo ante un obstáculo y evitar chocar.",
        "isCorrect": true
      },
      {
        "text": "Porque hace que el robot camine más lento sin motivo.",
        "isCorrect": false
      },
      {
        "text": "Porque las paredes desaparecen al ver girar al robot.",
        "isCorrect": false
      }
    ],
    "explanation": "Evaluar el entorno antes de avanzar previene colisiones e interrupciones en la trayectoria."
  },
  {
    "id": "g5_instrucciones_11",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "Para que Bity avance 2 pasos hacia un objeto, lo recoja y regrese exactamente al punto de partida, ¿cuál es la secuencia correcta?",
    "options": [
      {
        "text": "1. Avanzar 2 pasos. 2. Agarrar el objeto. 3. Girar 180° (media vuelta). 4. Avanzar 2 pasos.",
        "isCorrect": true
      },
      {
        "text": "1. Avanzar 2 pasos. 2. Girar. 3. Irse sin agarrar el objeto.",
        "isCorrect": false
      },
      {
        "text": "1. Agarrar el objeto a la distancia. 2. Avanzar 4 pasos.",
        "isCorrect": false
      }
    ],
    "explanation": "El retorno exacto requiere invertir la orientación (180°) y desandar la misma distancia previamente recorrida."
  },
  {
    "id": "g5_instrucciones_12",
    "grade": 5,
    "category": "instrucciones",
    "difficulty": "avanzado",
    "question": "Si una orden dice «Saltar a la derecha», ¿qué dos movimientos combinados está realizando Bity?",
    "options": [
      {
        "text": "Un movimiento vertical de elevación hacia arriba y un desplazamiento horizontal hacia su derecha.",
        "isCorrect": true
      },
      {
        "text": "Dos saltos en el mismo lugar hacia abajo.",
        "isCorrect": false
      },
      {
        "text": "Un retroceso hacia la izquierda.",
        "isCorrect": false
      }
    ],
    "explanation": "El salto diagonal combina impulso vertical en Y con desplazamiento horizontal en X."
  },
  {
    "id": "g5_programacion_1",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "¿Qué es lo más importante que hace un programador antes de escribir las instrucciones de un programa?",
    "options": [
      {
        "text": "Analizar el problema con detenimiento y planificar en orden los pasos de la solución.",
        "isCorrect": true
      },
      {
        "text": "Colocar instrucciones al azar para ver qué pasa.",
        "isCorrect": false
      },
      {
        "text": "Apagar la computadora y esperar que se resuelva solo.",
        "isCorrect": false
      }
    ],
    "explanation": "La etapa de análisis y diseño previo es crucial para construir soluciones sólidas y correctas."
  },
  {
    "id": "g5_programacion_2",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "Si dos programas logran que Bity complete el mismo nivel, pero el Programa A usa 6 instrucciones y el Programa B usa 20 instrucciones innecesarias, ¿cuál preferimos y por qué?",
    "options": [
      {
        "text": "El Programa A, porque es más claro, directo y no desperdicia pasos ni energía.",
        "isCorrect": true
      },
      {
        "text": "El Programa B, porque mientras más órdenes tenga un programa, más inteligente es.",
        "isCorrect": false
      },
      {
        "text": "Cualquiera, no existe ninguna diferencia entre usar 6 o 20 instrucciones.",
        "isCorrect": false
      }
    ],
    "explanation": "La claridad y la economía de instrucciones reducen puntos de falla y optimizan recursos."
  },
  {
    "id": "g5_programacion_3",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "¿Qué significa que un programa tenga un error de lógica en sus instrucciones?",
    "options": [
      {
        "text": "Que las instrucciones se ejecutan, pero el resultado final no es el que esperábamos para resolver la tarea.",
        "isCorrect": true
      },
      {
        "text": "Que la computadora se prendió fuego.",
        "isCorrect": false
      },
      {
        "text": "Que el monitor se quedó sin batería.",
        "isCorrect": false
      }
    ],
    "explanation": "Un error lógico ocurre cuando la secuencia de órdenes es válida sintácticamente pero no cumple el objetivo deseado."
  },
  {
    "id": "g5_programacion_4",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "Si un programa debe hacer que Bity recoja 3 repuestos y luego active el cohete, ¿cuál es el requisito previo para activar el cohete?",
    "options": [
      {
        "text": "Haber completado previamente la recolección de los 3 repuestos.",
        "isCorrect": true
      },
      {
        "text": "Activar el cohete antes de buscar los repuestos.",
        "isCorrect": false
      },
      {
        "text": "Juntar solo 1 repuesto y dejar los otros 2.",
        "isCorrect": false
      }
    ],
    "explanation": "La condición de activación exige la satisfacción íntegra de las premisas anteriores."
  },
  {
    "id": "g5_programacion_5",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "¿Por qué decimos que la programación es una herramienta para resolver problemas?",
    "options": [
      {
        "text": "Porque nos permite diseñar soluciones paso a paso que las computadoras pueden ejecutar para ayudarnos.",
        "isCorrect": true
      },
      {
        "text": "Porque hace que las tareas se completen solas sin que nadie haga nada.",
        "isCorrect": false
      },
      {
        "text": "Porque solo sirve para romper computadoras.",
        "isCorrect": false
      }
    ],
    "explanation": "La programación traduce estrategias humanas de resolución en secuencias de acciones automatizables."
  },
  {
    "id": "g5_programacion_6",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "Si probamos nuestro programa y Bity gira hacia el lado opuesto al cohete, ¿cómo razonamos para solucionarlo?",
    "options": [
      {
        "text": "Identificamos la instrucción de giro que causó el desvío y la cambiamos por el giro correcto.",
        "isCorrect": true
      },
      {
        "text": "Dejamos el programa igual y esperamos que el cohete se mueva hacia Bity.",
        "isCorrect": false
      },
      {
        "text": "Borramos todo el juego y no intentamos corregirlo.",
        "isCorrect": false
      }
    ],
    "explanation": "El análisis crítico localiza la orden divergente y aplica el ajuste puntual requerido."
  },
  {
    "id": "g5_programacion_7",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "¿Qué hace que un programa sea fácil de comprender y modificar en el futuro?",
    "options": [
      {
        "text": "Que sus instrucciones estén ordenadas de forma clara y sin pasos confusos ni sobrantes.",
        "isCorrect": true
      },
      {
        "text": "Que use órdenes mezcladas al azar sin ningún orden.",
        "isCorrect": false
      },
      {
        "text": "Que no tenga ningún paso y esté en blanco.",
        "isCorrect": false
      }
    ],
    "explanation": "La claridad estructural y la modularidad facilitan la lectura y el mantenimiento del software."
  },
  {
    "id": "g5_programacion_8",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "Al programar el despegue de la nave de Bity, ¿qué instrucciones deben cumplirse en orden?",
    "options": [
      {
        "text": "1. Subir Bity a la cabina. 2. Cerrar la compuerta. 3. Encender los propulsores.",
        "isCorrect": true
      },
      {
        "text": "1. Encender los propulsores. 2. Subir a la cabina en pleno vuelo. 3. Cerrar la compuerta.",
        "isCorrect": false
      },
      {
        "text": "1. Cerrar la compuerta con Bity afuera. 2. Despegar.",
        "isCorrect": false
      }
    ],
    "explanation": "La secuencia lógica de embarque y despegue exige que el piloto aborde y cierre la nave antes de la propulsión."
  },
  {
    "id": "g5_programacion_9",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "¿Por qué las computadoras solo funcionan con instrucciones lógicas y no con deseos o magia?",
    "options": [
      {
        "text": "Porque son máquinas creadas para procesar órdenes precisas dadas por seres humanos.",
        "isCorrect": true
      },
      {
        "text": "Porque las computadoras adivinan lo que queremos sin necesidad de instrucciones.",
        "isCorrect": false
      },
      {
        "text": "Porque las computadoras inventan sus propias reglas al encenderse.",
        "isCorrect": false
      }
    ],
    "explanation": "El funcionamiento computacional se basa exclusivamente en la lógica electrónica y el código programado."
  },
  {
    "id": "g5_programacion_10",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "Si queremos que Bity avise cuando llega a la meta, ¿qué instrucción agregamos al final del programa?",
    "options": [
      {
        "text": "Una instrucción para mostrar el mensaje «¡Misión cumplida!».",
        "isCorrect": true
      },
      {
        "text": "Una instrucción de retroceder 100 pasos.",
        "isCorrect": false
      },
      {
        "text": "Una orden de apagar la computadora sin avisar nada.",
        "isCorrect": false
      }
    ],
    "explanation": "Un mensaje de retroalimentación en el paso terminal confirma el cumplimiento exitoso del objetivo."
  },
  {
    "id": "g5_programacion_11",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "¿Qué aprendemos cuando comparamos nuestra solución programada con la de un compañero?",
    "options": [
      {
        "text": "Que un mismo problema puede resolverse con distintas combinaciones válidas de instrucciones lógicas.",
        "isCorrect": true
      },
      {
        "text": "Que solo existe una única forma correcta de programar en el mundo.",
        "isCorrect": false
      },
      {
        "text": "Que comparar soluciones no sirve para nada.",
        "isCorrect": false
      }
    ],
    "explanation": "El intercambio entre pares enriquece la perspectiva y demuestra la pluralidad de caminos algorítmicos válidos."
  },
  {
    "id": "g5_programacion_12",
    "grade": 5,
    "category": "programacion",
    "difficulty": "avanzado",
    "question": "En conclusión, ¿qué significa aprender a programar en la escuela primaria?",
    "options": [
      {
        "text": "Aprender a pensar de manera lógica, ordenada y creativa para resolver desafíos con la tecnología.",
        "isCorrect": true
      },
      {
        "text": "Memorizar códigos difíciles sin entender qué hacen.",
        "isCorrect": false
      },
      {
        "text": "Convertirse en un robot que no habla con nadie.",
        "isCorrect": false
      }
    ],
    "explanation": "La programación escolar desarrolla habilidades cognitivas fundamentales: lógica, orden y creatividad."
  },
  {
    "id": "g5_algoritmos_1",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "¿Qué diferencia a un buen algoritmo de una simple lista de ideas desordenadas?",
    "options": [
      {
        "text": "Que el algoritmo tiene un orden estricto de pasos orientados a lograr un objetivo concreto.",
        "isCorrect": true
      },
      {
        "text": "Que el algoritmo no tiene ningún orden ni principio ni fin.",
        "isCorrect": false
      },
      {
        "text": "Que una lista de ideas siempre resuelve los problemas automáticamente.",
        "isCorrect": false
      }
    ],
    "explanation": "La estructura secuencial y el propósito definido diferencian al algoritmo del desorden."
  },
  {
    "id": "g5_algoritmos_2",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "Si dos algoritmos para reparar el cohete de Bity llegan al mismo resultado, pero uno requiere 5 pasos y el otro 15 pasos con rodeos, ¿por qué elegimos el de 5 pasos?",
    "options": [
      {
        "text": "Porque es más eficiente, ahorra tiempo y batería, y es más fácil de verificar.",
        "isCorrect": true
      },
      {
        "text": "Porque a las computadoras no les gusta trabajar.",
        "isCorrect": false
      },
      {
        "text": "Porque los cohetes solo aceptan números menores a 6.",
        "isCorrect": false
      }
    ],
    "explanation": "Un menor número de pasos optimiza recursos y reduce puntos potenciales de falla."
  },
  {
    "id": "g5_algoritmos_3",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "Bity sigue este algoritmo: 1. Caminar 4 pasos, 2. Si la puerta está con llave: usar la llave, 3. Entrar. ¿Qué sucede si la puerta está cerrada con llave pero Bity no tiene la llave?",
    "options": [
      {
        "text": "El algoritmo no puede continuar en el paso 2 porque falta el elemento necesario para abrir la puerta.",
        "isCorrect": true
      },
      {
        "text": "Bity derriba la pared con los ojos.",
        "isCorrect": false
      },
      {
        "text": "La puerta se abre sola desde el espacio.",
        "isCorrect": false
      }
    ],
    "explanation": "Las dependencias insatisfechas interrumpen la progresión normal del algoritmo."
  },
  {
    "id": "g5_algoritmos_4",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "Para ordenar 3 cajas por tamaño de menor a mayor: ¿qué procedimiento realiza un algoritmo de ordenamiento simple?",
    "options": [
      {
        "text": "Compara las cajas de a dos y va colocando la más pequeña adelante hasta que queden ordenadas.",
        "isCorrect": true
      },
      {
        "text": "Tira todas las cajas al aire esperando que caigan ordenadas solas.",
        "isCorrect": false
      },
      {
        "text": "Pinta todas las cajas del mismo color para no mirar el tamaño.",
        "isCorrect": false
      }
    ],
    "explanation": "La comparación sucesiva de a pares es la base metódica para ordenar elementos de forma determinista."
  },
  {
    "id": "g5_algoritmos_5",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "¿Por qué un algoritmo debe tener una cantidad limitada de pasos que terminen en algún momento?",
    "options": [
      {
        "text": "Porque si nunca terminara, jamás llegaría a resolver el problema ni a mostrar el resultado final.",
        "isCorrect": true
      },
      {
        "text": "Porque a la computadora se le gasta la memoria a los dos minutos.",
        "isCorrect": false
      },
      {
        "text": "Porque los algoritmos solo duran 10 segundos.",
        "isCorrect": false
      }
    ],
    "explanation": "La condición de finitud es indispensable: un algoritmo debe culminar en un tiempo determinado."
  },
  {
    "id": "g5_algoritmos_6",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "En un algoritmo para cruzar un arroyo sobre 3 piedras: Piedra 1, Piedra 2, Piedra 3. Si la Piedra 2 está resbalosa o rota, ¿qué debe prever el algoritmo?",
    "options": [
      {
        "text": "Un paso alternativo para cruzar por otra piedra segura contigua.",
        "isCorrect": true
      },
      {
        "text": "Pisar la piedra rota de todas formas aunque caiga al agua.",
        "isCorrect": false
      },
      {
        "text": "Quedarse en la orilla sin intentar cruzar nunca más.",
        "isCorrect": false
      }
    ],
    "explanation": "Los algoritmos robustos prevén rutas de contingencia ante obstáculos en el camino."
  },
  {
    "id": "g5_algoritmos_7",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "¿Qué significa que un algoritmo sea reproducible?",
    "options": [
      {
        "text": "Que si cualquier persona o computadora sigue exactamente los mismos pasos, obtendrá siempre el mismo resultado.",
        "isCorrect": true
      },
      {
        "text": "Que se puede escuchar con auriculares como una canción.",
        "isCorrect": false
      },
      {
        "text": "Que cambia de respuesta cada vez que se usa.",
        "isCorrect": false
      }
    ],
    "explanation": "La reproducibilidad garantiza consistencia universal en la ejecución de los pasos."
  },
  {
    "id": "g5_algoritmos_8",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "Si un algoritmo tiene como meta «Apagar el motor de Bity», ¿cuál debe ser su última instrucción?",
    "options": [
      {
        "text": "Cortar el suministro de energía del motor para que se detenga.",
        "isCorrect": true
      },
      {
        "text": "Acelerar al máximo para ver si explota.",
        "isCorrect": false
      },
      {
        "text": "Encender las luces de baile.",
        "isCorrect": false
      }
    ],
    "explanation": "La orden de corte de alimentación cumple directamente con el objetivo establecido."
  },
  {
    "id": "g5_algoritmos_9",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "¿Cómo ayuda el pensamiento algorítmico a resolver problemas en la vida real?",
    "options": [
      {
        "text": "Nos ayuda a dividir un problema complejo en pasos más pequeños y ordenados para resolverlos uno por uno.",
        "isCorrect": true
      },
      {
        "text": "Hace que todos los problemas desaparezcan sin hacer nada.",
        "isCorrect": false
      },
      {
        "text": "Solo sirve para usar calculadoras.",
        "isCorrect": false
      }
    ],
    "explanation": "Desmenuzar la complejidad en pasos sucesivos facilita encontrar soluciones factibles."
  },
  {
    "id": "g5_algoritmos_10",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "Si comparamos el algoritmo para lavarse las manos con el de armar una carpa de campamento, ¿qué tienen en común?",
    "options": [
      {
        "text": "Ambos son secuencias ordenadas de pasos que deben seguirse para cumplir un objetivo con éxito.",
        "isCorrect": true
      },
      {
        "text": "Los dos usan jabón y toalla.",
        "isCorrect": false
      },
      {
        "text": "Ninguno tiene pasos ni orden.",
        "isCorrect": false
      }
    ],
    "explanation": "Aunque los ámbitos difieran, la estructura lógica de pasos orientados a una meta es común."
  },
  {
    "id": "g5_algoritmos_11",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "Si probamos un algoritmo para que Bity alcance una batería y vemos que el robot choca contra una pared en el tercer paso, ¿cómo debemos actuar para corregirlo?",
    "options": [
      {
        "text": "Revisamos los pasos de la secuencia uno por uno, identificamos cuál instrucción estuvo equivocada y la cambiamos por el camino correcto.",
        "isCorrect": true
      },
      {
        "text": "Borramos todo el juego y asumimos que la computadora ya no sirve.",
        "isCorrect": false
      },
      {
        "text": "Dejamos las instrucciones iguales y esperamos que la pared se mueva sola.",
        "isCorrect": false
      }
    ],
    "explanation": "Cuando un algoritmo no da el resultado esperado, debemos revisar las instrucciones paso a paso con tranquilidad, encontrar el error y corregirlo."
  },
  {
    "id": "g5_algoritmos_12",
    "grade": 5,
    "category": "algoritmos",
    "difficulty": "avanzado",
    "question": "En conclusión, dominar las instrucciones, los programas y los algoritmos nos permite:",
    "options": [
      {
        "text": "Ser creadores de tecnología capaces de indicarle a las máquinas cómo ayudarnos a resolver problemas.",
        "isCorrect": true
      },
      {
        "text": "Ser solo usuarios que miran pantallas sin saber cómo funcionan las cosas por dentro.",
        "isCorrect": false
      },
      {
        "text": "Adivinar el futuro con computadoras mágicas.",
        "isCorrect": false
      }
    ],
    "explanation": "Comprender la lógica computacional nos empodera como constructores creativos de soluciones."
  },
  {
    "id": "g5_matematica_1",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity calibra la computadora de vuelo! ¿Cuánto es 55 + 12 − 6?",
    "options": [
      {
        "text": "61",
        "isCorrect": true
      },
      {
        "text": "59",
        "isCorrect": false
      },
      {
        "text": "63",
        "isCorrect": false
      }
    ],
    "explanation": "55 + 12 = 67; luego 67 − 6 = 61."
  },
  {
    "id": "g5_matematica_2",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity sincroniza los propulsores principales! ¿Cuánto es 40 + 15 − 5?",
    "options": [
      {
        "text": "50",
        "isCorrect": true
      },
      {
        "text": "48",
        "isCorrect": false
      },
      {
        "text": "52",
        "isCorrect": false
      }
    ],
    "explanation": "40 + 15 = 55; luego 55 − 5 = 50."
  },
  {
    "id": "g5_matematica_3",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity calcula la telemetría orbital! ¿Cuánto es 68 − 10 + 4?",
    "options": [
      {
        "text": "62",
        "isCorrect": true
      },
      {
        "text": "60",
        "isCorrect": false
      },
      {
        "text": "64",
        "isCorrect": false
      }
    ],
    "explanation": "68 − 10 = 58; luego 58 + 4 = 62."
  },
  {
    "id": "g5_matematica_4",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity optimiza la energía del reactor! ¿Cuánto es 50 + 25 − 15?",
    "options": [
      {
        "text": "60",
        "isCorrect": true
      },
      {
        "text": "58",
        "isCorrect": false
      },
      {
        "text": "62",
        "isCorrect": false
      }
    ],
    "explanation": "50 + 25 = 75; luego 75 − 15 = 60."
  },
  {
    "id": "g5_matematica_5",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity reconfigura el campo de fuerza! ¿Cuánto es 72 − 20 + 8?",
    "options": [
      {
        "text": "60",
        "isCorrect": true
      },
      {
        "text": "59",
        "isCorrect": false
      },
      {
        "text": "62",
        "isCorrect": false
      }
    ],
    "explanation": "72 − 20 = 52; luego 52 + 8 = 60."
  },
  {
    "id": "g5_matematica_6",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity calcula el empuje para el despegue! ¿Cuánto es 45 + 18 − 10?",
    "options": [
      {
        "text": "53",
        "isCorrect": true
      },
      {
        "text": "51",
        "isCorrect": false
      },
      {
        "text": "55",
        "isCorrect": false
      }
    ],
    "explanation": "45 + 18 = 63; luego 63 − 10 = 53."
  },
  {
    "id": "g5_matematica_7",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity estabiliza el generador de gravedad! ¿Cuánto es 60 − 25 + 15?",
    "options": [
      {
        "text": "50",
        "isCorrect": true
      },
      {
        "text": "48",
        "isCorrect": false
      },
      {
        "text": "52",
        "isCorrect": false
      }
    ],
    "explanation": "60 − 25 = 35; luego 35 + 15 = 50."
  },
  {
    "id": "g5_matematica_8",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity calibra la navegación estelar! ¿Cuánto es 80 − 30 + 12?",
    "options": [
      {
        "text": "62",
        "isCorrect": true
      },
      {
        "text": "61",
        "isCorrect": false
      },
      {
        "text": "64",
        "isCorrect": false
      }
    ],
    "explanation": "80 − 30 = 50; luego 50 + 12 = 62."
  },
  {
    "id": "g5_matematica_9",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity suma la reserva de celdas cuánticas! ¿Cuánto es 54 + 16 − 8?",
    "options": [
      {
        "text": "62",
        "isCorrect": true
      },
      {
        "text": "60",
        "isCorrect": false
      },
      {
        "text": "63",
        "isCorrect": false
      }
    ],
    "explanation": "54 + 16 = 70; luego 70 − 8 = 62."
  },
  {
    "id": "g5_matematica_10",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity compensa el consumo de navegación! ¿Cuánto es 65 − 15 + 20?",
    "options": [
      {
        "text": "70",
        "isCorrect": true
      },
      {
        "text": "68",
        "isCorrect": false
      },
      {
        "text": "72",
        "isCorrect": false
      }
    ],
    "explanation": "65 − 15 = 50; luego 50 + 20 = 70."
  },
  {
    "id": "g5_matematica_11",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity afina los sensores del radar! ¿Cuánto es 38 + 22 − 10?",
    "options": [
      {
        "text": "50",
        "isCorrect": true
      },
      {
        "text": "49",
        "isCorrect": false
      },
      {
        "text": "52",
        "isCorrect": false
      }
    ],
    "explanation": "38 + 22 = 60; luego 60 − 10 = 50."
  },
  {
    "id": "g5_matematica_12",
    "grade": 5,
    "category": "matematica",
    "difficulty": "avanzado",
    "question": "¡Bity programa la velocidad de escape! ¿Cuánto es 75 − 25 + 14?",
    "options": [
      {
        "text": "64",
        "isCorrect": true
      },
      {
        "text": "62",
        "isCorrect": false
      },
      {
        "text": "66",
        "isCorrect": false
      }
    ],
    "explanation": "75 − 25 = 50; luego 50 + 14 = 64."
  }
];

// =========================================================================
// BANCO PROGRESIVO DE REPETICIONES: EL BOSQUE MISTERIOSO vs AVENTURA EN LA PLAYA
// Categorías independientes para garantizar variedad y sin superposiciones.
// =========================================================================
const BOSQUE_REPETICIONES_TEMPLATES = [
  {
    key: 'bosque_p1',
    minGrade: 1,
    difficulty: 'facil',
    codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA',
    question: '¿Qué hace este código?',
    options: [
      { text: 'Bity se mueve hacia la derecha tres veces.', isCorrect: true },
      { text: 'Bity se mueve hacia arriba tres veces.', isCorrect: false },
      { text: 'Bity se mueve hacia abajo tres veces.', isCorrect: false }
    ],
    explanation: 'REPETIR 3 VECES ejecuta MOVER HACIA LA DERECHA tres veces seguidas.'
  },
  {
    key: 'bosque_p2',
    minGrade: 1,
    difficulty: 'facil',
    codeSnippet: 'REPETIR 4 VECES:\n  - PINTAR ROJO\n  - MOVER HACIA LA DERECHA',
    question: '¿Qué sucede cuando se ejecuta este código?',
    options: [
      { text: 'Bity pinta una casilla de rojo y avanza a la derecha cuatro veces.', isCorrect: true },
      { text: 'Bity se mueve a la derecha cuatro veces y pinta solo la última casilla.', isCorrect: false },
      { text: 'Bity pinta de negro cuatro casillas hacia arriba.', isCorrect: false }
    ],
    explanation: 'En cada vuelta del ciclo, Bity primero pinta de rojo la casilla actual y luego avanza hacia la derecha.'
  },
  {
    key: 'bosque_p3',
    minGrade: 1,
    difficulty: 'medio',
    codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA ABAJO\n  - MOVER HACIA LA DERECHA',
    question: '¿Cuántas veces se ejecuta MOVER HACIA ABAJO?',
    options: [
      { text: '3 veces.', isCorrect: true },
      { text: '1 vez.', isCorrect: false },
      { text: '6 veces.', isCorrect: false }
    ],
    explanation: 'Todo bloque que está dentro de REPETIR 3 VECES se ejecuta 3 veces en orden.'
  },
  {
    key: 'bosque_p4',
    minGrade: 1,
    difficulty: 'medio',
    codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n\n→ CAMBIAR A:\nREPETIR 5 VECES:\n  - MOVER HACIA LA DERECHA',
    question: '¿Qué sucedería si cambiamos REPETIR 3 VECES por REPETIR 5 VECES?',
    options: [
      { text: 'Bity avanzará 5 casillas hacia la derecha en lugar de 3.', isCorrect: true },
      { text: 'Bity retrocederá 2 casillas hacia la izquierda.', isCorrect: false },
      { text: 'Bity avanzará exactamente la misma distancia de 3 casillas.', isCorrect: false }
    ],
    explanation: 'El número del bloque REPETIR indica la cantidad exacta de repeticiones: al cambiar 3 por 5, avanza 5 veces.'
  },
  {
    key: 'bosque_p5',
    minGrade: 1,
    difficulty: 'facil',
    codeSnippet: 'REPETIR 2 VECES:\n  - MOVER HACIA ARRIBA\n  - AGARRAR OBSEQUIO',
    question: 'Si hay un regalo arriba y otro más arriba, ¿cuántos regalos junta Bity?',
    options: [
      { text: '2 regalos.', isCorrect: true },
      { text: '1 regalo.', isCorrect: false },
      { text: '4 regalos.', isCorrect: false }
    ],
    explanation: 'El bloque se repite 2 veces y en cada vuelta sube una casilla y agarra un obsequio.'
  },
  {
    key: 'bosque_p6',
    minGrade: 1,
    difficulty: 'medio',
    codeSnippet: 'MOVER HACIA LA DERECHA\nREPETIR 4 VECES:\n  - PINTAR NEGRO\n  - MOVER HACIA ABAJO',
    question: '¿Cuál instrucción se ejecuta una sola vez al principio?',
    options: [
      { text: 'MOVER HACIA LA DERECHA.', isCorrect: true },
      { text: 'PINTAR NEGRO.', isCorrect: false },
      { text: 'MOVER HACIA ABAJO.', isCorrect: false }
    ],
    explanation: 'MOVER HACIA LA DERECHA está fuera del bloque REPETIR, por eso se ejecuta 1 sola vez.'
  },
  {
    key: 'bosque_p7',
    minGrade: 2,
    difficulty: 'avanzado',
    codeSnippet: 'REPETIR 2 VECES:\n  - REPETIR 3 VECES:\n      - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
    question: '¿Cuántas veces en total se mueve Bity hacia la derecha con esta repetición anidada?',
    options: [
      { text: '6 veces en total (2 × 3).', isCorrect: true },
      { text: '5 veces en total (2 + 3).', isCorrect: false },
      { text: '3 veces en total.', isCorrect: false }
    ],
    explanation: 'El ciclo exterior se ejecuta 2 veces y en cada vuelta ejecuta 3 pasos a la derecha: 2 × 3 = 6.'
  },
  {
    key: 'bosque_p8',
    minGrade: 1,
    difficulty: 'avanzado',
    codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n  - PINTAR ROJO\n  - MOVER HACIA ARRIBA\n  - PINTAR NEGRO',
    question: '¿Qué patrón dibuja Bity en el bosque al ejecutar este código?',
    options: [
      { text: 'Una escalera subiendo que alterna rojo y negro.', isCorrect: true },
      { text: 'Una línea recta vertical de color rojo.', isCorrect: false },
      { text: 'Un cuadrado cerrado solo de color negro.', isCorrect: false }
    ],
    explanation: 'En cada repetición avanza a la derecha, pinta rojo, sube y pinta negro, formando 3 escalones alternados.'
  },
  {
    key: 'bosque_p9',
    minGrade: 3,
    difficulty: 'avanzado',
    codeSnippet: 'REPETIR 4 VECES:\n  - REPETIR 2 VECES:\n      - PINTAR ROJO\n      - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
    question: '¿Cuántas casillas rojas habrá pintado Bity al finalizar?',
    options: [
      { text: '8 casillas rojas.', isCorrect: true },
      { text: '4 casillas rojas.', isCorrect: false },
      { text: '6 casillas rojas.', isCorrect: false }
    ],
    explanation: 'El ciclo interno pinta 2 casillas por fila, y el externo lo repite 4 filas: 4 × 2 = 8.'
  },
  {
    key: 'bosque_p10',
    minGrade: 1,
    difficulty: 'avanzado',
    codeSnippet: 'REPETIR 5 VECES:\n  - MOVER HACIA LA IZQUIERDA\nREPETIR 2 VECES:\n  - AGARRAR OBSEQUIO',
    question: 'Si Bity está sobre un camino recto con un solo regalo al final, ¿qué ocurre al llegar?',
    options: [
      { text: 'Agarra el regalo una vez; en el segundo intento ya no queda ninguno.', isCorrect: true },
      { text: 'El mismo regalo se duplica mágicamente dos veces.', isCorrect: false },
      { text: 'Bity retrocede cinco casillas hacia la derecha.', isCorrect: false }
    ],
    explanation: 'Un obsequio solo puede recogerse una vez cuando Bity está sobre su casilla.'
  }
];

const PLAYA_REPETICIONES_TEMPLATES = [
  {
    key: 'playa_p1',
    minGrade: 1,
    difficulty: 'facil',
    codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA LA IZQUIERDA',
    question: 'En la arena, ¿para qué sirve usar REPETIR 4 VECES en lugar de escribir cuatro veces la misma orden?',
    options: [
      { text: 'Para lograr el mismo movimiento con un programa más corto y ordenado.', isCorrect: true },
      { text: 'Para hacer que Bity salte por encima del océano.', isCorrect: false },
      { text: 'Para borrar todas las instrucciones anteriores.', isCorrect: false }
    ],
    explanation: 'El bloque REPETIR evita escribir varias veces la misma instrucción y vuelve el algoritmo más claro.'
  },
  {
    key: 'playa_p2',
    minGrade: 1,
    difficulty: 'facil',
    codeSnippet: 'REPETIR 5 VECES:\n  - PINTAR NEGRO\n  - MOVER HACIA LA DERECHA',
    question: '¿Cuántas casillas de la playa quedan pintadas de negro?',
    options: [
      { text: '5 casillas.', isCorrect: true },
      { text: '10 casillas.', isCorrect: false },
      { text: '1 casilla.', isCorrect: false }
    ],
    explanation: 'Como el ciclo se repite 5 veces y pinta 1 casilla distinta en cada paso, quedan 5 casillas negras.'
  },
  {
    key: 'playa_p3',
    minGrade: 1,
    difficulty: 'facil',
    codeSnippet: 'REPETIR 0 VECES:\n  - MOVER HACIA LA DERECHA\nMOVER HACIA ARRIBA',
    question: 'Si el bloque REPETIR tiene el número 0, ¿qué hace Bity?',
    options: [
      { text: 'No se mueve a la derecha y solo sube 1 casilla.', isCorrect: true },
      { text: 'Se detiene para siempre por un error grave.', isCorrect: false },
      { text: 'Se mueve hacia la derecha sin parar.', isCorrect: false }
    ],
    explanation: 'REPETIR 0 VECES no ejecuta su interior ni genera error; el programa sigue con la instrucción siguiente.'
  },
  {
    key: 'playa_p4',
    minGrade: 1,
    difficulty: 'medio',
    codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO\n  - PINTAR ROJO',
    question: '¿En qué dirección avanza Bity con este ciclo en la orilla?',
    options: [
      { text: 'En diagonal descendente (derecha y abajo), pintando cada parada de rojo.', isCorrect: true },
      { text: 'En línea recta hacia la izquierda.', isCorrect: false },
      { text: 'Solo hacia arriba sin pintar ninguna casilla.', isCorrect: false }
    ],
    explanation: 'Combinar derecha y abajo dentro de REPETIR crea una escalera descendente hacia la derecha.'
  },
  {
    key: 'playa_p5',
    minGrade: 1,
    difficulty: 'medio',
    codeSnippet: 'MOVER HACIA LA DERECHA\nAGARRAR REGALO\nMOVER HACIA LA DERECHA\nAGARRAR REGALO\nMOVER HACIA LA DERECHA\nAGARRAR REGALO',
    question: '¿Cómo podés resumir este algoritmo usando el bloque REPETIR?',
    options: [
      { text: 'REPETIR 3 VECES: MOVER HACIA LA DERECHA y AGARRAR REGALO.', isCorrect: true },
      { text: 'REPETIR 6 VECES: MOVER HACIA ARRIBA.', isCorrect: false },
      { text: 'REPETIR 2 VECES: PINTAR ROJO y AGARRAR REGALO.', isCorrect: false }
    ],
    explanation: 'El par (MOVER HACIA LA DERECHA + AGARRAR REGALO) se repite exactamente 3 veces.'
  },
  {
    key: 'playa_p6',
    minGrade: 1,
    difficulty: 'medio',
    codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA LA DERECHA\n  - PINTAR ROJO\n  - PINTAR NEGRO',
    question: 'Si Bity ejecuta PINTAR ROJO y enseguida PINTAR NEGRO en la misma casilla, ¿de qué color queda?',
    options: [
      { text: 'De color negro, porque fue la última pintura aplicada.', isCorrect: true },
      { text: 'De color rojo para siempre.', isCorrect: false },
      { text: 'Sin color, vuelve a ser arena.', isCorrect: false }
    ],
    explanation: 'Al volver a pintar una casilla, permanece el color de la última instrucción de pintura ejecutada.'
  },
  {
    key: 'playa_p7',
    minGrade: 2,
    difficulty: 'avanzado',
    codeSnippet: 'REPETIR 3 VECES:\n  - REPETIR 2 VECES:\n      - MOVER HACIA ARRIBA\n  - MOVER HACIA LA DERECHA',
    question: '¿Cuántos pasos hacia ARRIBA y cuántos hacia la DERECHA da Bity en total?',
    options: [
      { text: '6 pasos hacia arriba y 3 pasos hacia la derecha.', isCorrect: true },
      { text: '3 pasos hacia arriba y 6 pasos hacia la derecha.', isCorrect: false },
      { text: '2 pasos hacia arriba y 1 paso hacia la derecha.', isCorrect: false }
    ],
    explanation: 'En cada una de las 3 vueltas externas sube 2 veces (3 × 2 = 6) y va 1 vez a la derecha (3 × 1 = 3).'
  },
  {
    key: 'playa_p8',
    minGrade: 1,
    difficulty: 'avanzado',
    codeSnippet: 'REPETIR 2 VECES:\n  - MOVER HACIA LA DERECHA\n  - PINTAR NEGRO\nREPETIR 2 VECES:\n  - MOVER HACIA ABAJO\n  - PINTAR ROJO',
    question: '¿Cuántas casillas pintadas quedan en total cuando termina todo el programa?',
    options: [
      { text: '4 casillas: 2 negras y 2 rojas.', isCorrect: true },
      { text: '2 casillas: 1 negra y 1 roja.', isCorrect: false },
      { text: '8 casillas todas rojas.', isCorrect: false }
    ],
    explanation: 'El primer ciclo pinta 2 casillas de negro y el segundo ciclo pinta 2 casillas de rojo (2 + 2 = 4).'
  },
  {
    key: 'playa_p9',
    minGrade: 3,
    difficulty: 'avanzado',
    codeSnippet: 'REPETIR 3 VECES:\n  - REPETIR 3 VECES:\n      - MOVER HACIA LA DERECHA\n      - PINTAR NEGRO\n  - MOVER HACIA ABAJO',
    question: 'Con esta repetición anidada en la playa, ¿cuántas veces en total se ejecuta MOVER HACIA ABAJO?',
    options: [
      { text: '3 veces, una al final de cada fila.', isCorrect: true },
      { text: '9 veces, una después de cada paso a la derecha.', isCorrect: false },
      { text: '6 veces en total.', isCorrect: false }
    ],
    explanation: 'MOVER HACIA ABAJO está en el ciclo exterior (3 vueltas), por eso solo corre 3 veces.'
  },
  {
    key: 'playa_p10',
    minGrade: 1,
    difficulty: 'avanzado',
    codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA ARRIBA\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO\n  - MOVER HACIA LA IZQUIERDA',
    question: 'Si Bity completa una vuelta entera (arriba, derecha, abajo, izquierda), ¿dónde queda después de repetirlo 4 veces?',
    options: [
      { text: 'En la misma casilla donde comenzó.', isCorrect: true },
      { text: 'Cuatro casillas más a la derecha.', isCorrect: false },
      { text: 'Cuatro casillas más arriba.', isCorrect: false }
    ],
    explanation: 'Cada vuelta recorre un cuadrado cerrado de 1×1 y regresa al punto de inicio, aunque lo repita 4 veces.'
  }
];

(function appendBosqueYPlayaQuestions() {
  for (let grade = 1; grade <= 5; grade++) {
    BOSQUE_REPETICIONES_TEMPLATES.forEach((tpl, idx) => {
      if (grade < tpl.minGrade && grade === 1 && idx === 8) return;
      BITY_QUESTION_BANK.push({
        id: `g${grade}_repeticiones_bosque_${tpl.key}`,
        grade,
        category: 'repeticiones_bosque',
        difficulty: grade <= 2 && tpl.minGrade > grade ? 'avanzado' : tpl.difficulty,
        codeSnippet: tpl.codeSnippet,
        question: tpl.question,
        options: tpl.options.map(o => ({ ...o })),
        explanation: tpl.explanation
      });
    });

    PLAYA_REPETICIONES_TEMPLATES.forEach((tpl, idx) => {
      if (grade < tpl.minGrade && grade === 1 && idx === 8) return;
      BITY_QUESTION_BANK.push({
        id: `g${grade}_repeticiones_playa_${tpl.key}`,
        grade,
        category: 'repeticiones_playa',
        difficulty: grade <= 2 && tpl.minGrade > grade ? 'avanzado' : tpl.difficulty,
        codeSnippet: tpl.codeSnippet,
        question: tpl.question,
        options: tpl.options.map(o => ({ ...o })),
        explanation: tpl.explanation
      });
    });
  }
})();

// =========================================================================
// RENDERIZADOR DE DIAGRAMAS VISUALES (SVG) PARA SELECCIÓN DE IMÁGENES
// =========================================================================
function renderCodeExecutionSvg(spec, isGradeOne = false) {
  const cols = spec.cols || 5;
  const rows = spec.rows || 4;
  const cellW = 34;
  const cellH = 24;
  const padX = 15;
  const padY = 12;
  const width = padX * 2 + cols * cellW;
  const height = padY * 2 + rows * cellH + 14;

  const sx = spec.sx !== undefined ? spec.sx : 0;
  const sy = spec.sy !== undefined ? spec.sy : 1;
  const paints = new Map();
  const icons = new Map();
  const arrows = [];

  let cx = sx;
  let cy = sy;
  const cellKey = (x, y) => `${x},${y}`;

  const clampCell = (x, y) => ({
    x: Math.max(0, Math.min(cols - 1, x)),
    y: Math.max(0, Math.min(rows - 1, y))
  });

  if (Array.isArray(spec.actions)) {
    for (const act of spec.actions) {
      if (act.type === 'move') {
        const nx = cx + (act.dx || 0);
        const ny = cy + (act.dy || 0);
        const clamped = clampCell(nx, ny);
        arrows.push({ x1: cx, y1: cy, x2: clamped.x, y2: clamped.y, idx: arrows.length + 1 });
        cx = clamped.x;
        cy = clamped.y;
      } else if (act.type === 'paint') {
        paints.set(cellKey(cx, cy), act.color || 'red');
      } else if (act.type === 'icon') {
        const cur = icons.get(cellKey(cx, cy)) || [];
        cur.push(act.kind || 'dance');
        icons.set(cellKey(cx, cy), cur);
      }
    }
  }

  let svg = `<svg viewBox="0 0 ${width} ${height}" class="plat-exec-svg" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="0" y="0" width="${width}" height="${height}" rx="10" fill="#0f172a"/>`;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const rx = padX + c * cellW;
      const ry = padY + r * cellH;
      const paint = paints.get(cellKey(c, r));
      let fill = '#1e293b';
      let stroke = '#334155';
      if (paint === 'red') {
        fill = '#dc2626';
        stroke = '#fca5a5';
      } else if (paint === 'black') {
        fill = '#09090b';
        stroke = '#a1a1aa';
      } else if (paint === 'lit') {
        fill = '#facc15';
        stroke = '#fef08a';
      }
      svg += `<rect x="${rx + 1}" y="${ry + 1}" width="${cellW - 2}" height="${cellH - 2}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;

      const cellIcons = icons.get(cellKey(c, r));
      if (cellIcons && cellIcons.length > 0) {
        const sym = cellIcons[0] === 'dance' ? '♫' : (cellIcons[0] === 'bulb' ? '💡' : (cellIcons[0] === 'gift' ? '🎁' : '★'));
        svg += `<text x="${rx + cellW / 2}" y="${ry + cellH / 2 + 4}" text-anchor="middle" font-size="12" fill="#fde047">${sym}</text>`;
      }
    }
  }

  // Marcador INICIO
  const startPx = padX + sx * cellW + cellW / 2;
  const startPy = padY + sy * cellH + cellH / 2;
  svg += `<circle cx="${startPx}" cy="${startPy}" r="5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.5"/>`;

  // Flechas del recorrido ejecutado en orden
  for (const ar of arrows) {
    const x1 = padX + ar.x1 * cellW + cellW / 2;
    const y1 = padY + ar.y1 * cellH + cellH / 2;
    const x2 = padX + ar.x2 * cellW + cellW / 2;
    const y2 = padY + ar.y2 * cellH + cellH / 2;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const tipX = x2 - Math.cos(angle) * 5;
    const tipY = y2 - Math.sin(angle) * 5;
    svg += `<line x1="${x1}" y1="${y1}" x2="${tipX}" y2="${tipY}" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>`;
    const headLen = 6;
    const hx1 = tipX - headLen * Math.cos(angle - Math.PI / 6);
    const hy1 = tipY - headLen * Math.sin(angle - Math.PI / 6);
    const hx2 = tipX - headLen * Math.cos(angle + Math.PI / 6);
    const hy2 = tipY - headLen * Math.sin(angle + Math.PI / 6);
    svg += `<polygon points="${tipX},${tipY} ${hx1},${hy1} ${hx2},${hy2}" fill="#4ade80"/>`;
  }

  // Bity al finalizar
  const endPx = padX + cx * cellW + cellW / 2;
  const endPy = padY + cy * cellH + cellH / 2;
  svg += `<rect x="${endPx - 8}" y="${endPy - 8}" width="16" height="14" rx="4" fill="#0ea5e9" stroke="#facc15" stroke-width="1.8"/>`;
  svg += `<rect x="${endPx - 4}" y="${endPy - 4}" width="3" height="3" fill="#ffffff"/>`;
  svg += `<rect x="${endPx + 1}" y="${endPy - 4}" width="3" height="3" fill="#ffffff"/>`;

  // Leyenda clara al pie
  const startLabel = isGradeOne ? '● INICIO' : '● Inicio';
  const endLabel = isGradeOne ? '🤖 FINAL' : '🤖 Final';
  svg += `<text x="${padX}" y="${height - 4}" font-size="9" font-weight="700" fill="#94a3b8">${startLabel}   ${endLabel}   (${arrows.length} ${arrows.length === 1 ? 'PASO' : 'PASOS'})</text>`;
  svg += `</svg>`;
  return svg;
}

function buildLinearMoves(count, dx, dy) {
  const out = [];
  for (let i = 0; i < count; i++) out.push({ type: 'move', dx, dy });
  return out;
}

function buildPairMoves(count, dx1, dy1, dx2, dy2) {
  const out = [];
  for (let i = 0; i < count; i++) {
    out.push({ type: 'move', dx: dx1, dy: dy1 });
    out.push({ type: 'move', dx: dx2, dy: dy2 });
  }
  return out;
}

function buildActionMoveLoop(count, preAction, dx, dy) {
  const out = [];
  for (let i = 0; i < count; i++) {
    if (preAction) out.push({ ...preAction });
    out.push({ type: 'move', dx, dy });
  }
  return out;
}

// =========================================================================
// BANCO AMPLIO POR GRADO: EL PUEBLO DE LOS ANIMALES y LA DISCOTECA DE BITY
// Incluye preguntas A-E + Selección de Imágenes + Adaptación 1.º a 5.º grado
// =========================================================================
const PUEBLO_QUESTIONS_BY_GRADE = {
  1: [
    {
      key: 'p_g1_interp',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA',
      question: '¿Qué hará Bity cuando ejecute este código en el pueblo?',
      options: [
        { text: 'Bity avanza 3 pasos hacia la derecha.', isCorrect: true },
        { text: 'Bity avanza 3 pasos hacia arriba.', isCorrect: false },
        { text: 'Bity avanza 1 solo paso a la izquierda.', isCorrect: false }
      ],
      explanation: 'REPETIR 3 VECES ejecuta MOVER HACIA LA DERECHA tres veces.'
    },
    {
      key: 'p_g1_mod',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n\nCAMBIAR A:\nREPETIR 5 VECES:\n  - MOVER HACIA LA DERECHA',
      question: 'Si cambiamos REPETIR 3 VECES por REPETIR 5 VECES, ¿qué cambia?',
      options: [
        { text: 'Bity camina 5 pasos a la derecha en lugar de 3.', isCorrect: true },
        { text: 'Bity camina menos pasos hacia la izquierda.', isCorrect: false },
        { text: 'Bity se queda quieto frente al corral.', isCorrect: false }
      ],
      explanation: 'El número de REPETIR indica cuántos pasos dará Bity.'
    },
    {
      key: 'p_g1_img1',
      difficulty: 'facil',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
      question: 'Seleccioná la imagen que muestra la ejecución exacta de este código:',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(3, 1, 0, 0, 1) }, caption: '3 veces derecha y abajo en escalera', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildLinearMoves(3, 1, 0) }, caption: 'Solo 3 movimientos a la derecha', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 3, sy: 3, actions: buildPairMoves(3, -1, 0, 0, -1) }, caption: 'Izquierda y arriba', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildLinearMoves(1, 0, 1) }, caption: 'Un único movimiento hacia abajo', isCorrect: false }
      ],
      explanation: 'En cada vuelta Bity da 1 paso a la derecha y 1 paso hacia abajo, formando 3 escalones.'
    },
    {
      key: 'p_g1_img2',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 2 VECES:\n  - PINTAR ROJO\n  - MOVER HACIA LA DERECHA',
      question: 'Elegí la imagen correcta del camino pintado:',
      visualOptions: [
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildActionMoveLoop(2, { type: 'paint', color: 'red' }, 1, 0) }, caption: 'Pinta 2 casillas rojas hacia la derecha', isCorrect: true },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildActionMoveLoop(2, { type: 'paint', color: 'black' }, 1, 0) }, caption: 'Pinta de negro en lugar de rojo', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildActionMoveLoop(4, { type: 'paint', color: 'red' }, 1, 0) }, caption: 'Pinta 4 casillas rojas', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 2, sy: 1, actions: buildActionMoveLoop(2, { type: 'paint', color: 'red' }, -1, 0) }, caption: 'Avanza hacia la izquierda', isCorrect: false }
      ],
      explanation: 'Pinta rojo y avanza a la derecha exactamente 2 veces.'
    },
    {
      key: 'p_g1_err',
      difficulty: 'medio',
      codeSnippet: 'META: AVANZAR 4 PASOS A LA DERECHA\n\nREPETIR 2 VECES:\n  - MOVER HACIA LA DERECHA',
      question: '¿Por qué Bity no llega al establo con este código?',
      options: [
        { text: 'Porque falta cambiar el 2 por un 4 en REPETIR.', isCorrect: true },
        { text: 'Porque debe cambiar derecha por izquierda.', isCorrect: false },
        { text: 'Porque sobra un paso hacia abajo.', isCorrect: false }
      ],
      explanation: 'Con REPETIR 2 VECES solo avanza 2 pasos y necesita 4.'
    }
  ],
  2: [
    {
      key: 'p_g2_count',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA ABAJO\n  - MOVER HACIA LA DERECHA',
      question: '¿Cuántas veces se ejecuta cada instrucción y cuántos movimientos hace Bity en total?',
      options: [
        { text: 'Cada instrucción 4 veces; 8 movimientos en total.', isCorrect: true },
        { text: 'Cada instrucción 2 veces; 4 movimientos en total.', isCorrect: false },
        { text: 'Cada instrucción 4 veces; 4 movimientos en total.', isCorrect: false }
      ],
      explanation: '2 instrucciones repetidas 4 veces suman 4 + 4 = 8 movimientos.'
    },
    {
      key: 'p_g2_img1',
      difficulty: 'facil',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
      question: 'Seleccioná el dibujo que representa correctamente este código:',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(3, 1, 0, 0, 1) }, caption: 'Tres pasos derecha y tres abajo en orden', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildLinearMoves(4, 1, 0) }, caption: 'Solo avanza hacia la derecha', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 4, sy: 3, actions: buildPairMoves(3, -1, 0, 0, -1) }, caption: 'Avanza hacia la izquierda y arriba', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildLinearMoves(1, 0, 1) }, caption: 'Un único paso hacia abajo', isCorrect: false }
      ],
      explanation: 'Sigue el orden derecha-abajo 3 veces consecutivas.'
    },
    {
      key: 'p_g2_err',
      difficulty: 'medio',
      codeSnippet: 'META: LLEGAR AL MOLINO (5 CASILLAS A LA DERECHA)\n\nREPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA',
      question: '¿Qué hay que corregir para que Bity alcance el molino?',
      options: [
        { text: 'Cambiar REPETIR 3 VECES por REPETIR 5 VECES.', isCorrect: true },
        { text: 'Agregar MOVER HACIA ARRIBA dentro del bloque.', isCorrect: false },
        { text: 'Cambiar 3 por 1.', isCorrect: false }
      ],
      explanation: 'Con 3 pasos se queda corto; cambiando a 5 alcanza la distancia justa.'
    },
    {
      key: 'p_g2_img2',
      difficulty: 'avanzado',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA ARRIBA\n  - AGARRAR REGALO',
      question: '¿Qué imagen muestra el recorrido correcto juntando los regalos?',
      visualOptions: [
        { spec: { cols: 4, rows: 4, sx: 1, sy: 3, actions: buildPairMoves(3, 0, -1, 0, 0).map((a, i) => i % 2 ? { type: 'icon', kind: 'gift' } : a) }, caption: 'Sube 3 veces recogiendo 3 regalos', isCorrect: true },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: buildPairMoves(3, 0, 1, 0, 0).map((a, i) => i % 2 ? { type: 'icon', kind: 'gift' } : a) }, caption: 'Baja 3 veces en lugar de subir', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 0, sy: 2, actions: buildActionMoveLoop(3, { type: 'icon', kind: 'gift' }, 1, 0) }, caption: 'Avanza a la derecha en vez de subir', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 3, actions: [{ type: 'move', dx: 0, dy: -1 }, { type: 'icon', kind: 'gift' }] }, caption: 'Sube 1 sola vez', isCorrect: false }
      ],
      explanation: 'En cada una de las 3 repeticiones sube una casilla y recoge un regalo.'
    },
    {
      key: 'p_g2_comb',
      difficulty: 'medio',
      codeSnippet: 'REPETIR 3 VECES:\n  - PINTAR NEGRO\n  - MOVER HACIA LA DERECHA',
      question: '¿Cuántas casillas negras pintará Bity en el camino de la granja?',
      options: [
        { text: '3 casillas negras.', isCorrect: true },
        { text: '6 casillas negras.', isCorrect: false },
        { text: '1 casilla negra.', isCorrect: false }
      ],
      explanation: 'Pinta una casilla en cada una de las 3 vueltas del ciclo.'
    }
  ],
  3: [
    {
      key: 'p_g3_count',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA ABAJO\n  - MOVER HACIA LA DERECHA',
      question: '¿Cuántas veces se ejecuta cada instrucción y cuántos movimientos realiza en total?',
      options: [
        { text: '4 veces cada una; 8 movimientos en total.', isCorrect: true },
        { text: '4 veces cada una; 4 movimientos en total.', isCorrect: false },
        { text: '8 veces cada una; 16 movimientos en total.', isCorrect: false }
      ],
      explanation: 'Cada una de las 2 instrucciones corre 4 veces: 4 + 4 = 8 movimientos.'
    },
    {
      key: 'p_g3_img1',
      difficulty: 'facil',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
      question: 'Elegí la imagen que representa exactamente este algoritmo:',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(3, 1, 0, 0, 1) }, caption: '3 derecha y 3 abajo en escalera', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildLinearMoves(3, 1, 0) }, caption: 'Solo hacia la derecha', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 3, sy: 3, actions: buildPairMoves(3, -1, 0, 0, -1) }, caption: 'Izquierda y arriba', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildLinearMoves(1, 0, 1) }, caption: 'Solo 1 paso hacia abajo', isCorrect: false }
      ],
      explanation: 'Alterna derecha y abajo 3 veces, avanzando en diagonal hacia abajo a la derecha.'
    },
    {
      key: 'p_g3_err',
      difficulty: 'medio',
      codeSnippet: 'OBJETIVO: RODEAR EL CERCO (3 DERECHA, LUEGO 2 ABAJO)\n\nREPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\nREPETIR 1 VEZ:\n  - MOVER HACIA ABAJO',
      question: '¿Qué error impide a Bity rodear el cerco por completo?',
      options: [
        { text: 'El segundo bloque debe repetirse 2 veces, no 1.', isCorrect: true },
        { text: 'El primer bloque debe repetirse 1 vez.', isCorrect: false },
        { text: 'Debe moverse hacia arriba en vez de abajo.', isCorrect: false }
      ],
      explanation: 'El tramo hacia abajo mide 2 casillas, por eso necesita REPETIR 2 VECES.'
    },
    {
      key: 'p_g3_img2',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n  - PINTAR ROJO\nMOVER HACIA ABAJO',
      question: 'Seleccioná la imagen que muestra las casillas pintadas y la posición final:',
      visualOptions: [
        { spec: { cols: 5, rows: 3, sx: 0, sy: 0, actions: [...buildPairMoves(3, 1, 0, 0, 0).map((a, i) => i % 2 ? { type: 'paint', color: 'red' } : a), { type: 'move', dx: 0, dy: 1 }] }, caption: 'Avanza 3 derecha pintando rojo y al final baja 1', isCorrect: true },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 0, actions: buildActionMoveLoop(3, { type: 'paint', color: 'red' }, 1, 0) }, caption: 'No baja al final', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 0, actions: [{ type: 'move', dx: 0, dy: 1 }, ...buildActionMoveLoop(3, { type: 'paint', color: 'red' }, 1, 0)] }, caption: 'Baja primero y pinta la fila inferior', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 0, actions: [...buildPairMoves(3, 1, 0, 0, 0).map((a, i) => i % 2 ? { type: 'paint', color: 'black' } : a), { type: 'move', dx: 0, dy: 1 }] }, caption: 'Pinta negro en lugar de rojo', isCorrect: false }
      ],
      explanation: 'Primero repite 3 veces (derecha + pintar rojo), y al salir del ciclo baja 1 casilla.'
    },
    {
      key: 'p_g3_mod',
      difficulty: 'avanzado',
      codeSnippet: 'A: REPETIR 3 VECES: PINTAR ROJO + DERECHA\nB: REPETIR 5 VECES: PINTAR ROJO + DERECHA',
      question: 'Al comparar los bloques A y B, ¿cuál es la diferencia exacta?',
      options: [
        { text: 'Con B avanza y pinta 2 casillas más (5 en lugar de 3).', isCorrect: true },
        { text: 'Con B pinta exactamente la misma cantidad que con A.', isCorrect: false },
        { text: 'Con B retrocede 2 casillas hacia la izquierda.', isCorrect: false }
      ],
      explanation: '5 − 3 = 2 repeticiones adicionales del mismo par de instrucciones.'
    }
  ],
  4: [
    {
      key: 'p_g4_nested1',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 2 VECES:\n  - REPETIR 3 VECES:\n      - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
      question: 'En esta repetición anidada cerca del molino, ¿cuántos pasos a la derecha da Bity en total?',
      options: [
        { text: '6 pasos hacia la derecha (2 × 3).', isCorrect: true },
        { text: '5 pasos hacia la derecha (2 + 3).', isCorrect: false },
        { text: '3 pasos hacia la derecha.', isCorrect: false }
      ],
      explanation: 'El ciclo externo se ejecuta 2 veces y cada vez repite 3 pasos a la derecha: 2 × 3 = 6.'
    },
    {
      key: 'p_g4_img1',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
      question: 'Elegí el diagrama correcto para este código en la plaza del pueblo:',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(3, 1, 0, 0, 1) }, caption: 'Escalera de 3 derecha y 3 abajo en orden', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: [...buildLinearMoves(3, 1, 0), ...buildLinearMoves(3, 0, 1)] }, caption: 'Primero 3 derecha seguidos y después 3 abajo', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 3, sy: 3, actions: buildPairMoves(3, -1, 0, 0, -1) }, caption: 'Izquierda y arriba', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildLinearMoves(1, 0, 1) }, caption: 'Un solo paso hacia abajo', isCorrect: false }
      ],
      explanation: 'Dentro del ciclo alterna derecha y abajo en cada paso, no todo derecha primero.'
    },
    {
      key: 'p_g4_count',
      difficulty: 'medio',
      codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA ABAJO\n  - MOVER HACIA LA DERECHA\n  - PINTAR NEGRO',
      question: '¿Cuántos movimientos totales y cuántas casillas negras produce este bloque?',
      options: [
        { text: '8 movimientos en total y 4 casillas pintadas de negro.', isCorrect: true },
        { text: '4 movimientos en total y 8 casillas pintadas.', isCorrect: false },
        { text: '12 movimientos en total sin pintar ninguna casilla.', isCorrect: false }
      ],
      explanation: 'Cada vuelta tiene 2 movimientos (4 × 2 = 8) y 1 acción de pintura (4 × 1 = 4).'
    },
    {
      key: 'p_g4_img2',
      difficulty: 'avanzado',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 2 VECES:\n  - REPETIR 2 VECES:\n      - MOVER HACIA LA DERECHA\n      - PINTAR ROJO\n  - MOVER HACIA ABAJO',
      question: '¿Qué imagen muestra el patrón de este ciclo anidado?',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: [{ type: 'move', dx: 1, dy: 0 }, { type: 'paint', color: 'red' }, { type: 'move', dx: 1, dy: 0 }, { type: 'paint', color: 'red' }, { type: 'move', dx: 0, dy: 1 }, { type: 'move', dx: 1, dy: 0 }, { type: 'paint', color: 'red' }, { type: 'move', dx: 1, dy: 0 }, { type: 'paint', color: 'red' }, { type: 'move', dx: 0, dy: 1 }] }, caption: '2 veces (2 derecha pintando rojo + 1 abajo)', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildActionMoveLoop(4, { type: 'paint', color: 'red' }, 1, 0) }, caption: 'Solo avanza en fila recta pintando rojo', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(2, 1, 0, 0, 1) }, caption: 'No pinta rojo ni repite 2 pasos por fila', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 4, sy: 3, actions: buildPairMoves(2, -1, 0, 0, -1) }, caption: 'Camino hacia la izquierda y arriba', isCorrect: false }
      ],
      explanation: 'Por cada una de las 2 filas avanza 2 casillas pintando rojo y luego desciende 1.'
    },
    {
      key: 'p_g4_err',
      difficulty: 'avanzado',
      codeSnippet: 'META: PINTAR 2 FILAS DE 3 CASILLAS\n\nREPETIR 2 VECES:\n  - REPETIR 2 VECES:\n      - PINTAR NEGRO\n      - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
      question: '¿Qué debemos cambiar en el ciclo interior para lograr 3 casillas por fila?',
      options: [
        { text: 'Cambiar el REPETIR 2 VECES interior por REPETIR 3 VECES.', isCorrect: true },
        { text: 'Cambiar el REPETIR 2 VECES exterior por REPETIR 4 VECES.', isCorrect: false },
        { text: 'Quitar MOVER HACIA ABAJO.', isCorrect: false }
      ],
      explanation: 'El ciclo interior controla cuántas casillas pinta por fila.'
    }
  ],
  5: [
    {
      key: 'p_g5_nested',
      difficulty: 'medio',
      codeSnippet: 'REPETIR 3 VECES:\n  - REPETIR 4 VECES:\n      - MOVER HACIA LA DERECHA\n      - PINTAR ROJO\n  - MOVER HACIA ABAJO',
      question: '¿Cuántas instrucciones de movimiento y cuántas de pintura ejecuta este algoritmo?',
      options: [
        { text: '15 movimientos totales (12 derecha + 3 abajo) y 12 pinturas rojas.', isCorrect: true },
        { text: '7 movimientos totales y 7 pinturas rojas.', isCorrect: false },
        { text: '12 movimientos totales y 3 pinturas rojas.', isCorrect: false }
      ],
      explanation: 'El ciclo interior corre 3×4=12 veces (derecha + pintar rojo) y el exterior corre 3 veces (abajo).'
    },
    {
      key: 'p_g5_img1',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
      question: 'Seleccioná el gráfico exacto de la traza de ejecución:',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(3, 1, 0, 0, 1) }, caption: '3 derecha y 3 abajo alternados', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: [...buildLinearMoves(3, 1, 0), ...buildLinearMoves(3, 0, 1)] }, caption: 'Bloque secuencial sin alternancia', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 4, sy: 3, actions: buildPairMoves(3, -1, 0, 0, -1) }, caption: 'Sentido inverso (izquierda y arriba)', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(2, 1, 0, 0, 1) }, caption: 'Solo 2 repeticiones en lugar de 3', isCorrect: false }
      ],
      explanation: 'Ejecuta (derecha, abajo) tres veces manteniendo el orden interno del ciclo.'
    },
    {
      key: 'p_g5_err',
      difficulty: 'avanzado',
      codeSnippet: 'OBJETIVO: PINTAR 2 ESCALONES ROJOS Y RECOGER 1 REGALO AL FINAL\n\nREPETIR 2 VECES:\n  - MOVER HACIA LA DERECHA\n  - PINTAR ROJO\n  - MOVER HACIA ARRIBA\n  - AGARRAR REGALO',
      question: '¿Qué corrección evita que AGARRAR REGALO se ejecute en el primer escalón antes de llegar?',
      options: [
        { text: 'Sacar AGARRAR REGALO fuera del bloque REPETIR, al final.', isCorrect: true },
        { text: 'Subir la cantidad de REPETIR 2 VECES a REPETIR 5 VECES.', isCorrect: false },
        { text: 'Colocar AGARRAR REGALO al principio del bloque.', isCorrect: false }
      ],
      explanation: 'Una acción única al final del recorrido debe ubicarse fuera del ciclo.'
    },
    {
      key: 'p_g5_img2',
      difficulty: 'avanzado',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 2 VECES:\n  - REPETIR 2 VECES:\n      - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO\n  - PINTAR NEGRO',
      question: '¿Cuál diagrama corresponde al resultado exacto del algoritmo anidado?',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: [{ type: 'move', dx: 1, dy: 0 }, { type: 'move', dx: 1, dy: 0 }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'black' }, { type: 'move', dx: 1, dy: 0 }, { type: 'move', dx: 1, dy: 0 }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'black' }] }, caption: '2 pasos derecha, 1 abajo y pinta negro (×2)', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: [{ type: 'move', dx: 1, dy: 0 }, { type: 'paint', color: 'black' }, { type: 'move', dx: 1, dy: 0 }, { type: 'paint', color: 'black' }, { type: 'move', dx: 0, dy: 1 }] }, caption: 'Pinta negro en el ciclo interior', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildLinearMoves(4, 1, 0) }, caption: 'Avanza horizontal sin bajar ni pintar', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: [{ type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'black' }] }, caption: 'Solo una iteración', isCorrect: false }
      ],
      explanation: 'Solo PINTAR NEGRO y MOVER HACIA ABAJO están fuera del ciclo interior de 2× derecha.'
    },
    {
      key: 'p_g5_comp',
      difficulty: 'avanzado',
      codeSnippet: 'SOLUCIÓN A: 6 bloques MOVER HACIA LA DERECHA\nSOLUCIÓN B: REPETIR 2 VECES (REPETIR 3 VECES: MOVER HACIA LA DERECHA)',
      question: 'Comparando A y B, ¿qué afirmación es verdadera?',
      options: [
        { text: 'Ambas mueven 6 casillas a la derecha, pero B usa repetición anidada (2 × 3).', isCorrect: true },
        { text: 'B mueve solo 5 casillas a la derecha (2 + 3).', isCorrect: false },
        { text: 'B mueve 36 casillas en total.', isCorrect: false }
      ],
      explanation: 'Un ciclo de 2 veces que contiene un ciclo de 3 veces suma 2 × 3 = 6 pasos idénticos.'
    }
  ]
};

const DISCO_QUESTIONS_BY_GRADE = {
  1: [
    {
      key: 'd_g1_img1',
      difficulty: 'facil',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA',
      question: 'Elegí la imagen correcta en la pista de baile:',
      visualOptions: [
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildLinearMoves(3, 1, 0) }, caption: 'Bity avanza 3 casilleros a la derecha', isCorrect: true },
        { spec: { cols: 5, rows: 3, sx: 3, sy: 1, actions: buildLinearMoves(3, -1, 0) }, caption: 'Bity avanza 3 casilleros a la izquierda', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 2, sy: 0, actions: buildLinearMoves(1, 0, 1) }, caption: 'Bity avanza 1 casillero abajo', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 2, sy: 1, actions: [] }, caption: 'Bity permanece quieto', isCorrect: false }
      ],
      explanation: 'REPETIR 3 VECES con MOVER HACIA LA DERECHA avanza 3 casilleros hacia la derecha.'
    },
    {
      key: 'd_g1_img2',
      difficulty: 'facil',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 2 VECES:\n  - BAILAR\n  - MOVER HACIA LA DERECHA',
      question: '¿Qué imagen muestra la secuencia exacta de baile y avance?',
      visualOptions: [
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildActionMoveLoop(2, { type: 'icon', kind: 'dance' }, 1, 0) }, caption: 'Baila y avanza a la derecha 2 veces', isCorrect: true },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildLinearMoves(2, 1, 0) }, caption: 'Avanza sin bailar', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: [{ type: 'icon', kind: 'dance' }] }, caption: 'Baila en el lugar sin moverse', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 3, sy: 1, actions: buildActionMoveLoop(2, { type: 'icon', kind: 'dance' }, -1, 0) }, caption: 'Baila avanzando a la izquierda', isCorrect: false }
      ],
      explanation: 'En cada una de las 2 vueltas Bity baila (♫) y avanza 1 paso a la derecha.'
    },
    {
      key: 'd_g1_img3',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - ENCENDER LUZ\n  - MOVER HACIA ABAJO',
      question: 'Seleccioná la imagen con el recorrido correcto de luces:',
      visualOptions: [
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: buildActionMoveLoop(3, { type: 'paint', color: 'lit' }, 0, 1).map((a, idx) => a.type === 'paint' ? a : a).reduce((acc, a, i) => i % 2 === 0 ? [...acc, { type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }] : [...acc, a], []) }, caption: 'Enciende 3 luces bajando en columna', isCorrect: true },
        { spec: { cols: 4, rows: 4, sx: 0, sy: 1, actions: buildActionMoveLoop(3, { type: 'paint', color: 'lit' }, 1, 0) }, caption: 'Enciende luces hacia la derecha', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 3, actions: buildActionMoveLoop(3, { type: 'paint', color: 'lit' }, 0, -1) }, caption: 'Sube encendiendo luces', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: [{ type: 'paint', color: 'lit' }, { type: 'move', dx: 0, dy: 1 }] }, caption: 'Enciende 1 sola luz', isCorrect: false }
      ],
      explanation: 'Enciende una luz de discoteca (💡) y baja un lugar, tres veces seguidas.'
    },
    {
      key: 'd_g1_text1',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 4 VECES:\n  - BAILAR',
      question: '¿Para qué sirve usar REPETIR 4 VECES en la pista de baile?',
      options: [
        { text: 'Para que Bity baile 4 veces usando un solo bloque REPETIR.', isCorrect: true },
        { text: 'Para apagar toda la música de la discoteca.', isCorrect: false },
        { text: 'Para que Bity salga volando del escenario.', isCorrect: false }
      ],
      explanation: 'REPETIR 4 VECES hace la misma acción cuatro veces sin escribirla cuatro veces.'
    },
    {
      key: 'd_g1_text2',
      difficulty: 'medio',
      codeSnippet: 'REPETIR 2 VECES:\n  - AGARRAR OBJETO\n  - MOVER HACIA LA DERECHA',
      question: '¿Cuántos objetos disco recoge Bity si hay uno en su casilla y otro a la derecha?',
      options: [
        { text: '2 objetos.', isCorrect: true },
        { text: '1 objeto.', isCorrect: false },
        { text: '4 objetos.', isCorrect: false }
      ],
      explanation: 'Cada repetición agarra 1 objeto y avanza 1 paso hacia la derecha.'
    }
  ],
  2: [
    {
      key: 'd_g2_img1',
      difficulty: 'facil',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - MOVER HACIA LA DERECHA',
      question: 'En la zona DJ, elegí la imagen que muestra este código:',
      visualOptions: [
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildLinearMoves(3, 1, 0) }, caption: 'Avanza 3 casilleros a la derecha', isCorrect: true },
        { spec: { cols: 5, rows: 3, sx: 3, sy: 1, actions: buildLinearMoves(3, -1, 0) }, caption: 'Avanza 3 casilleros a la izquierda', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 1, sy: 0, actions: buildLinearMoves(1, 0, 1) }, caption: 'Avanza 1 casillero hacia abajo', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 2, sy: 1, actions: [] }, caption: 'No se mueve de su casillero', isCorrect: false }
      ],
      explanation: 'Repite 3 veces el movimiento hacia la derecha.'
    },
    {
      key: 'd_g2_img2',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 2 VECES:\n  - BAILAR\n  - MOVER HACIA LA DERECHA',
      question: '¿Cuál imagen representa la coreografía correcta?',
      visualOptions: [
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildActionMoveLoop(2, { type: 'icon', kind: 'dance' }, 1, 0) }, caption: 'Baila y se mueve a la derecha 2 veces', isCorrect: true },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildActionMoveLoop(3, { type: 'icon', kind: 'dance' }, 1, 0) }, caption: 'Baila 3 veces en lugar de 2', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: [{ type: 'move', dx: 1, dy: 0 }, { type: 'move', dx: 1, dy: 0 }, { type: 'icon', kind: 'dance' }] }, caption: 'Primero camina todo y baila solo al final', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 4, sy: 1, actions: buildActionMoveLoop(2, { type: 'icon', kind: 'dance' }, -1, 0) }, caption: 'Avanza hacia la izquierda', isCorrect: false }
      ],
      explanation: 'Respeta el orden: baila y avanza a la derecha, 2 veces.'
    },
    {
      key: 'd_g2_img3',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - ENCENDER LUZ\n  - MOVER HACIA ABAJO',
      question: 'Elegí la imagen con las luces encendidas en el orden correcto:',
      visualOptions: [
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: [{ type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }] }, caption: 'Enciende 3 luces verticales bajando', isCorrect: true },
        { spec: { cols: 4, rows: 4, sx: 0, sy: 1, actions: buildActionMoveLoop(3, { type: 'paint', color: 'lit' }, 1, 0) }, caption: 'Enciende luces horizontalmente a la derecha', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: buildLinearMoves(3, 0, 1) }, caption: 'Baja 3 pasos sin encender luces', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: [{ type: 'paint', color: 'lit' }, { type: 'move', dx: 0, dy: 1 }] }, caption: 'Solo enciende 1 luz y baja 1 paso', isCorrect: false }
      ],
      explanation: 'Enciende 3 luces en columna mientras baja una casilla en cada paso.'
    },
    {
      key: 'd_g2_text1',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 4 VECES:\n  - ENCENDER LUZ\n  - BAILAR',
      question: '¿Cuántas instrucciones ejecuta Bity en total dentro de este bloque?',
      options: [
        { text: '8 instrucciones (4 luces y 4 bailes).', isCorrect: true },
        { text: '4 instrucciones en total.', isCorrect: false },
        { text: '2 instrucciones en total.', isCorrect: false }
      ],
      explanation: 'Son 2 instrucciones dentro de un ciclo de 4 vueltas: 4 × 2 = 8.'
    },
    {
      key: 'd_g2_text2',
      difficulty: 'avanzado',
      codeSnippet: 'CAMBIAR:\nREPETIR 2 VECES: ENCENDER LUZ\nPOR:\nREPETIR 5 VECES: ENCENDER LUZ',
      question: '¿Qué efecto ocurre en la discoteca con este cambio?',
      options: [
        { text: 'La luz se enciende 5 veces en vez de 2.', isCorrect: true },
        { text: 'Las luces quedan apagadas todo el nivel.', isCorrect: false },
        { text: 'Bity retrocede 3 casillas.', isCorrect: false }
      ],
      explanation: 'Al aumentar el número de repeticiones de 2 a 5, la acción ocurre 3 veces más.'
    }
  ],
  3: [
    {
      key: 'd_g3_text1',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ARRIBA',
      question: '¿Qué recorrido realizará Bity en el salón de espejos?',
      options: [
        { text: 'Sube 4 veces en escalera diagonal hacia arriba y la derecha.', isCorrect: true },
        { text: 'Camina en línea recta hacia la izquierda.', isCorrect: false },
        { text: 'Baja 4 casillas sin ir a la derecha.', isCorrect: false }
      ],
      explanation: 'Combinar derecha y arriba dentro de REPETIR 4 VECES forma 4 escalones subiendo.'
    },
    {
      key: 'd_g3_img1',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - ENCENDER LUZ\n  - MOVER HACIA ABAJO',
      question: 'Seleccioná la imagen que muestra este programa de iluminación:',
      visualOptions: [
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: [{ type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }] }, caption: '3 luces encendidas hacia abajo', isCorrect: true },
        { spec: { cols: 4, rows: 4, sx: 0, sy: 1, actions: buildActionMoveLoop(3, { type: 'paint', color: 'lit' }, 1, 0) }, caption: '3 luces hacia la derecha', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: buildLinearMoves(3, 0, 1) }, caption: 'Solo movimientos sin encender luces', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 3, actions: buildActionMoveLoop(3, { type: 'paint', color: 'lit' }, 0, -1) }, caption: 'Hacia arriba en vez de hacia abajo', isCorrect: false }
      ],
      explanation: 'Cada una de las 3 vueltas ilumina la casilla actual y baja a la siguiente.'
    },
    {
      key: 'd_g3_img2',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 2 VECES:\n  - BAILAR\n  - MOVER HACIA LA DERECHA',
      question: '¿Cuál tarjeta representa exactamente este paso noventero?',
      visualOptions: [
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildActionMoveLoop(2, { type: 'icon', kind: 'dance' }, 1, 0) }, caption: 'Baila y avanza 1 a la derecha (×2)', isCorrect: true },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: [{ type: 'icon', kind: 'dance' }, { type: 'icon', kind: 'dance' }, { type: 'move', dx: 1, dy: 0 }] }, caption: 'Baila 2 veces quieto y avanza 1 vez', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 3, sy: 1, actions: buildActionMoveLoop(2, { type: 'icon', kind: 'dance' }, -1, 0) }, caption: 'Avanza hacia la izquierda', isCorrect: false },
        { spec: { cols: 5, rows: 3, sx: 0, sy: 1, actions: buildLinearMoves(2, 1, 0) }, caption: 'No ejecuta BAILAR', isCorrect: false }
      ],
      explanation: 'Bailar + mover a la derecha se ejecuta en pareja dos veces.'
    },
    {
      key: 'd_g3_err',
      difficulty: 'avanzado',
      codeSnippet: 'OBJETIVO: PRENDER 4 LUCES DE NEÓN AL AVANZAR A LA DERECHA\n\nREPETIR 4 VECES:\n  - MOVER HACIA LA DERECHA\nENCENDER LUZ',
      question: '¿Qué falla en este código de la consola de DJ?',
      options: [
        { text: 'ENCENDER LUZ quedó afuera de REPETIR y solo prende 1 luz al final.', isCorrect: true },
        { text: 'MOVER HACIA LA DERECHA debería ejecutarse 1 sola vez.', isCorrect: false },
        { text: 'Falta agregar BAILAR tres veces.', isCorrect: false }
      ],
      explanation: 'Para encender 4 luces al avanzar, ENCENDER LUZ debe estar adentro del bloque REPETIR.'
    },
    {
      key: 'd_g3_text2',
      difficulty: 'medio',
      codeSnippet: 'REPETIR 5 VECES:\n  - MOVER HACIA LA DERECHA\n  - BAILAR',
      question: '¿Cuántas veces baila y cuántas veces avanza Bity en este desafío?',
      options: [
        { text: 'Avanza 5 veces y baila 5 veces (10 acciones en total).', isCorrect: true },
        { text: 'Avanza 1 vez y baila 5 veces.', isCorrect: false },
        { text: 'Avanza 5 veces y baila 1 vez al terminar.', isCorrect: false }
      ],
      explanation: 'Ambas instrucciones están dentro del bloque de 5 repeticiones.'
    }
  ],
  4: [
    {
      key: 'd_g4_text1',
      difficulty: 'facil',
      codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ARRIBA',
      question: '¿Qué recorrido describe Bity en la pista luminosa?',
      options: [
        { text: 'Avanza 4 veces derecha y arriba, subiendo en escalera 4 niveles.', isCorrect: true },
        { text: 'Da vueltas en un cuadrado de 1×1.', isCorrect: false },
        { text: 'Desciende 4 casillas hacia la izquierda.', isCorrect: false }
      ],
      explanation: 'Cada ciclo avanza +1 derecha y +1 arriba, formando 4 escalones ascendentes.'
    },
    {
      key: 'd_g4_nested',
      difficulty: 'medio',
      codeSnippet: 'REPETIR 2 VECES:\n  - REPETIR 3 VECES:\n      - ENCENDER LUZ\n      - MOVER HACIA LA DERECHA\n  - MOVER HACIA ABAJO',
      question: '¿Cuántas luces enciende Bity en esta coreografía de dos filas?',
      options: [
        { text: '6 luces en total (2 filas de 3 luces).', isCorrect: true },
        { text: '3 luces en total.', isCorrect: false },
        { text: '5 luces en total (2 + 3).', isCorrect: false }
      ],
      explanation: '2 vueltas externas por 3 vueltas internas = 6 luces iluminadas.'
    },
    {
      key: 'd_g4_img1',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 3 VECES:\n  - ENCENDER LUZ\n  - MOVER HACIA ABAJO',
      question: 'Seleccioná el resultado exacto de estas instrucciones:',
      visualOptions: [
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: [{ type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'lit' }, { type: 'icon', kind: 'bulb' }, { type: 'move', dx: 0, dy: 1 }] }, caption: '3 luces encendidas bajando en orden', isCorrect: true },
        { spec: { cols: 4, rows: 4, sx: 0, sy: 1, actions: buildActionMoveLoop(3, { type: 'paint', color: 'lit' }, 1, 0) }, caption: '3 luces encendidas hacia la derecha', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 0, actions: [{ type: 'move', dx: 0, dy: 1 }, { type: 'move', dx: 0, dy: 1 }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'lit' }] }, caption: 'Solo prende la última casilla abajo', isCorrect: false },
        { spec: { cols: 4, rows: 4, sx: 1, sy: 3, actions: buildActionMoveLoop(3, { type: 'paint', color: 'lit' }, 0, -1) }, caption: 'Sube encendiendo luces', isCorrect: false }
      ],
      explanation: 'Enciende primero y luego desciende, completando 3 luces en columna.'
    },
    {
      key: 'd_g4_img2',
      difficulty: 'avanzado',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 2 VECES:\n  - REPETIR 2 VECES:\n      - MOVER HACIA LA DERECHA\n      - BAILAR\n  - MOVER HACIA ABAJO',
      question: '¿Qué diagrama muestra fielmente este baile noventero anidado?',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: [{ type: 'move', dx: 1, dy: 0 }, { type: 'icon', kind: 'dance' }, { type: 'move', dx: 1, dy: 0 }, { type: 'icon', kind: 'dance' }, { type: 'move', dx: 0, dy: 1 }, { type: 'move', dx: 1, dy: 0 }, { type: 'icon', kind: 'dance' }, { type: 'move', dx: 1, dy: 0 }, { type: 'icon', kind: 'dance' }, { type: 'move', dx: 0, dy: 1 }] }, caption: '2 pasos derecha con baile + 1 abajo (×2)', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildActionMoveLoop(4, { type: 'icon', kind: 'dance' }, 1, 0) }, caption: 'Solo avanza horizontal sin bajar', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(2, 1, 0, 0, 1) }, caption: 'Escalera sin pasos de baile', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 4, sy: 3, actions: buildPairMoves(2, -1, 0, 0, -1) }, caption: 'Hacia la izquierda y arriba', isCorrect: false }
      ],
      explanation: 'Cada una de las 2 filas avanza 2 casillas bailando y baja una fila.'
    },
    {
      key: 'd_g4_comp',
      difficulty: 'avanzado',
      codeSnippet: 'BLOQUE 1: REPETIR 3 VECES (BAILAR + MOVER DERECHA)\nBLOQUE 2: REPETIR 5 VECES (BAILAR + MOVER DERECHA)',
      question: 'Si comparamos el Bloque 1 con el Bloque 2, ¿cuántos bailes y pasos cambian?',
      options: [
        { text: 'El Bloque 2 suma 2 bailes y 2 pasos más hacia la derecha.', isCorrect: true },
        { text: 'Ambos producen la misma distancia final.', isCorrect: false },
        { text: 'El Bloque 2 hace que Bity baile menos veces.', isCorrect: false }
      ],
      explanation: 'Al pasar de 3 a 5 repeticiones se ejecutan 2 pares adicionales.'
    }
  ],
  5: [
    {
      key: 'd_g5_nested',
      difficulty: 'medio',
      codeSnippet: 'REPETIR 3 VECES:\n  - REPETIR 4 VECES:\n      - MOVER HACIA LA DERECHA\n      - ENCENDER LUZ\n  - MOVER HACIA ARRIBA\n  - BAILAR',
      question: '¿Cuántas luces, cuántos bailes y cuántos movimientos en total ejecuta este show?',
      options: [
        { text: '12 luces, 3 bailes y 15 movimientos en total.', isCorrect: true },
        { text: '7 luces, 4 bailes y 12 movimientos.', isCorrect: false },
        { text: '12 luces, 12 bailes y 12 movimientos.', isCorrect: false }
      ],
      explanation: 'Ciclo interno: 3×4 = 12 luces y 12 pasos derecha. Ciclo externo: 3 subidas + 3 bailes.'
    },
    {
      key: 'd_g5_img1',
      difficulty: 'medio',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 4 VECES:\n  - MOVER HACIA LA DERECHA\n  - MOVER HACIA ARRIBA',
      question: 'Elegí la imagen que representa el recorrido de esta secuencia:',
      visualOptions: [
        { spec: { cols: 5, rows: 5, sx: 0, sy: 4, actions: buildPairMoves(4, 1, 0, 0, -1) }, caption: '4 escalones subiendo hacia la derecha', isCorrect: true },
        { spec: { cols: 5, rows: 5, sx: 0, sy: 0, actions: buildPairMoves(4, 1, 0, 0, 1) }, caption: '4 escalones bajando hacia la derecha', isCorrect: false },
        { spec: { cols: 5, rows: 5, sx: 0, sy: 4, actions: buildLinearMoves(4, 1, 0) }, caption: 'Solo línea horizontal recta', isCorrect: false },
        { spec: { cols: 5, rows: 5, sx: 0, sy: 4, actions: [...buildLinearMoves(4, 0, -1), ...buildLinearMoves(4, 1, 0)] }, caption: 'Primero sube todo y después gira a la derecha', isCorrect: false }
      ],
      explanation: 'Alterna derecha y arriba 4 veces consecutivas desde abajo a la izquierda.'
    },
    {
      key: 'd_g5_err',
      difficulty: 'avanzado',
      codeSnippet: 'META: UN CUADRADO DE LUCES (3 DERECHA, 3 ABAJO, 3 IZQUIERDA, 3 ARRIBA)\n\nREPETIR 4 VECES:\n  - REPETIR 2 VECES: MOVER + ENCENDER LUZ\n  - GIRAR DIRECCIÓN',
      question: 'Si la secuencia de giro es correcta, ¿qué parámetro causa que el cuadrado sea más chico?',
      options: [
        { text: 'El ciclo interior repite 2 veces en lugar de 3 por cada lado.', isCorrect: true },
        { text: 'El ciclo exterior repite 4 lados y debería repetir 6.', isCorrect: false },
        { text: 'Sobra GIRAR DIRECCIÓN al final.', isCorrect: false }
      ],
      explanation: 'Cada uno de los 4 lados requiere 3 repeticiones internas para medir 3 casillas.'
    },
    {
      key: 'd_g5_img2',
      difficulty: 'avanzado',
      questionKind: 'image_select',
      codeSnippet: 'REPETIR 2 VECES:\n  - REPETIR 2 VECES:\n      - ENCENDER LUZ\n      - MOVER HACIA LA DERECHA\n  - BAILAR\n  - MOVER HACIA ABAJO',
      question: 'Seleccioná el mapa exacto ejecutado en la pista VIP:',
      visualOptions: [
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: [{ type: 'paint', color: 'lit' }, { type: 'move', dx: 1, dy: 0 }, { type: 'paint', color: 'lit' }, { type: 'move', dx: 1, dy: 0 }, { type: 'icon', kind: 'dance' }, { type: 'move', dx: 0, dy: 1 }, { type: 'paint', color: 'lit' }, { type: 'move', dx: 1, dy: 0 }, { type: 'paint', color: 'lit' }, { type: 'move', dx: 1, dy: 0 }, { type: 'icon', kind: 'dance' }, { type: 'move', dx: 0, dy: 1 }] }, caption: '2 luces a la derecha, baila al final y baja (×2)', isCorrect: true },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildActionMoveLoop(4, { type: 'paint', color: 'lit' }, 1, 0) }, caption: 'Todas en una sola línea horizontal', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 0, sy: 0, actions: buildPairMoves(2, 1, 0, 0, 1) }, caption: 'Sin luces ni baile', isCorrect: false },
        { spec: { cols: 5, rows: 4, sx: 4, sy: 3, actions: buildActionMoveLoop(2, { type: 'paint', color: 'lit' }, -1, 0) }, caption: 'Hacia la izquierda sin bajar', isCorrect: false }
      ],
      explanation: 'Enciende 2 luces hacia la derecha, baila en esa esquina, baja y repite otra fila.'
    },
    {
      key: 'd_g5_comp',
      difficulty: 'avanzado',
      codeSnippet: 'OPCIÓN A: REPETIR 3 VECES (REPETIR 2 VECES: MOVER DERECHA + BAILAR)\nOPCIÓN B: REPETIR 6 VECES (MOVER DERECHA + BAILAR)',
      question: '¿Cómo se comparan ambas opciones en el escenario principal?',
      options: [
        { text: 'Ejecutan exactamente el mismo recorrido de 6 pasos y 6 bailes.', isCorrect: true },
        { text: 'La opción A ejecuta solo 5 pasos y la B ejecuta 6.', isCorrect: false },
        { text: 'La opción B ejecuta 12 bailes.', isCorrect: false }
      ],
      explanation: '3 × 2 = 6 ejecuciones idénticas del par (MOVER DERECHA + BAILAR).'
    }
  ]
};

(function appendPuebloYDiscoQuestions() {
  for (let grade = 1; grade <= 5; grade++) {
    const pList = PUEBLO_QUESTIONS_BY_GRADE[grade] || [];
    pList.forEach(tpl => {
      BITY_QUESTION_BANK.push({
        id: `g${grade}_repeticiones_pueblo_${tpl.key}`,
        grade,
        category: 'repeticiones_pueblo',
        difficulty: tpl.difficulty || 'medio',
        questionKind: tpl.questionKind || 'text',
        codeSnippet: tpl.codeSnippet,
        question: tpl.question,
        options: tpl.options ? tpl.options.map(o => ({ ...o })) : undefined,
        visualOptions: tpl.visualOptions ? tpl.visualOptions.map(v => ({ ...v })) : undefined,
        explanation: tpl.explanation
      });
    });

    const dList = DISCO_QUESTIONS_BY_GRADE[grade] || [];
    dList.forEach(tpl => {
      BITY_QUESTION_BANK.push({
        id: `g${grade}_repeticiones_disco_${tpl.key}`,
        grade,
        category: 'repeticiones_disco',
        difficulty: tpl.difficulty || 'medio',
        questionKind: tpl.questionKind || 'text',
        codeSnippet: tpl.codeSnippet,
        question: tpl.question,
        options: tpl.options ? tpl.options.map(o => ({ ...o })) : undefined,
        visualOptions: tpl.visualOptions ? tpl.visualOptions.map(v => ({ ...v })) : undefined,
        explanation: tpl.explanation
      });
    });
  }
})();

class BityQuestionManager {
  constructor() {
    this.history = [];
    this.maxHistoryPerCategory = 8;
    this.currentRunIds = new Set();
    this.previousRunIds = new Set();
    this.dynamicCounter = 0;
  }

  startNewLevelRun() {
    this.previousRunIds = new Set(this.currentRunIds);
    this.currentRunIds.clear();
  }

  /**
   * Genera de forma segura una operación matemática adecuada al grado si fuese necesario
   */
  generateSafeMathQuestion(grade = 1) {
    const targetGrade = parseInt(grade) || 1;
    let question = '';
    let answer = 0;
    let distractors = [];
    let explanation = '';

    if (targetGrade === 1) {
      // 1.er Grado: Sumas sencillas con números naturales pequeños (1 al 9)
      const a = Math.floor(Math.random() * 6) + 4; // 4 a 9
      const b = Math.floor(Math.random() * 4) + 2; // 2 a 5
      answer = a + b;
      question = `¡Bity necesita energía! ¿Cuánto es ${a} + ${b}?`;
      explanation = `${a} más ${b} es igual a ${answer}.`;
      distractors = [answer + 1, Math.max(1, answer - 1)];
    } else if (targetGrade === 2) {
      // 2.º Grado: Restas sencillas y sumas fáciles con números pequeños (resultado positivo)
      const isSub = Math.random() > 0.35; // Principalmente restas
      if (isSub) {
        const a = Math.floor(Math.random() * 8) + 12; // 12 a 19
        const b = Math.floor(Math.random() * 5) + 2;  // 2 a 6
        answer = a - b;
        question = `¡Bity calcula su batería! ¿Cuánto es ${a} − ${b}?`;
        explanation = `${a} menos ${b} es igual a ${answer}.`;
      } else {
        const a = Math.floor(Math.random() * 4) + 7; // 7 a 10
        const b = Math.floor(Math.random() * 4) + 4; // 4 a 7
        answer = a + b;
        question = `¡Bity suma dos baterías! ¿Cuánto es ${a} + ${b}?`;
        explanation = `${a} más ${b} es igual a ${answer}.`;
      }
      distractors = [answer + 1, Math.max(1, answer - 1)];
    } else if (targetGrade === 3) {
      // 3.er Grado: Sumas y restas simples con números de hasta dos cifras, resolución mental
      const isSub = Math.random() > 0.5;
      if (isSub) {
        const a = (Math.floor(Math.random() * 3) + 2) * 10 + Math.floor(Math.random() * 6); // 20-25, 30-35, 40-45
        const b = Math.floor(Math.random() * 5) + 4; // 4 a 8
        answer = a - b;
        question = `¡Bity calibra sus sensores! ¿Cuánto es ${a} − ${b}?`;
        explanation = `${a} menos ${b} es igual a ${answer}.`;
      } else {
        const a = Math.floor(Math.random() * 15) + 15; // 15 a 29
        const b = Math.floor(Math.random() * 6) + 3;  // 3 a 8
        answer = a + b;
        question = `¡Bity potencia sus motores! ¿Cuánto es ${a} + ${b}?`;
        explanation = `${a} más ${b} es igual a ${answer}.`;
      }
      distractors = [answer + 2, answer - 2];
    } else if (targetGrade === 4) {
      // 4.º Grado: Operaciones combinadas sencillas de 2 pasos (solo sumas y restas, izq a der, máx 3 números)
      const mode = Math.random() > 0.5 ? 'add_sub' : 'sub_add';
      if (mode === 'add_sub') {
        const a = Math.floor(Math.random() * 15) + 15; // 15 a 29
        const b = Math.floor(Math.random() * 6) + 5;  // 5 a 10
        const c = Math.floor(Math.random() * 4) + 2;  // 2 a 5
        answer = a + b - c;
        question = `¡Bity calibra su energía! ¿Cuánto es ${a} + ${b} − ${c}?`;
        explanation = `${a} + ${b} = ${a + b}; luego ${a + b} − ${c} = ${answer}.`;
      } else {
        const a = (Math.floor(Math.random() * 3) + 2) * 10; // 20, 30, 40
        const b = Math.floor(Math.random() * 5) + 5;        // 5 a 9
        const c = Math.floor(Math.random() * 4) + 3;        // 3 a 6
        answer = a - b + c;
        question = `¡Bity ajusta la telemetría! ¿Cuánto es ${a} − ${b} + ${c}?`;
        explanation = `${a} − ${b} = ${a - b}; luego ${a - b} + ${c} = ${answer}.`;
      }
      distractors = [answer + 2, answer - 2];
    } else {
      // 5.º Grado: Operaciones combinadas sencillas con números de dos cifras (máx 3 números y 2 operaciones)
      const mode = Math.random() > 0.5 ? 'add_sub' : 'sub_add';
      if (mode === 'add_sub') {
        const a = (Math.floor(Math.random() * 4) + 4) * 10 + Math.floor(Math.random() * 6); // 40-45, 50-55, 60-65, 70-75
        const b = (Math.floor(Math.random() * 2) + 1) * 10 + Math.floor(Math.random() * 6); // 10-15, 20-25
        const c = Math.floor(Math.random() * 8) + 5;                                       // 5 a 12
        answer = a + b - c;
        question = `¡Bity optimiza los sistemas de la nave! ¿Cuánto es ${a} + ${b} − ${c}?`;
        explanation = `${a} + ${b} = ${a + b}; luego ${a + b} − ${c} = ${answer}.`;
      } else {
        const a = (Math.floor(Math.random() * 3) + 6) * 10; // 60, 70, 80
        const b = (Math.floor(Math.random() * 2) + 1) * 10 + 5; // 15, 25
        const c = Math.floor(Math.random() * 8) + 5;            // 5 a 12
        answer = a - b + c;
        question = `¡Bity sincroniza la computadora cuántica! ¿Cuánto es ${a} − ${b} + ${c}?`;
        explanation = `${a} − ${b} = ${a - b}; luego ${a - b} + ${c} = ${answer}.`;
      }
      distractors = [answer + 2, answer - 2];
    }

    let d1 = distractors[0];
    let d2 = distractors[1];
    if (d1 === answer) d1 = answer + 1;
    if (d2 === answer || d2 === d1 || d2 < 0) d2 = answer + 3;

    const opts = [
      { text: String(answer), isCorrect: true },
      { text: String(d1), isCorrect: false },
      { text: String(d2), isCorrect: false }
    ];

    return {
      id: `dynamic_math_g${targetGrade}_${Date.now()}_${Math.floor(Math.random()*1000)}`,
      grade: targetGrade,
      category: 'matematica',
      difficulty: targetGrade <= 2 ? 'facil' : (targetGrade <= 4 ? 'medio' : 'avanzado'),
      question: targetGrade === 1 ? question.toUpperCase() : question,
      options: opts,
      explanation: targetGrade === 1 ? explanation.toUpperCase() : explanation
    };
  }

  /**
   * Obtiene una pregunta aleatoria no repetida recientemente para el grado y categoría especificados.
   * @param {number} grade - Grado escolar (1 a 5)
   * @param {string} category - Categoría ('instrucciones', 'programacion', 'algoritmos', 'matematica', 'repeticiones_bosque', 'repeticiones_playa')
   * @param {number} level - Nivel del juego (1 a 5)
   * @param {string|null} preferredDifficulty - Dificultad preferida opcional ('facil', 'medio', 'avanzado')
   * @param {string|null} preferredKind - Tipo de pregunta opcional ('text', 'image_select')
   * @returns {Object} Pregunta con opciones formateadas y desordenadas aleatoriamente
   */
  getQuestion(grade = 1, category = 'instrucciones', level = 1, preferredDifficulty = null, preferredKind = null) {
    const targetGrade = parseInt(grade) || 1;
    const isGradeOne = targetGrade === 1;

    // Normalizar categoría
    const catNorm = category === 'programming' ? 'programacion' : (category === 'math' ? 'matematica' : category);

    // 1. Filtrar preguntas que coincidan con grado y categoría
    let pool = BITY_QUESTION_BANK.filter(q => q.grade === targetGrade && q.category === catNorm);

    if (pool.length === 0) {
      if (catNorm === 'matematica') {
        const dynMath = this.generateSafeMathQuestion(targetGrade);
        return this._formatQuestion(dynMath, isGradeOne);
      }
      const fallback = BITY_QUESTION_BANK.filter(q => q.category === catNorm);
      if (fallback.length === 0) return null;
      pool = fallback;
    }

    // 2. Filtrar por dificultad preferida y tipo cuando se solicita progresión en el nivel
    let scopedPool = pool;
    if (preferredDifficulty) {
      const diffMatches = scopedPool.filter(q => q.difficulty === preferredDifficulty);
      if (diffMatches.length > 0) {
        scopedPool = diffMatches;
      }
    }
    if (preferredKind) {
      const kindMatches = scopedPool.filter(q => (q.questionKind || 'text') === preferredKind);
      if (kindMatches.length > 0) {
        scopedPool = kindMatches;
      }
    }

    const isFresh = (q) => !this.currentRunIds.has(q.id) && !this.previousRunIds.has(q.id);

    // 3. Evitar repetir preguntas de esta partida ni de la partida inmediatamente anterior
    let available = scopedPool.filter(q => isFresh(q) && !this.history.includes(q.id));
    if (available.length === 0 && preferredDifficulty) {
      const kindPool = preferredKind ? pool.filter(q => (q.questionKind || 'text') === preferredKind) : pool;
      available = kindPool.filter(q => isFresh(q) && !this.history.includes(q.id));
      if (available.length === 0) {
        available = kindPool.filter(isFresh);
      }
    }
    if (available.length === 0 && !preferredKind) {
      available = pool.filter(isFresh);
    }

    // Si en Pueblo o Discoteca el banco estático de ese grado se agotó tras reinicios, generar variante dinámica validada
    if (available.length === 0 && (catNorm === 'repeticiones_pueblo' || catNorm === 'repeticiones_disco')) {
      const dynVariant = this.generateValidatedRepeatQuestion(targetGrade, catNorm, preferredKind || 'text');
      if (dynVariant) {
        this.currentRunIds.add(dynVariant.id);
        return this._formatQuestion(dynVariant, isGradeOne);
      }
    }

    // Fallback clásico para categorías 1-5 si historial general se llenó
    if (available.length === 0) {
      available = scopedPool.filter(q => !this.history.includes(q.id));
    }
    if (available.length === 0) {
      const lastId = this.history.filter(id => id.startsWith(`g${targetGrade}_${catNorm}`)).pop();
      this.history = this.history.filter(id => !id.startsWith(`g${targetGrade}_${catNorm}`) || id === lastId);
      available = scopedPool.filter(q => !this.history.includes(q.id));
      if (available.length === 0) available = scopedPool;
    }

    // 4. Selección aleatoria entre las disponibles
    const selected = available[Math.floor(Math.random() * available.length)];

    // 5. Registrar en historial y partida actual
    this.currentRunIds.add(selected.id);
    this.history.push(selected.id);
    if (this.history.length > 50) {
      this.history.shift();
    }

    // 6. Retornar copia formateada con opciones mezcladas
    return this._formatQuestion(selected, isGradeOne);
  }

  /**
   * Genera variantes dinámicas validadas de REPETICIONES cuando el estudiante reinicia reiteradas veces.
   */
  generateValidatedRepeatQuestion(grade = 1, category = 'repeticiones_pueblo', kind = 'text') {
    const targetGrade = parseInt(grade) || 1;
    const isDisco = category === 'repeticiones_disco';
    const seqNum = ++this.dynamicCounter;
    const dirs = [
      { label: 'MOVER HACIA LA DERECHA', dx: 1, dy: 0, sx: 0, sy: 1, opp: 'MOVER HACIA LA IZQUIERDA', odx: -1, ody: 0, osx: 4, osy: 1 },
      { label: 'MOVER HACIA ARRIBA', dx: 0, dy: -1, sx: 2, sy: 3, opp: 'MOVER HACIA ABAJO', odx: 0, ody: 1, osx: 2, osy: 0 },
      { label: 'MOVER HACIA ABAJO', dx: 0, dy: 1, sx: 2, sy: 0, opp: 'MOVER HACIA ARRIBA', odx: 0, ody: -1, osx: 2, osy: 3 }
    ];
    const dir = dirs[seqNum % dirs.length];
    const minReps = targetGrade === 1 ? 2 : 3;
    const maxReps = targetGrade === 1 ? 4 : 5;
    const n = minReps + (seqNum % (maxReps - minReps + 1));

    if (kind === 'image_select') {
      const actionDef = isDisco
        ? { instr: 'ENCENDER LUZ', pre: { type: 'paint', color: 'lit' }, extraIcon: { type: 'icon', kind: 'bulb' }, verb: 'enciende luz' }
        : { instr: 'PINTAR ROJO', pre: { type: 'paint', color: 'red' }, extraIcon: null, verb: 'pinta rojo' };

      const makeActions = (count, preObj, iconObj, dx, dy) => {
        const res = [];
        for (let i = 0; i < count; i++) {
          if (preObj) res.push({ ...preObj });
          if (iconObj) res.push({ ...iconObj });
          res.push({ type: 'move', dx, dy });
        }
        return res;
      };

      const wrongCount = Math.max(1, n - 1);
      const raw = {
        id: `dyn_g${targetGrade}_${category}_img_${Date.now()}_${seqNum}`,
        grade: targetGrade,
        category,
        difficulty: targetGrade >= 4 ? 'avanzado' : 'medio',
        questionKind: 'image_select',
        codeSnippet: `REPETIR ${n} VECES:\n  - ${actionDef.instr}\n  - ${dir.label}`,
        question: 'Seleccioná la imagen que muestra la ejecución exacta de este nuevo código:',
        visualOptions: [
          {
            spec: { cols: 5, rows: 4, sx: dir.sx, sy: dir.sy, actions: makeActions(n, actionDef.pre, actionDef.extraIcon, dir.dx, dir.dy) },
            caption: `${n} veces ${actionDef.verb} y ${dir.label.toLowerCase()}`,
            isCorrect: true
          },
          {
            spec: { cols: 5, rows: 4, sx: dir.osx, sy: dir.osy, actions: makeActions(n, actionDef.pre, actionDef.extraIcon, dir.odx, dir.ody) },
            caption: `Va en dirección opuesta (${dir.opp.toLowerCase()})`,
            isCorrect: false
          },
          {
            spec: { cols: 5, rows: 4, sx: dir.sx, sy: dir.sy, actions: buildLinearMoves(n, dir.dx, dir.dy) },
            caption: `Se mueve ${n} veces sin ${actionDef.verb}`,
            isCorrect: false
          },
          {
            spec: { cols: 5, rows: 4, sx: dir.sx, sy: dir.sy, actions: makeActions(wrongCount, actionDef.pre, actionDef.extraIcon, dir.dx, dir.dy) },
            caption: `Solo repite ${wrongCount} ${wrongCount === 1 ? 'vez' : 'veces'}`,
            isCorrect: false
          }
        ],
        explanation: `Ejecuta ${actionDef.instr} y ${dir.label} exactamente ${n} veces.`
      };
      if (raw.visualOptions.filter(v => v.isCorrect).length === 1) return raw;
    }

    // Variante textual validada
    if (targetGrade >= 4) {
      const a = 2 + (seqNum % 2); // 2 o 3
      const b = 2 + ((seqNum + 1) % 3); // 2, 3 o 4
      const total = a * b;
      const sumWrong = a + b;
      const diffWrong = total + a;
      const action2 = isDisco ? 'BAILAR' : 'MOVER HACIA ABAJO';
      const raw = {
        id: `dyn_g${targetGrade}_${category}_txt_${Date.now()}_${seqNum}`,
        grade: targetGrade,
        category,
        difficulty: 'avanzado',
        questionKind: 'text',
        codeSnippet: `REPETIR ${a} VECES:\n  - REPETIR ${b} VECES:\n      - ${dir.label}\n  - ${action2}`,
        question: `¿Cuántas veces ejecuta ${dir.label} y cuántas ${action2}?`,
        options: [
          { text: `${total} veces ${dir.label.toLowerCase()} y ${a} veces ${action2.toLowerCase()}.`, isCorrect: true },
          { text: `${sumWrong} veces ${dir.label.toLowerCase()} y ${b} veces ${action2.toLowerCase()}.`, isCorrect: false },
          { text: `${diffWrong} veces ${dir.label.toLowerCase()} y ${total} veces ${action2.toLowerCase()}.`, isCorrect: false }
        ],
        explanation: `Ciclo interno: ${a} × ${b} = ${total}. Ciclo externo: ${a}.`
      };
      if (raw.options.filter(o => o.isCorrect).length === 1) return raw;
    }

    const totalMoves = targetGrade === 1 ? n : n * 2;
    const secondInstr = isDisco ? 'BAILAR' : 'PINTAR NEGRO';
    const raw = {
      id: `dyn_g${targetGrade}_${category}_txt_${Date.now()}_${seqNum}`,
      grade: targetGrade,
      category,
      difficulty: targetGrade === 1 ? 'facil' : 'medio',
      questionKind: 'text',
      codeSnippet: targetGrade === 1
        ? `REPETIR ${n} VECES:\n  - ${dir.label}`
        : `REPETIR ${n} VECES:\n  - ${dir.label}\n  - ${secondInstr}`,
      question: targetGrade === 1
        ? '¿Cuántas veces realiza Bity la instrucción dentro del bloque REPETIR?'
        : '¿Cuántas instrucciones ejecuta Bity en total al terminar el bloque?',
      options: [
        { text: `${totalMoves} veces en total.`, isCorrect: true },
        { text: `${totalMoves + 2} veces en total.`, isCorrect: false },
        { text: `${Math.max(1, totalMoves - 1)} veces en total.`, isCorrect: false }
      ],
      explanation: targetGrade === 1
        ? `REPETIR ${n} VECES ejecuta su instrucción ${n} veces.`
        : `2 instrucciones × ${n} repeticiones = ${totalMoves} ejecuciones totales.`
    };
    return raw.options.filter(o => o.isCorrect).length === 1 ? raw : null;
  }

  /**
   * Formatea una pregunta mezclando las opciones y adaptando el texto a mayúsculas si es 1.er grado.
   */
  _formatQuestion(rawQ, isGradeOne = false) {
    const isImageSelect = rawQ.questionKind === 'image_select' && Array.isArray(rawQ.visualOptions);
    const sourceList = isImageSelect ? rawQ.visualOptions : rawQ.options;

    // Copiar y desordenar opciones (Fisher-Yates shuffle)
    const shuffledOpts = sourceList.map((opt, idx) => ({ ...opt, origIdx: idx }));
    for (let i = shuffledOpts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOpts[i], shuffledOpts[j]] = [shuffledOpts[j], shuffledOpts[i]];
    }

    const labels = ['A', 'B', 'C', 'D'];
    const formattedOptions = shuffledOpts.map((opt, idx) => {
      const lbl = labels[idx] || String(idx + 1);
      if (isImageSelect) {
        const cap = opt.caption ? (isGradeOne ? opt.caption.toUpperCase() : opt.caption) : '';
        return {
          label: lbl,
          text: `${lbl}. ${cap}`,
          caption: cap,
          svgHtml: renderCodeExecutionSvg(opt.spec, isGradeOne),
          isCorrect: opt.isCorrect === true
        };
      }
      const rawText = opt.text;
      const text = isGradeOne ? rawText.toUpperCase() : rawText;
      return {
        label: lbl,
        text: `${lbl}. ${text}`,
        isCorrect: opt.isCorrect === true
      };
    });

    const formattedQ = isGradeOne ? rawQ.question.toUpperCase() : rawQ.question;
    const formattedCode = rawQ.codeSnippet
      ? (isGradeOne ? rawQ.codeSnippet.toUpperCase() : rawQ.codeSnippet)
      : null;
    const formattedExp = isGradeOne && rawQ.explanation ? rawQ.explanation.toUpperCase() : rawQ.explanation;

    return {
      id: rawQ.id,
      grade: rawQ.grade,
      category: rawQ.category,
      difficulty: rawQ.difficulty,
      questionKind: isImageSelect ? 'image_select' : 'text',
      codeSnippet: formattedCode,
      question: formattedQ,
      options: formattedOptions,
      explanation: formattedExp
    };
  }

  resetHistory() {
    this.history = [];
    this.currentRunIds.clear();
    this.previousRunIds.clear();
  }
}

// Exportar globalmente
if (typeof window !== 'undefined') {
  window.BITY_QUESTION_BANK = BITY_QUESTION_BANK;
  window.BityQuestionManager = BityQuestionManager;
  window.renderCodeExecutionSvg = renderCodeExecutionSvg;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    BITY_QUESTION_BANK,
    BityQuestionManager,
    renderCodeExecutionSvg
  };
}
