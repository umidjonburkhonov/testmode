import axios from "axios"
import { useEffect, useState } from "react"
const URL = "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app"

export default function App() {
  const [name, setName] =useState("")
  const [email, setEmail] =useState("")
  const [users, setUsers] = useState([])
  const [editId, setEditId] = useState(null)

  const getUsers =  async ()=>{
    try{
      const res = await axios.get(`${URL}/users.json`)
      const data = res.data || {}
      
      const result = Object.entries(data).map(([id, item])=>({
        id,
        ...item
      }))

      setUsers(result)
    }catch(err){
        console.log(err);
    }
  }

  useEffect(()=>{
    getUsers()
  }, [])

  const addUser = async ()=>{
    if(!name.trim() || !email.trim()) return

    try{
      await axios.post(`${URL}/users.json`, {
        name,
        email
      })

      setName("")
      setEmail("")
      getUsers()
      console.log("qushildi post ishladi ");
      
    }catch(err){
        console.log(err);
    }
  }


  const deleteUser = async (id) =>{
      try{
          await axios.delete(`${URL}/users/${id}.json`)
          getUsers()
      }catch(err){
        console.log(err);
      }
  }

  const editUser = async ()=>{
    try{
        await axios.patch(`${URL}/users/${editId}.json`, {
          name,
          email
        })

        setName("")
        setEmail("")
        setEditId(null)
        

        getUsers()
    }catch(err){
      console.log(err);
    }
  }

  const handelSubmit = (user)=>{
    setName(user.name)
    setEmail(user.email)
    setEditId(user.id)
  }

  return (
    <div>

      <h1>Hello Users</h1>

      <input type="text"  value={name} onChange={(e)=> setName(e.target.value)}/>
      <input type="text" value={email} onChange={(e)=> setEmail(e.target.value)} />
   
   {editId   ? (
   <button className="border border-bs-red-800 px-4 py-2 me-3 rounded-2xl" onClick={editUser}>edit</button>
   ): (
   <button className="border border-bs-red-800 px-4 py-2 me-3 rounded-2xl" onClick={addUser}>add button</button>
   )}
      
      <ul>
        {users.map((user)=>(
          <li key={user.id}>
            <span>{user.name} --- {user.email}</span>
            <button className="border border-bs-red-800 ms-3 px-4 py-2 me-3 rounded-2xl" onClick={()=> deleteUser(user.id)}>del</button>
            <button className="border border-bs-red-800 px-4 py-2 me-3 rounded-2xl" onClick={()=> handelSubmit(user)}>edit</button>
            </li>
        ))}
      </ul>
    </div>
  )
}
