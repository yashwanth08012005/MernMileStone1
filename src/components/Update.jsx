import React ,{useState} from "react";
import "./Update.css";
import axios from "axios";
function Update()
{
    const [userid,setUserid]=useState();
    const [title,setTitle]=useState("");
    const [body,setBody]=useState("");
    const [id,setId]=useState("");
    function SendPost(e)
    {   e.preventDefault();
        const formdata={"userid":userid,"title":title,"body":body};
        axios.put("https://jsonplaceholder.typicode.com/posts/"+id,formdata)
        .then(res=>alert(res.status))
    }
    return (
        <div className="update">
            <h2> Update A Post</h2>
            <form onSubmit={SendPost}>
                <label htmlFor="">id</label>
                <input type="number" value={id}
                onChange={(e)=>setId(e.target.value)} />
                <label htmlFor="">User ID</label>
                <input type="number" value={userid}
                onChange={(e)=>setUserid(e.target.value)} />
                <label htmlFor="">Title</label>
                <input type="text" value={title}onChange={(e)=>setTitle(e.target.value)} />
                <label htmlFor="">Body</label>
                <textarea value={body}
                  onChange={(e)=>setBody(e.target.value)} />
                <input type="submit" value = "Send" />
            </form>
        </div>

    );
}
export default Update;