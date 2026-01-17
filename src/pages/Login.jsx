import React from 'react'
import { useForm } from 'react-hook-form'  //  Form Hook
import { yupResolver } from '@hookform/resolvers/yup' // Coonect Yup with react Hook Form
import * as yup from "yup" // Validation Rules Yup
const Login = () => {
const validationSchema = yup.object().shape(
  {
    name:yup.string().required("Name is Required"),
    email:yup.string().required("Email is Invalid"),
    password:yup.string().required("Password is required").min(6 ,"Password Must be atleast 6 Characters")
  }
)
const onSubmit =(data)=>{
  console.log("Form Submitted", data)
}

const {register , handleSubmit , formState:{errors}} = useForm({
resolver:yupResolver(validationSchema)
  })

return (
<div>
<h2>Login Form</h2>
<form onSubmit={handleSubmit(onSubmit)}>
<div>
  <label>Name</label>
  <input type="text" placeholder='Enter your Name' {...register("name")}/>
</div>
<div>
  <label>Email:</label>
  <input type="email" placeholder='Enter your Email' {...register("email")}/>
</div>
<div>
  <label>Password:</label>
  <input type="password" placeholder='Enter Password' {...register("password")}/>
</div>
<button type="submit" >Submit</button>
</form>

</div>
)
}

export default Login;