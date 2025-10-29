import { useState } from 'react';
import axios from 'axios';
import './Login.css'

const Login = () =>{
    const [regno, setRegno] = useState("");
    const [pass, setPass] = useState("");

    async function login(regno, pass){
        try{
            const response = await axios.post("http://localhost:3000/StudERP/login", {
                regno: regno,
                password: pass
            });
            console.log(response.data);
        }
        catch(err){
            console.log("Error in fetching api: ", err);
        }
    }

    return(        <>
        <div className="body">
        <div className="container-fluid w-100">
            <div className="bglogin container w-75">
                <div className="logincard d-flex justify-space-between align-items-center my-0">
                    <div className="left w-75 h-100">
                        <img src="https://erp.sjctni.edu/StudERP/login/assets/images/8.jpg" alt="SJC logo"></img>
                    </div>
                    <div className="right w-50 p-3">
                        <div className="logo">
                            <img src="https://sjctni.edu/img/logo/sjcbanner_10.png" alt="logo"></img>
                            <h2 className='text-warning h4 my-3 mx-3'>Student Login</h2>
                        </div>
                        <div className="d-flex flex-column gap-2">
                            <div className="form-group px-3">
                                <input type="text" name="userid" id="userid" className="userid w-100" placeholder="Register Number" onChange={(e)=>setRegno(e.target.value)}/>
                                <p id="warning1"></p>
                            </div>
                            <div className="form-group px-3">
                                <input type="password" name="pass" id="pass" className="pass w-100" placeholder="Password" onChange={(e)=>setPass(e.target.value)}/>
                                <p id="warning2"></p>
                            </div>
                            <div className="form-group px-3">
                                <button type="submit" className="btn btn-warning text-light w-100 py-2" id="loginbtn" onClick={()=>login(regno,pass)}>Login</button>
                            </div>
                            <div className="form-group px-3 mt-5">
                                <a href="#">
                                    <p className='text-light'>Forget Password</p>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
        </>
    )
}

export default Login;