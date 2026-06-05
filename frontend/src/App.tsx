import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import axios from "axios"

function App() {

  const [loading, setLoading] = useState(false)
  const [isModalOpen, setIsModalopen] = useState(false)

  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")

  const [registerName, setRegisterName] = useState("")
  const [registerEmail, setRegisterEmail] = useState("")
  const [registerSenha, setRegisterSenha] = useState("")
  const [confirmSenha, setConfirmSenha] = useState("")

  const navigate = useNavigate()

  async function handleRegister(e: any) {
    e.preventDefault()
    setLoading(false)

    if (registerSenha !== confirmSenha) {
      toast.warning("As senhas não considem")
    }

    try {
      await axios.post("http://localhost:3000/user/register", {
        nome: registerName,
        email: registerEmail,
        senha: registerSenha
      })

      toast.success("Usuário cadastrado com sucesso")
      isModalOpen(false)

    } catch (error) {
      if (error.status === 409) {
        return toast.error("Usuário já cadastrado.")
      }
      toast.error("Erro ao cadastrar usuário.")
    }
  }

  async function handleLogin(e: any) {
    e.preventDefault()
    setLoading(false)

    try {

      await axios.post("http://localhost:3000/user/login", {
        email: email,
        senha: senha
      })

      toast.success("Usuário logado com sucesso.")
      setLoading(true)

      setTimeout(() => {
        navigate("/home")
      }, 2000)


    } catch (error) {

      if (error.status === 401) {
        return toast.error("Email ou senha inválidos.")
      }

      setLoading(true)
      setTimeout(() => {
        setLoading(false)
      }, 2000)
      toast.error("Erro ao logar usuário.")
      console.error(error)
    }
  }

  return (
    <section className="h-screen bg-linear-to-tr from-black via-neutral-900 to-black flex items-center justify-center">
      <div className="w-100 h-100 rounded-2xl shadow-2xl shadow-black">
        <header className="w-full h-20 flex justify-center items-center">
          <h1 className="poppins-extrabold font-bold text-4xl text-white">Login</h1>
        </header>
        <main className="px-2">
          <form className="w-full h-60 px-2 flex flex-col gap-4 justify-center" onSubmit={handleLogin}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu e-mail..."
              className="rounded border text-white placeholder:text-gray-300 p-2 focus:outline-4 focus:outline-blue-500 transition-colors poppins-extralight" required />

            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha..."
              className="rounded border text-white placeholder:text-gray-300 p-2 focus:outline-4 focus:outline-blue-500 transition-colors poppins-extralight" required />

            {loading ? <button className="rounded border text-white p-2  cursor-progress opacity-50" type="reset">Carregando...</button  > : <button className="rounded border text-white p-2 cursor-pointer poppins-extrabold hover:bg-white hover:text-black transition-colors duration-300" type="submit">Entrar</button>}

            <h1 className="text-white">Não tem uma conta? <button type="button" onClick={() => setIsModalopen(true)} className="poppins-extrabold hover:text-neutral-400 cursor-pointer">Cadastre-se</button></h1>
          </form>
        </main>
      </div>

      {isModalOpen && (
        <div className="bg-linear-to-tr from-black via-neutral-900 to-black fixed min-h-screen min-w-screen top-0 right-0 flex items-center justify-center">
          <div className="w-100 h-120 rounded-2xl shadow-2xl shadow-black px-2">
            <header className="w-full h-20 flex justify-center items-center">
              <h1 className="poppins-extrabold font-bold text-4xl text-white">Cadastro</h1>
            </header>
            <main className="px-2 flex flex-col gap-2">
              <form className="w-full h-90px-2 flex flex-col gap-5 justify-center" onSubmit={handleRegister}>

                <input
                  type="text"
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  placeholder="Digite seu nome completo..."
                  className="rounded border text-white placeholder:text-gray-300 p-2 focus:outline-4 focus:outline-blue-500 transition-colors poppins-extralight" required />

                <input
                  type="email"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  placeholder="Digite seu e-mail..."
                  className="rounded border text-white placeholder:text-gray-300 p-2 focus:outline-4 focus:outline-blue-500 transition-colors poppins-extralight" required />

                <input
                  type="password"
                  value={registerSenha}
                  onChange={(e) => setRegisterSenha(e.target.value)}
                  placeholder="Digite sua senha..."
                  className="rounded border text-white placeholder:text-gray-300 p-2 focus:outline-4 focus:outline-blue-500 transition-colors poppins-extralight" required />

                <input
                  type="password"
                  value={confirmSenha}
                  onChange={(e) => setConfirmSenha(e.target.value)}
                  placeholder="Digite sua senha..."
                  className="rounded border text-white placeholder:text-gray-300 p-2 focus:outline-4 focus:outline-blue-500 transition-colors poppins-extralight" required />

                {loading ? <button className="rounded border text-white p-2  cursor-progress opacity-50" type="reset">Carregando...</button  > : <button className="rounded border text-white p-2 cursor-pointer poppins-extrabold hover:bg-white hover:text-black transition-colors duration-300" type="submit">Entrar</button>}

                <h1 className="text-white">Já tem uma conta? <button type="button" onClick={() => setIsModalopen(false)} className="poppins-extrabold hover:text-neutral-400 cursor-pointer">Entre</button></h1>
              </form>

            </main>
          </div>
        </div>
      )}
    </section >
  )
}

export default App