let inMemoryCache = {};


export const getFromCache = (key) => {
  if (inMemoryCache[key]) {
    return inMemoryCache[key];
  }
  const cached = localStorage.getItem(key);
  if (cached) {
    const parsed = JSON.parse(cached);
    inMemoryCache[key] = parsed; 
    return parsed;
  }
  return null;
};


export const setToCache = (key, data) => {
  inMemoryCache[key] = data;
  localStorage.setItem(key, JSON.stringify(data));
};