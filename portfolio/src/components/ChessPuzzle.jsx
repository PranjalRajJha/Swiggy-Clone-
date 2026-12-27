import { useState } from 'react'
import {
  FaChessBishop,
  FaChessKing,
  FaChessKnight,
  FaChessPawn,
  FaChessQueen,
  FaChessRook,
} from 'react-icons/fa6'
import { chessPuzzle } from '../data/portfolio.js'

const pieceIcons = {
  k: FaChessKing,
  q: FaChessQueen,
  r: FaChessRook,
  b: FaChessBishop,
  n: FaChessKnight,
  p: FaChessPawn,
}

// Turns a FEN string into 64 squares. Numbers in FEN mean "this many empty squares",
// uppercase letters are white pieces and lowercase letters are black pieces.
function readBoard(fen) {
  const squares = []
  for (const char of fen.replaceAll('/', '')) {
    if (Number(char)) {
      for (let i = 0; i < Number(char); i++) squares.push(null)
    } else {
      squares.push(char)
    }
  }
  return squares
}

function squareName(index) {
  return 'abcdefgh'[index % 8] + (8 - Math.floor(index / 8))
}

export default function ChessPuzzle({ children }) {
  const [picked, setPicked] = useState(null)
  const solved = Boolean(picked?.correct)
  const board = readBoard(solved ? chessPuzzle.solved : chessPuzzle.start)

  return (
    <div className="card mt-12 grid gap-8 p-5 sm:p-8 md:grid-cols-[20rem_1fr] md:items-center lg:grid-cols-[24rem_1fr] lg:gap-14">
      <div
        role="img"
        aria-label={chessPuzzle.description}
        className="order-last grid grid-cols-8 self-center overflow-hidden rounded-md md:order-first"
      >
        {board.map((piece, index) => {
          const isLight = (Math.floor(index / 8) + index) % 2 === 0
          const highlighted = solved && chessPuzzle.solvedSquares.includes(squareName(index))
          const Icon = piece && pieceIcons[piece.toLowerCase()]
          const isWhitePiece = piece === piece?.toUpperCase()

          return (
            <div
              key={index}
              className={`flex aspect-square items-center justify-center ${
                highlighted ? 'bg-[#d3c56b]' : isLight ? 'bg-board-light' : 'bg-board-dark'
              }`}
            >
              {Icon && <Icon className={`h-[64%] w-[64%] ${isWhitePiece ? 'text-white' : 'text-page'}`} />}
            </div>
          )
        })}
      </div>

      <div>
        {children}

        <p className="mt-8">{chessPuzzle.caption}</p>
        <div className="mt-3 grid max-w-sm grid-cols-4 gap-2" role="group" aria-label="Choose White's move">
          {chessPuzzle.moves.map((option) => {
            const isPicked = picked?.move === option.move
            return (
              <button
                key={option.move}
                type="button"
                aria-pressed={isPicked}
                onClick={() => setPicked(option)}
                className={`rounded-md border py-2 font-mono text-sm transition-colors ${
                  isPicked
                    ? 'border-accent text-accent'
                    : 'border-line-strong text-muted hover:border-faint hover:text-ink'
                }`}
              >
                {option.move}
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="mt-4 min-h-12 max-w-lg leading-6 text-muted">
          {picked?.reply}
        </p>
      </div>
    </div>
  )
}
