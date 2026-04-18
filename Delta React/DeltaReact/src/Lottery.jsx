import {useState,React} from 'react'
import { genTicket,sum } from './helper';
import Ticket from './Ticket';
import Button from './Button';

export default function Lottery({n=3,winCondition}) {
  let [ticket,setTicket]=useState(genTicket(n));
  let isWinning=winCondition(ticket);
  let buyTicket=()=>{
    setTicket(genTicket(n));
  }
  return (
    <div>
      <h1>Lottery Game</h1>
      <Ticket ticket={ticket}/>
      &nbsp;&nbsp;
      <Button action={buyTicket}/>
      <h3>{isWinning?"Congratulation,You Won!!":""}</h3>
    </div>
  )
}
