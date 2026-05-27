import React ,{useState} from "react";
import "./Send.css";
import axios from "axios";
function Send()
{
    const [userid,setUserid]=useState();
    const [title,setTitle]=useState("");
    const [body,setBody]=useState("");
    function SendPost(e)
    {   e.preventDefault();
        const formdata={"userid":userid,"title":title,"body":body};
        axios.post("https://jsonplaceholder.typicode.com/posts",formdata)
        .then(res=>alert(res.status))
    }
    return (
        <div className="send">
            <h2>Send A Post</h2>
            <form onSubmit={SendPost}>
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
export default Send;