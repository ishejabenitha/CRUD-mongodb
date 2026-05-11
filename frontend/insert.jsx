import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom";

const Insert = () =>{
    const [name, setName] = useState('');
     const [email, setEmail] = useState('');
      const [phone, setPhone] = useState('');
       const[message, setMessage] = useState('');
       const[error,setError] = useState('');
       const navigate = useNavigate()

       const handleInsert = async(e)=>{
        e.preventDefault();
        try{
            await axios.post('http://localhost:3000/add',
                   { name,email,phone },{}
               
            );
            setMessage('user Added');
            setError("")
            setName('');
            setEmail('');
            setPhone('');
            navigate('/')

        } catch (err){
            console.error(err);
            setError("failed to add user try again");
            setMessage("")
        }
       }
       return(
        <div className="bg-green-100 min-h-screen flex justify-center items-center">
            <div className="bg-green-700 p-5 rounded-lg shadow-lg shadow-gray-950 w-90">
            <h2 className="text-center text-lg font-bold text-green-700">Add User</h2>
            <div>
                {message && <p className="text-blue-500">{message}</p>}
            </div>
            <div>
                {error && <p className="text-red-500">{error}</p>}
            </div>
                
            
            <form onSubmit={handleInsert}>
            <div className="mt-3">
           <label htmlFor="" className="block font-bold capitalize text-lg ">name</label>
                <input 
                  className="bg-gray-300 w-full p-1 rounded-lg text-white"
                  type="text" value={name} placeholder="Enter name" onChange={(e)=>
                    setName(e.target.value)} required />

            </div>
            <div>
             <label htmlFor=""  className="block font-bold capitalize text-lg ">email</label>
                <input
                className="bg-gray-300 w-full p-1 rounded-lg text-white"
                type="email" value={email} placeholder="Enter email" onChange={(e)=>
                    setEmail(e.target.value)} required />
            </div>
            <div>
           <label htmlFor="" className="block font-bold capitalize text-lg " >phone</label>
                <input
                className="bg-gray-300 w-full p-1 rounded-lg text-white"
                 type="tel" value={phone} placeholder="Enter phone" onChange={(e)=>
                   setPhone(e.target.value)} required />
           

            </div>
                <button type="submit" className="w-full mt-3 bg-green-600 py-1 rounded-lg hover:bg-green-700 transition-colors font-bold"> Add</button>
            </form>
            </div>

        </div>
        
        )
        }
        export default Insert;