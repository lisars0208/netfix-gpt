import { useState, useRef } from 'react';
import Header from './Header';
import { checkValidation } from '../utils/validate';

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const [erroMessage, setErroMessage] = useState(null);
    const email = useRef(null);
    const password = useRef(null);
const name = useRef(null);
    const handleButtonClick = () => {
        const message=checkValidation(email.current.value, password.current.value,name.current.value);
        setErroMessage(message);
    };
 
    const toggleSigninForm = () => {
        setIsSignInForm(!isSignInForm);
    };

    return (
        <div>
            <Header />
            <img src="/img/Netflix-bg.jpg" alt="background" className="absolute" />
            <form
                onSubmit={(e) => e.preventDefault()}
                className="bg-black absolute p-6 w-3/12 my-36 mx-auto right-0 left-0 text-white bg-opacity-80"
            >
                <h1 className="font-bold text-3xl py-4">
                    {isSignInForm ? "Sign In" : "Sign Up"}
                </h1>

                {!isSignInForm && (
                    <input
                    ref={name}
                        type="text"
                        placeholder="Full Name"
                        className="p-4 my-4 w-full bg-gray-900 rounded-md"
                    />
                )}

                <input
                    ref={email}
                    type="text"
                    placeholder="Email Address"
                    className="p-4 my-4 w-full bg-gray-900 rounded-md"
                />

                <input
                    ref={password}
                    type="password"
                    placeholder="Password"
                    className="p-4 my-4 w-full bg-gray-900 rounded-md"
                />
                <p className='text-red-500 font-bold text-lg'>{erroMessage}</p>
                <button
                    type="button"
                    className="p-4 my-6 bg-red-700 w-full rounded-md"
                    onClick={handleButtonClick}
                >
                    {isSignInForm ? "Sign In" : "Sign Up"}
                </button>

                <p className="py-4 cursor-pointer" onClick={toggleSigninForm}>
                    {isSignInForm
                        ? "New to Netflix? Sign Up Now"
                        : "Already registered? Sign In Now"}
                </p>
            </form>
        </div>
    );
};

export default Login;
