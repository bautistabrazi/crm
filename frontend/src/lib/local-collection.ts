import type { BaseEntity, ID } from "@/types/common";

/** Datos que se envían al crear: el id y las fechas los pone la colección. */
export type NewEntity<T extends BaseEntity> = Omit<T, keyof BaseEntity>;

/** Lo que se puede hacer con una colección de datos guardados. */
export interface LocalCollection<T extends BaseEntity> {
  /** Todos los datos guardados. */
  getAll(): T[];
  /** Valor usado durante el prerender estático, donde no existe localStorage. */
  getServerSnapshot(): T[];
  /** Avisa cada vez que cambian los datos. Devuelve una función para dejar de escuchar. */
  subscribe(listener: () => void): () => void;
  /** Agrega un dato y lo devuelve con su id y fechas. */
  create(data: NewEntity<T>): T;
  /** Agrega varios datos de una vez. */
  createMany(data: NewEntity<T>[]): void;
  /** Cambia algunos campos de un dato. */
  update(id: ID, changes: Partial<NewEntity<T>>): void;
  /** Elimina un dato. */
  remove(id: ID): void;
}

/** Lista vacía compartida: siempre el mismo array, para no forzar redibujos. */
const EMPTY: never[] = [];

/** Opciones al crear una colección. */
interface LocalCollectionOptions<T extends BaseEntity> {
  /**
   * Datos iniciales que se guardan la primera vez que se abre la colección
   * en este navegador (si después se borran, no se vuelven a cargar solos).
   */
  seed?: () => NewEntity<T>[];
}

/**
 * Completa un dato nuevo con lo que pone el sistema: un id único al azar y
 * las fechas de creación y modificación.
 */
function stamp<T extends BaseEntity>(data: NewEntity<T>, now: string): T {
  return { ...data, id: crypto.randomUUID(), createdAt: now, updatedAt: now } as T;
}

/**
 * Colección guardada en el localStorage del navegador.
 *
 * Es la capa de datos provisoria mientras no exista el backend: los módulos
 * usan esta interfaz y no localStorage directamente, así después se puede
 * reemplazar por llamadas a la API sin tocar las pantallas.
 *
 * Está pensada para usarse con `useSyncExternalStore`: `getAll` devuelve
 * siempre el mismo array mientras los datos no cambien.
 *
 * @param storageKey Nombre con el que se guarda en el navegador (ej: "crm.ventas").
 * @param options Datos de ejemplo para la primera vez (opcional).
 */
export function createLocalCollection<T extends BaseEntity>(
  storageKey: string,
  options: LocalCollectionOptions<T> = {},
): LocalCollection<T> {
  // Copia en memoria de los datos, para no leer el navegador en cada consulta.
  let cache: T[] | null = null;
  // Funciones a avisar cuando cambian los datos (las pantallas que los muestran).
  const listeners = new Set<() => void>();

  /**
   * Devuelve los datos: de la memoria si ya se leyeron; si no, del navegador.
   * La primera vez que no hay nada guardado carga los datos de ejemplo.
   * Si lo guardado está dañado, arranca con una lista vacía.
   */
  function read(): T[] {
    if (cache) return cache;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === null && options.seed) {
        const now = new Date().toISOString();
        cache = options.seed().map((data) => stamp<T>(data, now));
        window.localStorage.setItem(storageKey, JSON.stringify(cache));
        return cache;
      }
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      cache = Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      cache = [];
    }
    return cache;
  }

  /** Guarda la lista completa en el navegador y avisa a las pantallas. */
  function write(items: T[]) {
    cache = items;
    window.localStorage.setItem(storageKey, JSON.stringify(items));
    listeners.forEach((listener) => listener());
  }

  // Si el usuario tiene el CRM abierto en otra pestaña, refrescamos los datos.
  function onStorage(event: StorageEvent) {
    if (event.key !== storageKey) return;
    cache = null;
    listeners.forEach((listener) => listener());
  }

  return {
    getAll: read,
    getServerSnapshot: () => EMPTY,

    /** Registra una función que se llama ante cada cambio; devuelve cómo darla de baja. */
    subscribe(listener) {
      if (listeners.size === 0) window.addEventListener("storage", onStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },

    /** Agrega un dato nuevo y lo devuelve con su id. */
    create(data) {
      const item = stamp<T>(data, new Date().toISOString());
      write([...read(), item]);
      return item;
    },

    /** Agrega varios datos de una vez (ej: los de ejemplo). */
    createMany(data) {
      const now = new Date().toISOString();
      write([...read(), ...data.map((item) => stamp<T>(item, now))]);
    },

    /** Cambia solo los campos indicados del dato con ese id. */
    update(id, changes) {
      const now = new Date().toISOString();
      write(read().map((item) => (item.id === id ? { ...item, ...changes, updatedAt: now } : item)));
    },

    /** Elimina el dato con ese id. */
    remove(id) {
      write(read().filter((item) => item.id !== id));
    },
  };
}
