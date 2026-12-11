import type { BaseEntity, ID } from "@/types/common";

/** Datos que se envían al crear: el id y las fechas los pone la colección. */
export type NewEntity<T extends BaseEntity> = Omit<T, keyof BaseEntity>;

export interface LocalCollection<T extends BaseEntity> {
  getAll(): T[];
  /** Valor usado durante el prerender estático, donde no existe localStorage. */
  getServerSnapshot(): T[];
  subscribe(listener: () => void): () => void;
  create(data: NewEntity<T>): T;
  createMany(data: NewEntity<T>[]): void;
  update(id: ID, changes: Partial<NewEntity<T>>): void;
  remove(id: ID): void;
}

const EMPTY: never[] = [];

interface LocalCollectionOptions<T extends BaseEntity> {
  /**
   * Datos iniciales que se guardan la primera vez que se abre la colección
   * en este navegador (si después se borran, no se vuelven a cargar solos).
   */
  seed?: () => NewEntity<T>[];
}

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
 */
export function createLocalCollection<T extends BaseEntity>(
  storageKey: string,
  options: LocalCollectionOptions<T> = {},
): LocalCollection<T> {
  let cache: T[] | null = null;
  const listeners = new Set<() => void>();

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

    subscribe(listener) {
      if (listeners.size === 0) window.addEventListener("storage", onStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },

    create(data) {
      const item = stamp<T>(data, new Date().toISOString());
      write([...read(), item]);
      return item;
    },

    createMany(data) {
      const now = new Date().toISOString();
      write([...read(), ...data.map((item) => stamp<T>(item, now))]);
    },

    update(id, changes) {
      const now = new Date().toISOString();
      write(read().map((item) => (item.id === id ? { ...item, ...changes, updatedAt: now } : item)));
    },

    remove(id) {
      write(read().filter((item) => item.id !== id));
    },
  };
}
