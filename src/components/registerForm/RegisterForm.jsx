"use client";

import styles from "./registerForm.module.css";
import { register } from "@/lib/action";
import { useFormState } from "react-dom";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";


const RegisterForm = () => {
    const [state, formAction] = useFormState(register, undefined);
     const router = useRouter();
     useEffect(() => {
         state?.success && router.push('/login');
     }, [state?.success, router]);

    
    return (
        <form className={styles.form} action={formAction}>
            <input type="text" placeholder="username" name="username" />
            <input type="email" placeholder="email" name="email" />
            <input type="password" placeholder="password" name="password" />
            <input type="password" placeholder="confirm password" name = "passwordConfirmation" />
            <button>Register</button>
            <br></br>
            {state?.error}
            <Link href="/login">... or <b>log in</b></Link>
            
        </form>

    );
};
export default RegisterForm;