// Datos y utilidades de NEXO.
// El modo local es únicamente una DEMOSTRACIÓN: localStorage no es autenticación segura.
(function () {
  "use strict";

  const STORAGE_KEY = "nexo_datos_v2";
  const cloudConfigured = !!(
    window.NEXO_CONFIG &&
    window.NEXO_CONFIG.supabaseUrl &&
    window.NEXO_CONFIG.supabaseAnonKey
  );

  window.POSICION_BASE = { lat: -34.6037, lng: -58.3816 };

  window.uuid = function uuid() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      const r = Math.random() * 16 | 0;
      return (c === "x" ? r : (r & 3 | 8)).toString(16);
    });
  };

  window.fechaISO = function fechaISO() {
    return new Date().toISOString();
  };

  function estructuraValida(value) {
    return value && typeof value === "object" &&
      Array.isArray(value.users) &&
      Array.isArray(value.groups) &&
      Array.isArray(value.places) &&
      Array.isArray(value.alerts) &&
      Array.isArray(value.notifications);
  }

  function datosVacios() {
    return { users: [], groups: [], places: [], alerts: [], notifications: [], sessionUserId: null };
  }

  function datosDemoIniciales() {
    const users = [
      {
        id: "nexo-demo-usuario", name: "Usuario Demo",
        email: "usuario@gmail.com", password: "usuario1234",
        phone: "", shareLocation: false, createdAt: window.fechaISO(), points: []
      },
      {
        id: "nexo-demo-arym", name: "Arym Demo",
        email: "arym@gmail.com", password: "1234567",
        phone: "", shareLocation: false, createdAt: window.fechaISO(), points: []
      }
    ];

    const groups = [
      {
        id: "nexo-demo-grupo-usuario", name: "Mi círculo", description: "Círculo de demostración",
        code: "NEXOUSER", ownerId: users[0].id, createdAt: window.fechaISO(),
        members: [{ userId: users[0].id, role: "OWNER" }]
      },
      {
        id: "nexo-demo-grupo-arym", name: "Mi círculo", description: "Círculo de demostración",
        code: "NEXOARYM", ownerId: users[1].id, createdAt: window.fechaISO(),
        members: [{ userId: users[1].id, role: "OWNER" }]
      }
    ];

    return {
      users, groups, places: [], alerts: [], notifications: [],
      sessionUserId: null
    };
  }

  function cargar() {
    // Si se configuró Supabase, nunca mezclar datos de nube con el almacenamiento local.
    if (cloudConfigured) return datosVacios();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (estructuraValida(parsed)) {
          parsed.sessionUserId = parsed.sessionUserId || null;
          return parsed;
        }
      }
    } catch (error) {
      console.warn("No se pudieron recuperar los datos locales de NEXO:", error);
    }
    return datosDemoIniciales();
  }

  window.datos = cargar();

  window.salvarDatos = function salvarDatos() {
    if (cloudConfigured) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(window.datos));
    } catch (error) {
      console.warn("No se pudieron guardar los datos locales de NEXO:", error);
    }
  };
})();
