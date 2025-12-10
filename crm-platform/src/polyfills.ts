// Polyfill for crypto.getRandomValues
if (typeof global !== 'undefined' && typeof global.crypto === 'undefined') {
  // @ts-ignore
  global.crypto = {
    getRandomValues: function (array: Uint8Array | any) {
      for (let i = 0; i < array.length; i++) {
        array[i] = Math.floor(Math.random() * 256);
      }
      return array;
    }
  };
}

if (typeof window !== 'undefined' && typeof window.crypto === 'undefined') {
  // @ts-ignore
  window.crypto = {
    getRandomValues: function (array: Uint8Array | any) {
      for (let i = 0; i < array.length; i++) {
        array[i] = Math.floor(Math.random() * 256);
      }
      return array;
    }
  };
}

// Define Buffer if it's not available
if (typeof window !== 'undefined' && typeof (window as any).Buffer === 'undefined') {
  (window as any).Buffer = {
    // Minimal Buffer implementation
  };
}