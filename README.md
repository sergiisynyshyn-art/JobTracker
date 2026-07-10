# 📘 JobTracker — Gestor de Aplicaciones de Empleo

JobTracker es una aplicación full‑stack diseñada para ayudarte a gestionar tus candidaturas laborales de forma clara, rápida y profesional.  
Incluye un backend sólido en **Java + Spring Boot** siguiendo **Arquitectura Limpia**, y un frontend moderno en **React + TailwindCSS**.

---

## 🚀 Funcionalidades principales

- Añadir nuevos trabajos (empresa, título, estado)
- Editar el estado del trabajo (Applied, Interview, Offer, Rejected)
- Eliminar trabajos
- Dashboard con métricas reales
- Sidebar animado y diseño moderno
- UI limpia con colores blanco, azul y verde

---

## 🖼️ Capturas

> 
<img width="855" height="849" alt="image" src="https://github.com/user-attachments/assets/ae8e68f8-a964-44ea-9af4-3bc3c0c2f51d" />

---

## 🛠️ Tecnologías utilizadas

### **Frontend**
- React + Vite
- TypeScript
- TailwindCSS
- Hooks personalizados
- Componentes reutilizables

### **Backend**
- Java 17
- Spring Boot
- Arquitectura Limpia (Domain → Use Cases → Infrastructure → API)
- JPA + Hibernate
- PostgreSQL

---

## 🧱 Arquitectura del Backend

El backend sigue Arquitectura Limpia:

domain/
model/
repository/

application/
usecase/

infrastructure/
entity/
repository/
config/

api/
controller/
dto/

Ventajas:
- Código desacoplado
- Fácil de testear
- Escalable
- Profesional para entornos reales

---

## 🔗 Endpoints API

### **Jobs**
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/jobs` | Obtener todos los trabajos |
| POST | `/api/jobs` | Crear un trabajo |
| PUT | `/api/jobs/{id}` | Actualizar estado del trabajo |
| DELETE | `/api/jobs/{id}` | Eliminar trabajo |

---


📊 Dashboard
El dashboard muestra datos reales:

Total de trabajos
Aplicaciones enviadas
Entrevistas
Ofertas
Rechazos

🎨 Estilo y diseño
Paleta blanco / azul / verde
Animaciones suaves en sidebar
Formularios modernos
Tarjetas con sombras y bordes redondeados

📌 Roadmap
[ ] Añadir autenticación (JWT)
[ ] Añadir filtros avanzados
[ ] Añadir paginación
[ ] Añadir exportación CSV
[ ] Añadir modo oscuro

📄 Licencia
Este proyecto está bajo licencia MIT.

👨‍💻 Autor
Serhii
Full Stack Developer
Leganés, Madrid
