import { useState } from "react"
import Data from './data.js'
import './style.css'

function Accordian(){
    const [selected, setSelected] = useState(null);
    const [multiple,setMultiple]=useState([]);
    const [enableMultiSelection,setEnableMultiSelection]=useState(false);

    function handelSingleSelection(id){
        setSelected(selected === id ? null : id);
    }

    function handelMultipleSelection(id){
       let copyMultiple=[...multiple];
       const findIndexOfCurrentId=copyMultiple.indexOf(id);
         if(findIndexOfCurrentId !== -1){
            copyMultiple.splice(findIndexOfCurrentId, 1);
         }else{
            copyMultiple.push(id);
         }
         setMultiple(copyMultiple);

    }
    return (
       <div className="accordian-container">
        <div className="multiple-selection">
          <button 
            className={`multi-button ${enableMultiSelection ? 'active' : ''}`} 
            onClick={()=>setEnableMultiSelection(!enableMultiSelection)}
          >
            {enableMultiSelection ? 'Disable Multiple Selection' : 'Enable Multiple Selection'}
          </button>
          </div>
           <div className='accordian'>
            {Data && Data.length === 0 ? <div>No Data Found</div> : Data.map(item => (
                <div key={item.id} className="card" 
                onClick={enableMultiSelection?()=>
                handelMultipleSelection(item.id):
                ()=>handelSingleSelection(item.id)}>
                    <h2>{item.question}</h2>
                    <span>+</span>
                    <div>
                        {enableMultiSelection ? 
                            (multiple.includes(item.id) ? 
                                <p className="answer">{item.answer}</p> 
                                : null)
                            :
                            (selected===item.id ? 
                                <p className="answer">{item.answer}</p> 
                                : null)
                        }
                    </div>
                </div>
            ))}
            </div>
       </div >
    )
}

export default Accordian