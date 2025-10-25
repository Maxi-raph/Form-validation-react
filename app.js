import React from 'react';
import ReactDOM from 'react-dom';
import {useState, useEffect} from 'react'


const NameInput = ({input,setInput,isValid,setIsValid,existsErr,setExistsErr})=>{
  const [err,setErr] = useState('')
  const handleChange = (e)=>{
    let newVal = e.target.value.trim()
    setInput(prev=>({...prev, ['nameVal']: e.target.value}))
    if(newVal !== ''){
      setIsValid(prev =>({...prev,['name']:true}))
      setErr('')
    }else{
      setIsValid(prev =>({...prev,['name']:false})) 
      setErr('Field Cannot Be Empty')
    }
    setExistsErr(prev => ({
    ...prev,
    name: '',
    state: false
    }))
  }
  
  
  return(
    <div>
    <label htmlFor='Name' className='font-semibold mb-2'>Name:</label>
    <div className='mb-6'>
    <input type='text' value={input.nameVal} onChange={(e)=>handleChange(e)} className='w-full p-3 rounded-md'/>
    <span className='mt-2 text-red-400'>{err || existsErr.state && existsErr.name || existsErr.state &&  !isValid.name && existsErr.name}</span>
    </div>
      
    </div>
  )
}


const EmailInput = ({ input, setInput, isValid, setIsValid,existsErr,setExistsErr}) => {
  const [err, setErr] = useState('')
  const handleChange = (e) => {
    let newVal = e.target.value.trim().toLowerCase()
    setInput(prev => ({ ...prev, ['emailVal']: newVal}))
    if (newVal == '') {
      setIsValid(prev => ({ ...prev, ['email']: false }))
      setErr('Field Cannot Be Empty')
    }
    setExistsErr(prev => ({
      ...prev,
      email: '',
      state: false
    }))
  }
  
  useEffect(()=>{
   
   if (input.emailVal !== '') {
    if (!input.emailVal.endsWith('gmail.com') &&  !input.emailVal.endsWith( 'email.com')) {
      setErr('Wrong Email')
      setIsValid(prev => ({ ...prev, ['email']: false }))
    }
     else{
      setErr('')
      setIsValid(prev => ({ ...prev, ['email']: true })) 
     }
   }
  },[input.emailVal])
  
  
  return (
    <div>
    <label htmlFor='Email' className='font-semibold mb-2'>Email:</label>
    <div className='mb-6'>
    <input type='text' value={input.emailVal} onChange={(e)=>handleChange(e)} className='w-full p-3 rounded-md'/>
    <span className='mt-2 text-red-400'>{!isValid.email && err || existsErr.state && existsErr.email || existsErr.state &&  !isValid.email && existsErr.email}</span>
    </div>
      
    </div>
  )
}


const PasswordInput = ({ input, setInput, isValid, setIsValid,existsErr,setExistsErr }) => {
  const [err, setErr] = useState('')
  const handleChange = (e) => {
    let newVal = e.target.value.trim()
    setInput(prev => ({ ...prev, ['passVal']: e.target.value }))
    if (newVal == '') {
      setIsValid(prev => ({ ...prev, ['password']: false }))
      setErr('Field Cannot Be Empty')
    }
    setExistsErr(prev => ({
      ...prev,
      password: '',
      state: false
    }))
  }
  
  useEffect(()=>{
    if (input.passVal !== '' ){
      if(input.passVal.length < 6) {
    setErr('Password Must Be More Than Six Characters')
    setIsValid(prev => ({ ...prev, ['password']: false }))
      }
      else if(input.passVal.length >= 6){
      setErr('')
      setIsValid(prev => ({ ...prev, ['password']: true }))    
      }
    }
  },[input.passVal])
  
  return (
    <div>
    <label htmlFor='Password' className='font-semibold mb-2'>Password:</label>
    <div className='mb-6'>
    <input type='password' value={input.passVal} onChange={(e)=>handleChange(e)} className='w-full p-3 rounded-md'/>
    <span className='mt-2 text-red-400'>{err || existsErr.state &&  !isValid.password && existsErr.password}</span>
    </div>
    </div>
  )
}


const ConfirmPasswordInput = ({input,setInput,isValid,setIsValid,existsErr,setExistsErr})=>{
  const [err,setErr] = useState('')
  const handleChange = (e)=>{
    const newVal = e.target.value
    setInput(prev=>({...prev, ['confirmPassVal']: e.target.value}))
    if (newVal == '') {
      setIsValid(prev => ({ ...prev, ['confirmPassword']: false }))
      setErr('Field Cannot Be Empty')
    }
    setExistsErr(prev => ({
      ...prev,
      confirmPassword: '',
      state: false
    }))
  }
  
  useEffect(()=>{
    if (input.confirmPassVal !== '' && input.passVal !== '') {
      if (input.passVal !== '' && input.passVal == input.confirmPassVal) {
        setIsValid(prev => ({ ...prev, ['confirmPassword']: true }))
        setErr('')
      }else{
        setIsValid(prev => ({ ...prev, ['confirmPassword']: false }))
        setErr('Password Is Not The Same')
      }
    } 
  },[input.confirmPassVal])
  
  return(
    <div>
    <label htmlFor='confirmPassword' className='font-semibold mb-2'>Confirm Password:</label>
    <div className='mb-6'>
    <input type='password' value={input.confirmPassVal} onChange={(e)=>handleChange(e)} className='w-full p-3 rounded-md'/>
    <span className='mt-2 text-red-400'>{err || existsErr.state &&  !isValid.confirmPassword && existsErr.confirmPassword}</span>
    </div>
      
    </div>
  )
}


const SubmitInput = ({input,setInput,isValid,setIsValid,saveInfo,setSaveInfo,existsErr,setExistsErr,setIsSuccessful})=>{
    const handleSubmit = ()=>{
    let allValid = true;
    
      Object.entries(isValid).forEach(([key, valid]) => {
    if (!valid) {
      allValid = false;
    }
  });

  if (!allValid) {
    setExistsErr(prev => ({
      ...prev,
      name: input.nameVal === '' ? 'Field Cannot Be Empty' : prev.name,
      email: input.emailVal === '' ? 'Field Cannot Be Empty' : prev.email,
      password: input.passVal === '' ? 'Field Cannot Be Empty' : prev.password,
      confirmPassword: input.confirmPassVal === '' ? 'Field Cannot Be Empty' : prev.confirmPassword,
      state: true
    }));
    return;
  }

     if (isValid.name && isValid.email && isValid.confirmPassword) {
       
      let nameExists = saveInfo.some(info => info.name == input.nameVal)
      let emailExists = saveInfo.some(info => info.email == input.emailVal)
      if (nameExists) {
      setExistsErr(prev => ({ ...prev,['name']:'User Is Taken',['state']: true }))
      } else if (emailExists) {
      setExistsErr(prev => ({ ...prev,['email']:'Email Is Taken',['state']: true }))
      }
      else if(!nameExists &&  !emailExists){
      setIsSuccessful(prev=>!prev)
      setTimeout(()=>{
        setSaveInfo(prev =>[...prev,{name:input.nameVal,email:input.emailVal,password:input.confirmPassVal}])
        setExistsErr(prev => ({ ...prev,['name']:'',['email']:'',['state']: false }))
        setInput(prev=>({...prev,
        ['nameVal']:'',['emailVal']:'',['passVal']:'',['confirmPassVal']:''}))
        setIsValid(prev=>({...prev,
        ['name']:false,['email']:false,['password']:false,['confirmPassword']:false}))
        setIsSuccessful(prev=>!prev)
      },2000)
      }
     }
    }
    
    
    useEffect(()=>{
    localStorage.setItem('info',JSON.stringify(saveInfo))
    },[saveInfo])
    
    return(
      <div>
      <button className='p-3 bg-emerald-300 text-white text-md w-64 rounded-lg shadow-md mt-4 relative left-10' onClick={handleSubmit}>Submit</button>
      </div>
    )
  }
  const SignUpPage = ({input,setInput,isValid,setIsValid,saveInfo,setSaveInfo,existsErr,setExistsErr,isSuccessful,setIsSuccessful})=>{
    
    return(<div>
    <h1 className='text-center text-4xl font-bold mb-6 p-3 bg-stone-200 rounded-lg shadow-md'>{isSuccessful ? `Hola ${input.nameVal}` : 'Sign In'}</h1> 
    <NameInput
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    /> 
    <EmailInput
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    /> 
    <PasswordInput
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    /> 
    <ConfirmPasswordInput
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    />
    <SubmitInput
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    saveInfo = { saveInfo }
    setSaveInfo = { setSaveInfo }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    setIsSuccessful = {setIsSuccessful}
    />
    </div>)
  }
  
  const LoginPage = ({input,setInput,isValid,setIsValid,saveInfo,setSaveInfo,existsErr,setExistsErr})=>{
    
    
    return(<div className='max-w-sm mt-24 mx-auto p-6 bg-gray-300 shadow-lg rounded-lg'>
    <h1 className='text-center text-4xl font-bold mb-6 w-full p-3 bg-stone-200 rounded-lg shadow-md'>Login</h1> 
    <NameInput
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    /> 
    <EmailInput
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    />  
    <PasswordInput
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    /> 
    <SubmitInput 
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    saveInfo = { saveInfo }
    setSaveInfo = { setSaveInfo }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    />
    </div>)
  }

const App = ()=>{
  const [input, setInput] = useState({nameVal:'',emailVal:'',passVal:'',confirmPassVal:''})
  const [isValid,setIsValid] = useState({name:false,email:false,password:false,confirmPassword:false})
  const [saveInfo, setSaveInfo] = useState(()=>{
    const info = JSON.parse(localStorage.getItem('info')) 
    return info || []
  })

  const [existsErr,setExistsErr] = useState({name:'',email:'',password:'',confirmPassword:'',state:false})
  const [isSuccessful,setIsSuccessful] = useState(false)
  

  
  return(
    <div className='max-w-sm mt-24 mx-auto p-6 bg-gray-300 shadow-lg rounded-lg'>
    <SignUpPage 
    input = { input }
    setInput = { setInput }
    isValid = { isValid }
    setIsValid = { setIsValid }
    existsErr = { existsErr }
    setExistsErr = { setExistsErr }
    saveInfo={saveInfo} 
    setSaveInfo={setSaveInfo}
    isSuccessful={isSuccessful}
    setIsSuccessful={setIsSuccessful}
    />
    </div>
  )
}


ReactDOM.render(
  <App />,
  document.getElementById('react-app')

);
