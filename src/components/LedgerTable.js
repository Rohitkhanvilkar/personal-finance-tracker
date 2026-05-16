import React, { useState, useMemo } from 'react';
import { useLedgerState, useLedgerDispatch, LEDGER_ACTIONS } from '../context/LedgerContext';

const LedgerTable = () => {
    const ledger = useLedgerState();
    const dispatch = useLedgerDispatch();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    console.log(ledger);
    
    const filteredEntries = useMemo(() => {
        return ledger.filter(entry => {
            const matchesType = filter === 'all' || entry.type === filter;
            const matchesSearch = entry.title.toLowerCase().includes(search.toLowerCase().trim());
            return matchesType && matchesSearch;
        });
    }, [ledger, filter, search]);

    return (
        <div className="component-card ledger-table-card">
            <div className="ledger-header-row">
                <h2>Audit Ledger Records</h2>
                <div className="filter-controls-group">
                    <input
                        type="text" placeholder="Search title..." className="search-box-input"
                        value={search} onChange={e => setSearch(e.target.value)}
                    />
                    <select value={filter} onChange={e => setFilter(e.target.value)} className="select-dropdown">
                        <option value="all">All Logs</option>
                        <option value="income">Credits Only</option>
                        <option value="expense">Debits Only</option>
                    </select>
                </div>
            </div>

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Type</th>
                            <th className="text-right">Value</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredEntries.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center text-muted">No transactional entries match your criteria.</td>
                            </tr>
                        ) : (
                            filteredEntries.map(entry => (
                                <tr key={entry.id}>
                                    <td><strong>{entry.title}</strong></td>
                                    <td><span className="table-category-tag">{entry.category}</span></td>
                                    <td>
                                        <span className={`badge ${entry.type === 'income' ? 'bg-success-subtle' : 'bg-danger-subtle'}`}>
                                            {entry.type.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className={`text-right font-mono ${entry.type === 'income' ? 'text-success' : 'text-danger'}`}>
                                        {entry.type === 'income' ? '+' : '-'}Rs.{entry.amount.toFixed(2)}
                                    </td>
                                    <td className="text-center">
                                        <button
                                            className="btn-delete"
                                            onClick={() => dispatch({ type: LEDGER_ACTIONS.DELETE_ENTRY, payload: entry.id })}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LedgerTable;
