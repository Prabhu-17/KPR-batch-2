import { useEffect, useState } from "react"

const Effect = () => {
    const [users,setUsers]=useState([])

    useEffect(()=>{
        async function fetchUsers(){
            const res = await fetch(
              'https://jsonplaceholder.typicode.com/users'
            )
            const data=await res.json();
            setUsers(data)
        }
        fetchUsers()
    },[])
  return (
    <div>    
        <ol>
            {users.map((user)=>(
                <li>{user.name}</li>
            ))}
        </ol>
    </div>
  )
}
export default Effect