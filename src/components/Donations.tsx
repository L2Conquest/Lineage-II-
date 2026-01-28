import { useState, useEffect } from 'react'

interface Character {
  id: number
  name: string
  level: number
  class: string
}

interface DonationsProps {
  accountName: string
  characters: Character[]
}

function Donations({ accountName, characters }: DonationsProps) {
  const [donationAmount, setDonationAmount] = useState('')
  const [selectedMethod, setSelectedMethod] = useState('paypal')
  const [selectedCharacter, setSelectedCharacter] = useState<number>(0)
  const [isProcessing, setIsProcessing] = useState(false)

  // Initialize selected character when characters are loaded
  useEffect(() => {
    if (characters.length > 0 && selectedCharacter === 0) {
      setSelectedCharacter(characters[0].id)
    }
  }, [characters, selectedCharacter])

  const donationMethods = [
    { id: 'paypal', name: 'PayPal', icon: '💳' },
    { id: 'crypto', name: 'Cryptocurrency', icon: '₿' },
    { id: 'card', name: 'Credit Card', icon: '💳' },
  ]

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Only allow integers - block dots, commas, and any non-numeric characters except empty string
    if (value === '' || /^\d+$/.test(value)) {
      setDonationAmount(value)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Block decimal separators (period, comma) and 'e', 'E', '+', '-' keys
    if (['e', 'E', '+', '-', '.', ','].includes(e.key)) {
      e.preventDefault()
    }
  }

  const handleDonation = (e: React.FormEvent) => {
    e.preventDefault()
    const amount = Number(donationAmount)
    if (!donationAmount || amount <= 0 || !Number.isInteger(amount)) {
      alert('Please enter a valid integer donation amount')
      return
    }
    
    if (!selectedCharacter) {
      alert('Please select a character to receive the coins')
      return
    }
    
    const character = characters.find(c => c.id === selectedCharacter)
    setIsProcessing(true)
    // Simulate donation processing
    setTimeout(() => {
      alert(`Thank you for your donation of $${donationAmount}! The coins will be sent to ${character?.name || 'selected character'}. Your support helps keep the server running.`)
      setDonationAmount('')
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="max-w-4xl">
      <h3 className="text-3xl font-bold text-gold mb-4">Support the Server</h3>
      <p className="text-gold-light mb-8 text-lg">
        Your donations help us maintain and improve the server. Thank you for your support!
      </p>

      <form onSubmit={handleDonation} className="space-y-8">
        {/* Character Selection */}
        <div>
          <label htmlFor="character-select" className="block text-sm font-medium text-gold mb-2">
            Select Character to Receive Coins
          </label>
          <select
            id="character-select"
            value={selectedCharacter}
            onChange={(e) => setSelectedCharacter(Number(e.target.value))}
            className="w-full px-4 py-3 bg-dark-3 border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
            required
            disabled={characters.length === 0}
          >
            {characters.length > 0 ? (
              characters.map((character) => (
                <option key={character.id} value={character.id}>
                  {character.name} (Level {character.level} - {character.class})
                </option>
              ))
            ) : (
              <option value="">No characters available</option>
            )}
          </select>
          {characters.length === 0 && (
            <p className="mt-2 text-sm text-gold-light/70">Please create a character in-game first.</p>
          )}
        </div>

        {/* Donation Amount */}
        <div>
          <label htmlFor="donation-amount" className="block text-sm font-medium text-gold mb-2">
            Donation Amount (USD) - Integers only
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold z-10">$</span>
            <input
              type="text"
              id="donation-amount"
              value={donationAmount}
              onChange={handleAmountChange}
              onKeyDown={handleKeyDown}
              className="w-full pl-8 pr-4 py-3 bg-dark-3 border border-gold/30 rounded-md text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              placeholder="Enter amount"
              inputMode="numeric"
              required
            />
          </div>
          <p className="mt-1 text-xs text-gold-light/70">Only whole numbers are allowed (no decimals)</p>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-gold mb-3">
            Payment Method
          </label>
          <div className="grid grid-cols-3 gap-4">
            {donationMethods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setSelectedMethod(method.id)}
                className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                  selectedMethod === method.id
                    ? 'border-gold bg-gold/20 text-gold'
                    : 'border-gold/30 text-gold-light hover:border-gold/50'
                }`}
              >
                <div className="text-2xl mb-2">{method.icon}</div>
                <div className="text-sm font-medium">{method.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Donation Info */}
        <div className="bg-dark-3 border border-gold/30 rounded-lg p-4">
          <h4 className="text-gold font-semibold mb-2">Donation Benefits</h4>
          <ul className="text-gold-light text-sm space-y-1">
            <li>• Support server maintenance and improvements</li>
            <li>• Help fund new features and content</li>
            <li>• Contribute to a better gaming experience</li>
            <li>• Receive special in-game rewards (coming soon)</li>
          </ul>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isProcessing}
          className="w-full py-3 bg-gold hover:bg-gold-dark text-dark font-bold rounded-md transition-all duration-200 hover:shadow-lg hover:shadow-gold/50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? 'Processing...' : `Donate $${donationAmount || '0'}`}
        </button>
      </form>
    </div>
  )
}

export default Donations
