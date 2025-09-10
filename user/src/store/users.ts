export type User = { id: number; name: string };

export const createUser = (name: string): User => ({ id: Date.now(), name });
