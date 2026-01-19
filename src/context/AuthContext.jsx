import {useContext,createContext,useState} from "react"


export const AuthContext = createContext()
export default function AuthProvider({children}){
    const [user,setUser] = useState(() => {
        return JSON.parse(localStorage.getItem("loggedInUserList")) || null
    })


    // login 
    const login = (email,password) => {
        const users = JSON.parse(localStorage.getItem("user-list")) || []
        const existingUser = users.find((u) => u.email === email && u.password === password)

        if(!existingUser){
            alert("User Doesn't Exist!")
            return
        }

        localStorage.setItem("loggedInUserList",JSON.stringify(existingUser))
        setUser(existingUser)
    }
    
    const signup = (data) => {
        const users = JSON.parse(localStorage.getItem("user-list")) || []
        const existingUser = users.find((u) => u.email === data.email)

        if(existingUser){
            alert("User Already Exists!")
            return
        }

        users.push(data)
        localStorage.setItem("user-list",JSON.stringify(users))


    }

    const logout = () => {
        localStorage.removeItem("loggedInUserList")
        setUser(null)
    }

    return(
        <AuthContext.Provider value={{user,login,signup,logout}} >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)