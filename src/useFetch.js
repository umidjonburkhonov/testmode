import { useEffect, useState } from "react"

export default function useFetch(url) {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    useEffect(()=>{
        const getData = async ()=>{
            try{
                setLoading(true)
                setError(null)

                const res = await fetch(url)

                if(!res.ok){
                    throw new Error("API ishlagani yuq")
                }

                const result = await res.json()
                setData(result)
            }catch(err){
                setError(err.message)
            }finally{
                setLoading(false)
            }
        }

        getData()
    },[url])

  return {error, loading, data}
}
