import React from 'react';
import { LedgerProvider } from './context/LedgerContext';
import MetricCards from './components/MetricCards';
import TransactionForm from './components/TransactionForm';
import CategoryBreakdown from './components/CategoryBreakdown';
import LedgerTable from './components/LedgerTable';

function App() {
    return (
        <LedgerProvider>
            <div className="app-canvas-frame">
                <header className="app-main-banner">
                    <h1>📊 Expense Tracker <span className="sub-logo">Pro</span></h1>
                </header>

                <MetricCards />

                <div className="dashboard-split-layout">
                    <div className="sidebar-forms-column">
                        <TransactionForm />
                        <CategoryBreakdown />
                    </div>
                    <div className="main-ledger-column">
                        <LedgerTable />
                    </div>
                </div>
            </div>
        </LedgerProvider>
    );
}

export default App;
