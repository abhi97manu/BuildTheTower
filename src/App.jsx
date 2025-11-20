import { useEffect, useState } from 'react'

import './App.css'




function App() {
  //const [count, setCount] = useState(0)

//States
  const [grid, SetGrid] = useState(
    Array.from({ length: 10 }, () => Array.from({ length: 10 }, () => ({
      value: "0",
      Bcolor: ""
    })))
  );

  const [MousePos , setMousePos] = useState({x:0, y:0}) 
//console.log("Grid State: ", grid[8][3].Bcolor)
//Varialbes
  let cellIsSelected = false;
  
 let House2 = [{
  value: "1",
  Bcolor: "red"
 },
{value: "1",
  Bcolor: "red"
},
{
  value: "1",
  Bcolor: "red"
},
{
  value: "1",
  Bcolor: "red"
}]


  //UseEffects

  useEffect(() => {
    
    
  }, [])

  function calcMousePos(event) {
   
    setMousePos({x :event.clientX, y: event.clientY})
  }

  function onGridClick(row, col){
       
        console.log("Clicked on cell: ", row, col)
       
        SetGrid(prevGrid => {
          const newGrid = prevGrid.map(row => [...row]);
          // newGrid[row][col].value = "1";
          // newGrid[row][col].Bcolor = "black";
          newGrid[row].splice(col, 4, ...House2);

         // console.log("grid:" + newGrid[row][col].Bcolor);
          return newGrid;
        }
          //console.log("Previous Value: ", newGrid[row][col])
        );
      

    
  }

  function onHoverCell(row, col){

    SetGrid(prevGrid => {
          const newGrid = prevGrid.map(row => [...row]);
          if(newGrid[row][col].value === "0" )
          newGrid[row][col].Bcolor = "grey";
         
          return newGrid;
          //console.log("Previous Value: ", newGrid[row][col])
        });
    
     
  }

  function onLeaveCell(row, col){
     SetGrid(prevGrid => {
    
          const newGrid = prevGrid.map(row => [...row]);
          if(newGrid[row][col].value === "0" )
          newGrid[row][col].Bcolor = "";
         
          return newGrid;
   
          //console.log("Previous Value: ", newGrid[row][col])
        });
      
  }


  return (
    <>
     <div className="absolute canvas-container bg-red-300 w-full h-full" onMouseMove={calcMousePos}>

        <div id= "Grid-Container" style = {{width:"37em", height:"40em" , gap:"" ,gridTemplateColumns: `repeat(10, 1fr)`, display: "grid"      }} >
          { grid.flatMap((r, row) => 
           
              r.map((c, col) => (
                  <div className={`border border-dashed  h-[4em]` } key={`${row}-${col}`} onClick={()=>onGridClick(row,col)} onMouseEnter={()=>onHoverCell(row,col)} onMouseLeave={()=>onLeaveCell(row,col)} style = {{backgroundColor: grid[row][col].Bcolor}}  >

                  </div>
              ))
           
            
         ) }

        </div>      
     </div>
{/*      
     <div className=' relative w-[3.6em] h-[3.9em] bg-blue-300'  style={{
        transform: `translate(${MousePos.x - 15}px, ${MousePos.y - 15}px)`,
        transition : "transform 0.1s linear"}}
        >
        
     </div> */}

     <div className='absolute top-40 left-40'>
      <h1>Pointer : {MousePos.x}, { MousePos.y} </h1>
     </div>
    </>
  )
}

export default App
