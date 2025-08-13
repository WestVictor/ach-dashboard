export function setCache(key: string, value: any, ttlMinutes: number) {
  if (typeof window == "undefined") return

  const now = new Date();
  const item = {
    value,
    expiry: now.getTime() + ttlMinutes * 60 * 1000,
  };
  sessionStorage.setItem(key, JSON.stringify(item));
}

export function getCache(key: string) {
  if (typeof window == "undefined") return null
  
  const itemStr = sessionStorage.getItem(key);
  if (!itemStr) return null;
  
  const item = JSON.parse(itemStr);
  const now = new Date();
  if (now.getTime() > item.expiry) {
    sessionStorage.removeItem(key);
    return null;
  }
  return item.value;
}