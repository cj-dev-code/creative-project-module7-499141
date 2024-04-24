import {auth, signIn} from "@/lib/auth";
//import { login } from "@/lib/action";
import LoginForm from "@/components/loginForm/loginForm"


const LoginPage = async () => {
    const session = await auth();
    console.log(session);


    const handleGithubLogin = async() => {
        "use server"
        console.log("Clicked signin w/ github button");
        await signIn("github");
    };

    // <form action={handleGithubLogin}>
    //     <button>Login with github</button>
    // </form>
    // <form action={login}>
    //             <input type="text" placeholder="username" name="username" />
    //             <input type="password" placeholder="password" name="password" />
    //             <button>Login</button>
    //         </form>
    return (
        <div>Login Page
            <LoginForm />
            
        </div>
    )
}

export default LoginPage