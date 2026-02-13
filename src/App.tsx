import { useState } from 'react';

const WORDS = ['table', 'chair', 'break', 'papal', 'drown', 'trick', 'train', 'plane', 'voice', 'spoon'];

type Status = 'matching' | 'misplaced' | 'absent';

interface GuessChar {
  char: string;
  status: Status | null;
}

const statusClass: Record<Status, string> = {
  matching: 'text-green-500 border-green-500 bg-green-100',
  misplaced: 'text-orange-400 border-orange-400 bg-orange-100',
  absent: 'text-gray-400 border-gray-400',
};

export default function App() {
  const [win, setWin] = useState(false);
  const [word, setWord] = useState(WORDS[Math.floor(Math.random() * WORDS.length)]);
  const [guess, setGuess] = useState('');
  const [guesses, setGuesses] = useState<GuessChar[][]>([]);

  const handleClick = () => {
    if (guess.length !== 5 || win || guesses.length === 6) return;
    const checkedGuess: GuessChar[] = [];
    const letterCount: Record<string, number> = {};
    for (let i = 0; i < 5; i++) {
      const letter = word[i];
      letterCount[letter] = (letterCount[letter] || 0) + 1;
    }
    for (let i = 0; i < 5; i++) {
      if (guess[i] === word[i]) {
        checkedGuess[i] = { char: guess[i], status: 'matching' };
        letterCount[guess[i]]--;
      } else {
        checkedGuess[i] = { char: guess[i], status: null };
      }
    }
    if (checkedGuess.every((char) => char.status === 'matching')) {
      setWin(true);
    }
    for (let i = 0; i < 5; i++) {
      if (checkedGuess[i].status) continue;
      const letter = guess[i];
      if (letterCount[letter] > 0) {
        checkedGuess[i].status = 'misplaced';
        letterCount[letter]--;
      } else {
        checkedGuess[i].status = 'absent';
      }
    }
    setGuesses((prev) => [...prev, checkedGuess]);
    setGuess('');
  };

  const handleReset = () => {
    setGuess('');
    setGuesses([]);
    setWord(WORDS[Math.floor(Math.random() * WORDS.length)]);
    setWin(false);
  };

  return (
    <div className="flex flex-col justify-center items-center gap-4">
      <span>Type a 5 letter word</span>
      <form onSubmit={(e) => { e.preventDefault(); handleClick(); }} className="flex flex-row gap-2">
        <input
          className="border rounded p-1 bg-gray-100"
          type="text"
          value={guess}
          onChange={(e) => setGuess(e.target.value.toLowerCase().replace(/[^a-z]/g, '').slice(0, 5))}
          disabled={win || guesses.length === 6}
        />
        <button type="submit" className="border rounded p-1">Submit</button>
        <button type="button" className="border rounded p-1" onClick={handleReset}>New word</button>
      </form>
      <div>
        {guesses.map((item, index) => (
          <div key={index} className="flex flex-row">
            {item.map(({ char, status }, charIndex) => (
              <div key={charIndex} className={statusClass[status || 'absent'] + " font-bold flex items-center justify-center m-1 border border-gray-400 rounded p-1 w-12 h-12"}>
                {char.toUpperCase()}
              </div>
            ))}
          </div>
        ))}
      </div>
      {win && <span>You win</span>}
      {guesses.length === 6 && !win && <span>You lose - the word was "{word}"</span>}
    </div>
  );
}