import React, { useMemo } from 'react';
import { useLedgerState } from '../context/LedgerContext';

const CategoryBreakdown = () => {
    const ledger = useLedgerState();

    const categoryMetrics = useMemo(() => {
        const totalExpenses = ledger.filter(e => e.type === 'expense').reduce((acc, e) => acc + e.amount, 0);
        const breakdown = {};

        ledger.forEach(entry => {
            if (entry.type === 'income') return;
            breakdown[entry.category] = (breakdown[entry.category] || 0) + entry.amount;
        });

        return Object.entries(breakdown).map(([name, value]) => ({
            name,
            amount: value,
            percentage: totalExpenses > 0 ? Math.round((value / totalExpenses) * 100) : 0
        })).sort((a, b) => b.amount - a.amount);
    }, [ledger]);

    return (
        <div className="component-card">
            <h2>Expense Distribution</h2>
            {categoryMetrics.length === 0 ? (
                <p className="text-muted">No operating debit distribution models present.</p>
            ) : (
                <div className="breakdown-list">
                    {categoryMetrics.map(cat => (
                        <div key={cat.name} className="breakdown-item">
                            <div className="breakdown-meta">
                                <span>{cat.name}</span>
                                <strong>Rs.{cat.amount.toFixed(2)} ({cat.percentage}%)</strong>
                            </div>
                            <div className="progress-bar-track">
                                <div className="progress-bar-fill" style={{ width: `${cat.percentage}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryBreakdown;
