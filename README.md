# 🌿 Sabor & Sazón - Libro de Recetas Replicado (MySQL Master-Slave & Docker)

Este proyecto consiste en la implementación de un sistema de base de datos relacional con arquitectura **Maestro-Esclavos (1 Maestro y 2 Esclavos)** utilizando contenedores de **Docker**. Los datos constan de recetas tradicionales de la gastronomía ecuatoriana, gestionados mediante una interfaz web (Frontend) y un servidor de Node.js (Backend) que implementa la separación de lecturas y escrituras (Lectura en el Esclavo 1 y Escritura en el Maestro).

---

## 🏗️ Arquitectura del Sistema

*   **Red de Docker**: `red-replicacion` (Red bridge aislada para intercomunicación).
*   **Almacenamiento**: 3 volúmenes independientes (`vol-maestro`, `vol-esclavo1`, `vol-esclavo2`) para garantizar la persistencia de datos.
*   **MySQL Master (Puerto 3306)**: Recibe todas las peticiones de escritura (`INSERT`, `UPDATE`, `DELETE`). Escribe los cambios en el log binario `mysql-bin`.
*   **MySQL Slave 1 (Puerto 3307)**: Sincronizado en tiempo real con el Maestro. Atiende las peticiones de lectura (`GET`).
*   **MySQL Slave 2 (Puerto 3308)**: Nodo de respaldo sincronizado en tiempo real.
*   **Backend (Puerto 5000)**: Servidor unificado en Node.js que divide el tráfico de la base de datos según el tipo de petición.
*   **Frontend**: Interfaz gráfica, buscador y asignación de categorías de cocina.

---
