/**
 * DSA Power Systems — Data Store (No-Module Version)
 * localStorage + BroadcastChannel for real-time cross-tab sync
 */

const DSA_Store = (() => {
  let _channel = null;
  const _listeners = [];

  try {
    _channel = new BroadcastChannel('dsa-power-sync');
    _channel.onmessage = (event) => {
      if (event.data && event.data.type === 'store-update') {
        _listeners.forEach(cb => cb(event.data.key));
      }
    };
  } catch (e) {
    console.warn('[DSA] BroadcastChannel not supported');
  }

  return {
    get(key) {
      try {
        const raw = localStorage.getItem(`dsa_${key}`);
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    },
    set(key, value) {
      try {
        localStorage.setItem(`dsa_${key}`, JSON.stringify(value));
        if (_channel) _channel.postMessage({ type: 'store-update', key });
      } catch (e) { console.error('Store.set:', e); }
    },
    onUpdate(callback) {
      _listeners.push(callback);
    }
  };
})();
