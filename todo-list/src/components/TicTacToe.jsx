import React from 'react'
import './TicTacToe.css'
import circle_icon from '../assets/circle.png'
import cross_icon from '../assets/cross.png'
import { useState } from 'react';

let Data=["", "", "", "", "", "", "", "", "", ];
const TicTacToe =()=>{


let[count,setCount]=useState(0);
let[lock,setLock]=useState(false);

const toggle=(e,num)=>{
if(lock){
    return 0
}
if(count%2==0){
e.target.innerHTML=`<img src=${cross_icon} alt="cross" class="cross">`
Data[num]="cross";
setCount(++count);
}else{
e.target.innerHTML=`<img src=${circle_icon} alt="circle" class="circle">`
Data[num]="circle";
setCount(++count);
}
checkWinner();
if(count===8 && !lock){
    alert("It's a draw!");
}

}

const checkWinner= ()=>{
    if(Data[0]===Data[1] && Data[1]===Data[2] && Data[0]!==""){
       setLock(true);
       alert(`${Data[2]} wins!`);
    }else if(Data[3]===Data[4] && Data[4]===Data[5] && Data[3]!==""){
        setLock(true);
        alert(`${Data[3]} wins!`);
    }else if(Data[6]===Data[7] && Data[7]===Data[8] && Data[6]!==""){
        setLock(true);
        alert(`${Data[6]} wins!`);
    }else if(Data[0]===Data[3] && Data[3]===Data[6] && Data[0]!==""){
        setLock(true);
        alert(`${Data[0]} wins!`);
    }else if(Data[1]===Data[4] && Data[4]===Data[7] && Data[1]!==""){
        setLock(true);
        alert(`${Data[1]} wins!`);
    }else if(Data[2]===Data[5] && Data[5]===Data[8] && Data[2]!==""){
        setLock(true);
        alert(`${Data[2]} wins!`);
    }else if(Data[0]===Data[4] && Data[4]===Data[8] && Data[0]!==""){
        setLock(true);
        alert(`${Data[0]} wins!`);
    }else if(Data[2]===Data[4] && Data[4]===Data[6] && Data[2]!==""){
        setLock(true);
        alert(`${Data[2]} wins!`);
    }
}




    return(
        <div className='container'>
            <h1 className='title'>Tic Tac Toe in <span> React</span></h1>
            <div className='board'>
             <div className='row1'>
                <div className='cell' onClick={(e)=>{toggle(e,0)}}></div>
                <div className='cell' onClick={(e)=>{toggle(e,1)}}></div>
                <div className='cell' onClick={(e)=>{toggle(e,2)}}></div>
             </div>
             <div className='row2'>
                <div className='cell' onClick={(e)=>{toggle(e,3)}}></div>
                <div className='cell' onClick={(e)=>{toggle(e,4)}}></div>
                <div className='cell' onClick={(e)=>{toggle(e,5)}}></div>
             </div>
             <div className='row3'>
                <div className='cell' onClick={(e)=>{toggle(e,6)}}></div>
                <div className='cell' onClick={(e)=>{toggle(e,7)}}></div>
                <div className='cell' onClick={(e)=>{toggle(e,8)}}></div>
             </div>
            </div>
            <button className='reset-button'>Reset</button>
        </div>
    )
}


export default TicTacToe