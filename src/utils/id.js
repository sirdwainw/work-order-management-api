// src/utils/id.js
export const nextId = (store, key) => {
  const id = store.counters[key];
  store.counters[key] += 1;
  return String(id);
};
