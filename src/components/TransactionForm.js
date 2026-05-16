import React, { useState } from 'react';
import { useLedgerDispatch, LEDGER_ACTIONS } from '../context/LedgerContext';

const CATEGORIES = ['Job', 'House Rent', 'Utilities', 'Groceries', 'Entertainment', 'Others'];

const TransactionForm = () => {
    const dispatch = useLedgerDispatch();
    const [form, setForm] = useState({ title: '', amount: '', type: 'expense', category: 'Job' });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.title.trim() || !form.amount || parseFloat(form.amount) <= 0) return;

        dispatch({
            type: LEDGER_ACTIONS.ADD_ENTRY,
            payload: {
                id: Date.now(),
                title: form.title.trim(),
                amount: parseFloat(form.amount),
                type: form.type,
                category: form.category
            }
        });

        setForm({ title: '', amount: '', type: 'expense', category: '' });
    };

    return (
        <div className="component-card">
            <h2>Record Transaction</h2>
            <form onSubmit={handleSubmit} className="stack-form">
                <div className="form-group">
                    <label>Description Name</label>
                    <input
                        type="text" required placeholder="e.g., AWS Cloud Bill"
                        value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label>Value (Rs. INR)</label>
                    <input
                        type="number" required step="0.01" min="0.01" placeholder="0.00"
                        value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label>Operational Paradigm</label>
                    <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                        <option value="expense">Debit (Expense)</option>
                        <option value="income">Credit (Income)</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Target Bucket Category</label>
                    <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                        {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>
                <button type="submit" className="btn-primary">Commit Entry</button>
            </form>
        </div>
    );
};

export default TransactionForm;
