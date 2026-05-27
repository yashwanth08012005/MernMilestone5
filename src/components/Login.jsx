import React , {useState} from 'react';
import './Login.css'
import { useRef } from 'react';
function Login(){
    const [name,setName]=useState("");
    const [pwd,setPass]=useState("");
    const [error,setError]=useState("");
    const msg = useRef();
    function handler(e){
        e.preventDefault();
        var data={"username":name,"password":pwd};
        alert(data.username);
        if (name!="yash")
            msg.current.innerHTML="Invalid username";
        if(!name || !pwd)
            alert("error")
        setError("");
        alert('Login Successful');
    }
    return (
        <div className='login'>
              <h1>Login Form</h1>
                    <h3 ref={msg}></h3>
            <form onSubmit={handler}>
            <label>UserName</label>
            <input type='text'
                value={name}
                required={true}
                onChange={(e)=>setName(e.target.value)} />
            <label>Password</label>
            <input type='password'
             value={pwd}
             required={true}
             onChange={(e)=>setPass(e.target.value)}
             />
            <input type="submit"
              value="Signin"/>
            <input type="reset"
                 value='Reset' />
            </form>
        </div>
    )
}
export default Login;