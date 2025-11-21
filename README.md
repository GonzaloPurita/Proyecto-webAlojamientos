# Trabajo Practico BirBnb

# GIT Flow
Utilizaremos el siguiente GitHub Flow:
<div style="text-align: center;">
    <img src="/public/gitflow.png" alt="Git Flow Diagram" width=100%>
</div>

# ¿Cómo probar nuestro aplicativo?

- Clonar el respositorio a su computadora
- Ubicar el repositorio y a continucación ejecutar en la temrinal el comando: `npm install` , esto instalará las dependencias necesarias para ejecutar el proyecto
- ¡Ya está listo para probar el aplicativo! Ingrese en la terminal `node .\index.js` y el proyecto comenzará a correr en el puerto 3000 por defecto.

# Flujo de trabajo (Git Flow)

- Existirá una rama principal llamada **main**, que siempre debe contener código limpio y listo para ser entregado a un potencial cliente.
- **La única forma de actualizar `main` será a través de Pull Requests.**

## Estructura de trabajo para cada entrega:

- Para cada entrega parcial se creará una nueva rama siguiendo la nomenclatura: **ENTREGA_N**, donde **N** representa el número de entrega correspondiente.
- Durante el desarrollo de cada entrega, los cambios deberán mergearse continuamente en la rama correspondiente (**ENTREGA_N**) para mantenerla actualizada.

## Entregas parciales:

- Al llegar a una fecha de Entrega Parcial, se creará un **Pull Request** solicitando el merge de **ENTREGA_N** hacia **main**.

## Cambios Intermedios
- En base a la RAMA: **ENTREGA_N**, se crearan nuevas ramas que buscarán implementar features específicas de esa entrega.

# Documentación de Uso de IA - Deploy en Netlify

## 🧠 Contexto

Se trató de desplegar una aplicación React (`create-react-app`) cuyo frontend se encuentra en `client/birbnb` y el backend en una carpeta separada dentro del mismo repositorio. El intento de despliegue inicial en **Netlify** falló con un error 404 y posteriormente con errores de compilación debido a advertencias de ESLint tratadas como errores.

---

## 💬 Prompts utilizados

1. **Consulta inicial sobre el error en Netlify:**
   > "Necesito hacer el deploy de mi página web, la misma tiene esta estructura... ¿Será porque tengo el front y el back en un mismo repo?"

2. **Aclaración de la estructura del proyecto y ubicación del frontend:**
   > "Mi aplicativo es React, y yo lo inicializo desde client/birbnb y ahí hago npm start"

3. **Presentación de la configuración de Netlify:**
   Imagen subida con `Base directory: client/birbnb`, `Build command: npm run build`, `Publish directory: client/birbnb/build`.

4. **Mensaje de error completo del build de Netlify, donde se identificaron advertencias ESLint:**
   - Variables no utilizadas.
   - Hooks con dependencias faltantes.

5. **Mensaje de error en consola al intentar ejecutar `npm start`:**
   > `"react-scripts" no se reconoce como un comando interno o externo`

---

## 🔧 Ajustes realizados (sugeridos por la IA)

- ✅ Confirmar que la carpeta correcta para el frontend era `client/birbnb`.
- ✅ Instalar las dependencias con `npm install` antes de ejecutar `npm start`.
- ✅ Solucionar las advertencias de ESLint para que no causen error en producción (`process.env.CI=true`).
    - Eliminar o usar variables no utilizadas.
    - Agregar dependencias faltantes en `useEffect`.

---

## 📊 Comparación IA vs Experiencia Real

| Aspecto                        | IA                                                                 | Experiencia del usuario              |
|-------------------------------|---------------------------------------------------------------------|--------------------------------------|
| Diagnóstico del error 404     | Correcto. Se explicó que podía ser por mal `Publish directory` o errores en build. | Coincidió con lo experimentado.     |
| Sugerencias sobre ESLint      | Revisión y corrección manual de advertencias.                      | Errores indicados fueron reales.     |
| Error `react-scripts`         | Detectó correctamente la falta de `npm install`.                   | También era lo que ocurría localmente. |

---

## 🤔 Reflexión

### ¿La IA fue clara?
Sí. La IA identificó los problemas correctamente: desde errores de estructura de carpetas, configuración de Netlify, hasta problemas con dependencias no instaladas o advertencias ESLint.

### ¿Tuvo errores?
No errores, pero no podía solucionar automáticamente el problema con ESLint sin ver el código. Aun así, dio buenos lineamientos.

### ¿Entendieron lo que estaban haciendo o simplemente copiaron y pegaron?
La guía de la IA fue entendible paso a paso. Se entendieron las causas de los errores y por qué ocurrían (como `CI=true` tratando advertencias como errores).

---

## ✅ Conclusión

El uso de IA fue clave para:

- Aclarar configuraciones necesarias en Netlify.
- Detectar errores en el código fuente que impedían el build.
- Resolver errores de entorno (`react-scripts`) por dependencias no instaladas.

La IA no reemplazó el razonamiento del equipo, pero sirvió como un soporte técnico preciso y enfocado.

