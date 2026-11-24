

export type FavAction = { type: 'toggle'; id: string } | { type: 'clear' };

export function favReducer(state: string[], action: FavAction): string[] {
  switch (action.type) {
    case 'toggle':
      return state.includes(action.id)
        ? state.filter((x) => x !== action.id) // remove it
        : [...state, action.id];               // add it (new array!)
    case 'clear':
      return [];
  }
}

