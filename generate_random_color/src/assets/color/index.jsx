import './style.css'
import { useState } from 'react';
import { useEffect } from 'react';
function GenerateColor(){
 const [typeOfcolor, setTypeOfColor] = useState('hex');
 const [color,setColor]=useState('#000000');

  function generateNumber(length){
   return Math.floor(Math.random()*length);
 }

  function generateHexColor(){
    const hex=['A','B','C','D','E','F','0','1','2','3','4','5','6','7','8','9'];
    let hexColor='#';
    for(let i=0;i<6;i++){
       hexColor+=hex[generateNumber(hex.length)];
    }
    setColor(hexColor);
 }

 function generateRGBColor(){
   const r=generateNumber(256);
   const g=generateNumber(256);
   const b=generateNumber(256);
   setColor(`rgb(${r},${g},${b})`);
 }

 useEffect(()=>{
   if(typeOfcolor==='hex'){
      generateHexColor();
   }
   else{
      generateRGBColor();
   }
 },[typeOfcolor])
    return (
        <div>
            <div className="color-box" 
                style={{ 
                    backgroundColor: color
                 }}>
                <div className="button-container">
                    <button className="generate-btn" onClick={typeOfcolor==='hex'? generateHexColor:generateRGBColor}>
                        Generate {typeOfcolor.toUpperCase()} Color
                    </button>
                </div>
                <div className="button-container">
                    <button 
                        className={`type-btn ${typeOfcolor === 'hex' ? 'active' : ''}`}
                        onClick={() => setTypeOfColor('hex')}
                    >
                        Hex Color
                    </button>
                    <button 
                        className={`type-btn ${typeOfcolor === 'rgb' ? 'active' : ''}`}
                        onClick={() => setTypeOfColor('rgb')}
                    >
                        RGB Color
                    </button>
                </div>
            </div>
            <div className="color-info">
              <p>{typeOfcolor.toUpperCase()} Color: {color}</p>
            </div>
        </div>
      );
}

export default GenerateColor;