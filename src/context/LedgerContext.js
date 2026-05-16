import React, { createContext, useContext, useReducer, useEffect } from 'react';

export const LEDGER_ACTIONS = {
    ADD_ENTRY: 'LEDGER/ADD_ENTRY',
    DELETE_ENTRY: 'LEDGER/DELETE_ENTRY',
    CLEAR_ALL: 'LEDGER/CLEAR_ALL'
};

const LedgerStateContext = createContext(undefined);
const LedgerDispatchContext = createContext(undefined);

// const SEED_DATA = [
//     { id: 1, title: 'Corporate Contract Retainer', amount: 5200, type: 'income', category: ' Consulting' },
//     { id: 2, title: 'Office Space Rental Lease', amount: 1200, type: 'expense', category: ' Housing' },
//     { id: 3, title: 'Cloud Server Infrastructure', amount: 350, type: 'expense', category: ' Utilities' }
// ];

const SEED_DATA = []

function ledgerReducer(state, action) {
    switch (action.type) {
        case LEDGER_ACTIONS.ADD_ENTRY:
            return [action.payload, ...state];
        case LEDGER_ACTIONS.DELETE_ENTRY:
            return state.filter(entry => entry.id !== action.payload);
        case LEDGER_ACTIONS.CLEAR_ALL:
            return [];
        default:
            return state;
    }
}

// export function ledgerProvider ({children}){ 
//     const [state, dispatch] = useReducer(ledgerReducer, JSON.parse(localStorage.getItem('LEDGER_ENGINE_DATA')) || SEED_DATA)
// }

// commenetd above to avoild localStorage to run on every render and added below lines of code

export function LedgerProvider({ children }) {
    const [state, dispatch] = useReducer(ledgerReducer, [], () => {
        const localCache = localStorage.getItem('LEDGER_ENGINE_DATA');
        return localCache ? JSON.parse(localCache) : SEED_DATA;
    });

    useEffect(() => {
        localStorage.setItem('LEDGER_ENGINE_DATA', JSON.stringify(state));
    }, [state]);

    return (
        <LedgerStateContext.Provider value={state}>
            <LedgerDispatchContext.Provider value={dispatch}>
                {children}
            </LedgerDispatchContext.Provider>
        </LedgerStateContext.Provider>
    );
}

export function useLedgerState() {
    const context = useContext(LedgerStateContext);
    if (context === undefined) throw new Error('useLedgerState requires a parent LedgerProvider.');
    return context;
}

export function useLedgerDispatch() {
    const context = useContext(LedgerDispatchContext);
    if (context === undefined) throw new Error('useLedgerDispatch requires a parent LedgerProvider.');
    return context;
}
