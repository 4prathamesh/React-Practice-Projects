import React, { useEffect } from "react";
import axios from "axios"; 
import { useState } from "react";
import Card from "./components/Card";
const App = () => {
  const [userData,setuserData] = useState([]);
  const [index,setIndex] = useState(1);

  const getData = async () => {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)

      setuserData(response.data);
      console.log(response.data);
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = 'Loding....';
  if(userData.length > 0)
  {
    printUserData = userData.map(function(elem,idx){
      return <div key={idx} >
          <Card  elem={elem} />
      </div>
    })
  }

  return(
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      {/* <button 
        onClick={getData}
        className="bg-green-600  active:scale-95 mb-3 px-5 py-2 rounded text-white">
        get data
      </button> */}
      <div className="flex h-[82%] flex-wrap gap-4 p-2">
        {printUserData}
      </div>
      <div className="flex justify-center gap-6 items-center p-4">
        <button className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-back rounded px-5 py-3"
          onClick={() =>{
            if(index>1){
              setuserData([])
              setIndex(index-1);
              
            }
            
          }}>
            Prev
        </button>
        <h4>Page {index}</h4>
        <button className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-back rounded px-5 py-3"
          onClick={() =>{
            setuserData([])
            setIndex(index+1);
          }}>
            Next
        </button>
      </div>
    </div>
  )
}

export default App