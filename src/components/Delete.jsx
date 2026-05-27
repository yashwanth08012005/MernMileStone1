import React ,{useState} from "react";
import "./Update.css";
import axios from "axios";
function Delete()
{
    const [id,setId]=useState("");
    function SendPost(e)
    {   e.preventDefault();
        axios.delete("https://jsonplaceholder.typicode.com/posts/"+id).then(res=>alert(res.status))
    }
    return (
        <div className="update">
            <h2> Delete A Post</h2>
            <form onSubmit={SendPost}>
                <label htmlFor="">id</label>
                <input type="number" value={id}
                onChange={(e)=>setId(e.target.value)} />
                <input type="submit" value = "Delete" />
            </form>
        </div>

    );
}
export default Delete;