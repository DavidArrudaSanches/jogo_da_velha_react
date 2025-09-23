import { useState } from 'react'
import styles from "./App.module.css"
import Square from './components/Square'
import CalculateWinner from './utils/calculateWinner'
import Board from './components/Board'
import Game from './components/Game'

export default function App(){
  return (
    <>
      <Game/>
    </>
  )
}
