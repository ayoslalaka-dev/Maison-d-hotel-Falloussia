'use client';

import { useState, useEffect } from 'react';

const currencies = [
    { code: 'MAD', symbol: 'DH', label: 'Dirham Marocain', rate: 1 },
    { code: 'EUR', symbol: '€', label: 'Euro', rate: 10.85 }, // Simulated rates
    { code: 'USD', symbol: '$', label: 'US Dollar', rate: 9.95 },
    { code: 'GBP', symbol: '£', label: 'British Pound', rate: 12.65 },
];

export default function CurrencyConverter() {
    const [amount, setAmount] = useState<number>(0);
    const [selectedCurrency, setSelectedCurrency] = useState(currencies[1]); // Default EUR
    const [convertedAmount, setConvertedAmount] = useState<number>(0);

    useEffect(() => {
        setConvertedAmount(amount * selectedCurrency.rate);
    }, [amount, selectedCurrency]);

    return (
        <div className="currency-converter card">
            <div className="converter-header">
                <h4>Convertisseur de Devises</h4>
                <p>Estimez votre séjour en Dirhams (MAD)</p>
            </div>

            <div className="converter-body">
                <div className="input-group">
                    <input
                        type="number"
                        placeholder="Montant"
                        value={amount || ''}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className="form-input"
                    />
                    <select
                        value={selectedCurrency.code}
                        onChange={(e) => setSelectedCurrency(currencies.find(c => c.code === e.target.value) || currencies[1])}
                        className="form-input"
                    >
                        {currencies.map(c => (
                            <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
                        ))}
                    </select>
                </div>

                <div className="conversion-result">
                    <span className="result-label">Estimation :</span>
                    <span className="result-value">{convertedAmount.toFixed(2)} DH</span>
                </div>
            </div>

            <style jsx>{`
        .currency-converter {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          margin-top: 2rem;
          max-width: 400px;
          border: 1px solid var(--color-sand);
        }
        .converter-header h4 {
          margin: 0;
          color: var(--color-primary);
          font-family: var(--font-heading);
        }
        .converter-header p {
          font-size: 0.8rem;
          color: var(--color-gray);
          margin: 0.25rem 0 1rem;
        }
        .input-group {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .form-input {
          padding: 0.6rem;
          border: 1px solid #f7f7f7ff;
          border-radius: 6px;
          color : black;
        }
        .conversion-result {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px dashed #eee;
        }
        .result-label {
          font-size: 0.9rem;
          color: var(--color-gray);
        }
        .result-value {
          font-weight: 700;
          font-size: 1.2rem;
          color: red;
        }
      `}</style>
        </div>
    );
}
