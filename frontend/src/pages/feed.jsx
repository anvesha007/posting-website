import React, {useState, useEffect} from 'react'
import axios from 'axios'
const feed=()=>{
    const [posts, setPosts]=useState([])
    useEffect(()=>{
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            console.log("API DATA:", res.data);
            
            setPosts(res.data.result)
            
        })
        .catch((err) => {
            console.log(err)
        })
    },[])
    return (
        <section className='feed-section'>
    {
        posts.length>0?(
            posts.map((post)=>(
                <div key={post._id} className='post-card'>
                    <img src={post.image} alt={post.caption} />
                    <p>{post.caption}</p>
                </div>
            ))
        ):(
            <h1>no post available</h1>
        )
    }
        </section>
    )
}
export default feed