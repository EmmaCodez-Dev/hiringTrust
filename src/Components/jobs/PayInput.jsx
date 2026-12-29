const PayInput = ({pay, currency, onPayChange, onCurrencyChange}) => {
    return (
        // Pay Section
        <div className="flex flex-col gap-2 md:flex-row">
            {/* Currency Section */}
            <select
                aria-label="Currency"
                value={currency}
                onChange={(ev) => onCurrencyChange(ev.target.value)}
                className="rounded-lg border border-line bg-white p-2 text-ink"
            >
                <option value="NGN">₦ Naira</option>
                <option value="USD">$ US Dollar</option>
            </select>

            {/* Amount Section */}
            <input
                type="number"
                min="0"
                aria-label="Monthly pay"
                placeholder="Monthly pay"
                value={pay}
                onChange={(ev) => onPayChange(ev.target.value)}
                className="rounded-lg border border-line bg-white p-2 text-ink md:flex-1"
            />
        </div>
    )
}

export default PayInput