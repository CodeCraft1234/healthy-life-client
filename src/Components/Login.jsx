"use client"

import { useContext, useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import toast from 'react-hot-toast';
import auth from './firebase.config'; // Ensure this is correctly configured
import { AuthContext } from './AuthProvider';
import { useRouter } from 'next/navigation';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Destructure only the signIn function if it's used; otherwise, remove unused functions
  const { signIn,user } = useContext(AuthContext);
  const router = useRouter(); 
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // If signIn is available in context, use it. Otherwise, fallback to Firebase's signInWithEmailAndPassword
      if (signIn) {
        await signIn(email, password); // Ensure this matches the expected context method
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      toast.success("User created successfully");
      router.push("/dashboard"); // Redirect to home page after successful registration
    } catch (error) {
      console.error('Login error:', error); // Log error to console for debugging
      toast.error(`Login failed: ${error.message}`);
    }
  };

  return (
    <div className="w-full mt-44 mb-20 max-w-md mx-auto p-8 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
      <form onSubmit={handleLogin}>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
