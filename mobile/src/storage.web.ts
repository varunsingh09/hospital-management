/** In the browser the login ends with the tab: other people may use the same computer. */
export const storage = { get: async (k: string) => sessionStorage.getItem(k), set: async (k: string, v: string) => sessionStorage.setItem(k, v), remove: async (k: string) => sessionStorage.removeItem(k) };
