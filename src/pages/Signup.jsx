import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup"

const Signup = () => {
const validationSchema=yup.object().shape({
name:yup.string().required("name is required"),
email:yup.string().required("email is required"),
password:yup.string().required("passowrd is required").min(6,"Password must be contain 6 characters"),
confirmPassword:yup.string().required("please confirm your password").min(6 , "password must contain 6 characters")
})

const onSubmit = (data)=>{
console.log("Signup Data" , data)
}

const { register , handleSubmit , formState:{errors}} = useForm({
resolver:yupResolver(validationSchema)
})
return (
<div>
<form onSubmit={handleSubmit(onSubmit)}>
<div>
<label>Name:</label>
<input type='text' placeholder='Enter your name...' {...register("name")}/>
</div>
<div>
<label>Email:</label>
<input type='email' placeholder='Enter email...' {...register("email")}/>
</div>
<div>
<label>Password:</label>
<input type='text' placeholder='Enter your password' {...register("password")}/>
</div>
<div>
<label>Confirm Password:</label>
<input type='text' placeholder='confirm your password' {...register("confirmPassword")}/>
</div>
<button type='submit'>Signup</button>

</form>

</div>
)
}

export default Signup