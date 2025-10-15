import React, {useState} from 'react'
import {createUserWithEmailAndPassword} from 'firebase/auth'
import {auth} from '../../firebase.js'

const SignUp = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState("");

    function register(e) {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
    }
        createUserWithEmailAndPassword(auth, email, password).then((user) => {
            console.log(user);
            setError("");
            setEmail('');
            setPassword('');
            setConfirmPassword('');
        }).catch((error) => setError(error));
    }
    return (
        <div> 
        <form onSubmit={register}>
            <h2>Create an account</h2>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />
            {error && <p style={{color: 'red'}}>{error.message}</p>}
            <button>Create</button>
        </form>
        </div>
    );
};


export default SignUp
