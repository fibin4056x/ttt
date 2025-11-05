import React, { useState } from "react";

function useCounter(){
    const [state,setstate]=useState(0)

    const handle=()=>{
        setstate(state+1)
    }
    const handeled=()=>{
        setstate(state-1)
    }
    return {handle,handeled,state}
}   
export default useCounter;