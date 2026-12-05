import useFetch from "./useFetch"

export default function Home() {
    const {data, error, loading} = useFetch("https://jsonplaceholder.typicode.com/posts")

    if(loading)return <h1 className="text-6xl">Loading Home...</h1>
    if(error)return <h1 className="text-6xl">{error}</h1>
  return (
    <div>

        <h2 className="text-3xl">Home Component and Posts Salom hammaga yangi git hub</h2>

        <ul>
            {data.map((post)=>(
                <li key={post.id}> {post.id} --- {post.title} --- {post.body}  </li>
            ))}
        </ul>
      
    </div>
  )
}
