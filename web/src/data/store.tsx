import { createContext, useContext, useState, type ReactNode } from 'react';
import { initialPeople } from './people';
import type { Person } from './types';

// A simple in-memory store so "Add person" really adds someone.
// Later this will be replaced by the server and a database.

interface Store {
  people: Person[];
  addPerson: (p: Person) => void;
  getPerson: (id: string) => Person | undefined;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [people, setPeople] = useState<Person[]>(initialPeople);
  const value: Store = {
    people,
    addPerson: (p) => setPeople((list) => [...list, p]),
    getPerson: (id) => people.find((p) => p.id === id),
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const s = useContext(StoreContext);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}
