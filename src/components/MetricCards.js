import React from 'react';
import { useLedgerState } from '../context/LedgerContext';

const MetricCards = () => {
    const ledger = useLedgerState();

    const income = ledger.filter(e => e.type === 'income').reduce((acc, e) => acc + e.amount, 0);
    const expenses = ledger.filter(e => e.type === 'expense').reduce((acc, e) => acc + e.amount, 0);
    const netBalance = income - expenses;

    return (
        <div className="metrics-grid">
            <div className="metric-card balance">
                <label>Net Working Capital</label>
                <h3>Rs.{netBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
            </div>
            <div className="metric-card income-pill">
                <label>Total Revenue</label>
                <h3 className="text-success">+Rs.{income}</h3>
            </div>
            <div className="metric-card expense-pill">
                <label>Operating Debits</label>
                <h3 className="text-danger">-Rs.{expenses}</h3>
            </div>
        </div>
    );
};

export default MetricCards;
