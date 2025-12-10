import { useEffect, useState } from "react"

const State = () => {
    const [count,setCount]=useState(0)
    const [like,setLike]=useState(0)

    useEffect(()=>{
        console.log("mounted")
        return(
            console.log("unmounted")    
        )
    },[])
  return (
    <div>
        <h1>Count:{count}</h1>
        <button onClick={()=>setCount(count+1)}>Increase</button>
        <h1>Likes {like}</h1>
        <button onClick={()=>setLike(like+1)}>👍</button>
        <button onClick={()=>setLike(like-1)}>👎</button>

    </div>
  )
}
export default State