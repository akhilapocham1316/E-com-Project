import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { Navigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const navigate = useNavigate();

    const onSubmitSuccess = (jwtToken) => {
        Cookies.set("jwt_token", jwtToken, { expires: 30 })
        toast.success('Login Successfully!', { autoClose: 1000 });
        setTimeout(() => {
            navigate('/');
        }, 2000)
    }

    const submitForm = async (event) => {
        event.preventDefault();
        const userDetails = { username, password };
        const url = 'https://apis.ccbp.in/login';
        const options = {
            method: 'POST',
            body: JSON.stringify(userDetails),
        };
        const response = await fetch(url, options);
        const data = await response.json();
        console.log(data)
        if (response.ok === true) {
            // toast.success("Loggin Sucessfull", { autoClose: 1000 })
            onSubmitSuccess(data.jwt_token);
        }
        else {
            setErrorMsg("Username and password didn't match");
            toast.warning("Username and password didn't match", { autoClose: 1000 })
        }
    };

    const jwtToken = Cookies.get('jwt_token');

    useEffect(() => {
        if (jwtToken !== undefined) {
            return <Navigate to="/" />
        }
    },[])

    return (
        <>
            <ToastContainer />
            <div className="login-form-container container-fluid mb-5">
                <div className='row'>
                    <div className='col-7'>
                        <img
                            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
                            className="login-image img-fluid"
                            alt="website login"
                            style={{ width: "800px" }}
                        />
                    </div>
                    <div className='col-5'>
                        <form className="form-container shadow p-5" onSubmit={submitForm}>
                            <img
                                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                                className="mb-3 d-flex mx-auto"
                                alt="website logo" style={{ width: "130px" }}
                            />
                           
                            <div>
                                <label className="form-label mb-1" htmlFor="username">
                                    USERNAME
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    className="form-control mb-3"
                                    value={username}
                                    // onChange={onChangeUsername}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder='your-email@gmail.com'
                                />
                            </div>
                            <div>
                                <label className="form-label mb-1" htmlFor="password">
                                    PASSWORD
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    className="form-control mb-1"
                                    value={password}
                                    // onChange={onChangePassword}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder='your Password'
                                />
                            </div>

                            {errorMsg && <p className='text-danger'>*{errorMsg}</p>}
                            <button type="submit" className="btn btn-primary d-flex mx-auto mt-3">
                                Login
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default LoginForm;


// const onChangeUsername = (event) => {
    //     setUsername(event.target.value);
    // };

    // const onChangePassword = (event) => {
    //     setPassword(event.target.value);
    // };

   
    // const renderUsernameField = () => {
    //     return (
    //         <>
    //             <label className="form-label mb-1" htmlFor="username">
    //                 USERNAME
    //             </label>
    //             <input
    //                 type="text"
    //                 id="username"
    //                 className="form-control mb-3"
    //                 value={username}
    //                 // onChange={onChangeUsername}
    //                 onChange={(e) => setUsername(e.target.value)}
    //                 placeholder='your-email@gmail.com'
    //             />
    //         </>
    //     );
    // };

    //  {/* <div>{renderUsernameField()}</div>
    //  <div>{renderPasswordField()}</div> */}