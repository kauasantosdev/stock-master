"use client"
import Alert from "../components/alert";
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from "zod";
import { useForm } from 'react-hook-form';
import { useEffect, useContext } from 'react'
import { AlertContext } from "../context/contextAlert";
import { motion, AnimatePresence } from "framer-motion"


export default function Login() {

  // TRATAMENTO DE ERROS - ZOD
  const LoginDataSchema = z.object({
    email: z.email().trim(),
    password: z.string().min(8).trim()
  })
  type typeLoginDataSchema = z.infer<typeof LoginDataSchema>

  const { register, handleSubmit, formState: { errors } } = useForm<typeLoginDataSchema>({
    resolver: zodResolver(LoginDataSchema)
  });



  // ALERT
  const context = useContext(AlertContext)
  if (!context) {
    throw new Error('context does not exist')
  }
  const { alert, setAlert } = context

  useEffect(() => {
    if (errors.email) {
      setAlert('email')
      setTimeout(() => setAlert(null), 3000)
    }
    if (!errors.email && errors.password) {
      setAlert('password')
      setTimeout(() => setAlert(null), 3000)
    }
  }, [errors])



  // ENVIO DE DADOS
  const sendData = (data: typeLoginDataSchema, e: any) => {
    e.preventDefault()
    console.log(data)
  }


  return (
    <form onSubmit={handleSubmit(sendData)}>
      {
        
          alert == 'email' ? (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.2 }}
            className="ml-2"
          >
            <Alert message='Email inválido' type='error' />
          </motion.div>
          ) : null
      
      }
      {
        
          alert == 'password' ? (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.2 }}
            className="ml-2"
          >
            <Alert message='Senha inválido' type='error' />
          </motion.div>
          ) : null
      
      }
      <div className="h-screen bg-cover bg-center bg-no-repeat flex justify-center items-center select-none cursor-custom">
        <div className="bg-white w-95 rounded-[20px] py-9 border border-gray-300 shadow-2xl ">
          <div>
            <p className="font-bold text-[1.3rem] text-center translate-y-[-25%]">Stock Master</p>
            <p className="text-center text-[0.9rem] opacity-90 mt-2">Seja bem-vindo ao gerenciador da empresa.</p>
          </div>
          <div className="flex flex-col items-center">
            <div
              className="flex flex-col">
              <label htmlFor="email-input" className="ml-[2%] mb-[1%] text-[0.85rem] font-medium mt-5 cursor-custom">Email</label>
              <input {...register('email')} id={'email-input'} autoComplete="off" className="border border-gray-300 w-80 rounded-[7px] mb-3 h-8 px-4 py-4 text-[0.9rem] shadow focus:border-blue-500 focus:outline-none" placeholder="Insira seu email" />
            </div>
            <div
              className="flex flex-col">
              <label htmlFor="password-input" className="ml-[2%] mb-[1%] text-[0.85rem] font-medium cursor-custom ">Senha</label>
              <input {...register('password')} id={'password-input'} type={'password'} autoComplete="off" className="border border-gray-300 w-80 rounded-[7px] h-8 px-4 py-4 text-[0.9rem] shadow focus:border-blue-500 focus:outline-none" placeholder="Insira sua senha" />
            </div>
          </div>
          <div className="flex justify-end mr-6 text-[0.8rem] mt-2 text-[#2563EB] hover:text-[#074ee7] hover:underline hover:underline-offset-3">
            <p>Esqueceu a senha?</p>
          </div>
          <div className="flex justify-center mt-4">
            <button className="bg-[#2563EB] w-80 h-10 cursor-custom text-white  rounded-[9px]  duration-300 transition-all hover:bg-[#1256e8]" type={"submit"}>
              Entrar
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}