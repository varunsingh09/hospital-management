export const confirm = (title: string, detail: string, _action: string, run: () => void) => { if (window.confirm(`${title}\n${detail}`)) run(); };
