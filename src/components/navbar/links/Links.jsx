"use client"

import { useState } from "react"
import { handleLogout } from "@/lib/action"
import NavLink from "./navLink/navLink"
import styles from "./links.module.css"

const links = [
    {
        title: "Home",
        path:"/"
    },
    {
        title: "Projects",
        path:"/projects"
    },
    {
        title: "Resources",
        path:"/resources"
    },
];

const Links = ({session}) => {
    
    const [open, setOpen] = useState(false); // 

    const isAdmin = !!(session?.user?.isAdmin);
    return (
        <div className={styles.container}>
            <div className={styles.links}>
                {links.map((link => (
                    <NavLink link={link} key={link.path}/>
                )))}
                {
                    (session?.user ) ? (
                        <>
                        {(isAdmin) && (<NavLink link={{title: "Admin", path:"/admin"}} />)}
                        <form action={handleLogout}>
                            <button className={styles.logout}>Logout</button>
                        </form>
                        </>
                    ) : (
                        <div>
                            <NavLink link={{title:"Login", path:"/login"}} />
                            <NavLink link={{title:"Register", path:"/register"}} />
                        </div>
                        )
                }
            </div>
            
            <button className={styles.menuButton} onClick = {()=> setOpen((prev) => !prev)}>Menu</button>
            {
                (open) ? (<div className={styles.mobileLinks} >
                    {links.map(link => (
                        <NavLink link={link} key={link.path} />

                    ))}
                    {
                    (session?.user ) ? (
                        <>
                        {(isAdmin) && (<NavLink link={{title: "Admin", path:"/admin"}} />)}
                        <form action={handleLogout}>
                            <button className={styles.logout}>Logout</button>
                        </form>
                        </>
                    ) : (
                        <div>
                            <NavLink link={{title:"Login", path:"/login"}} />
                            <NavLink link={{title:"Register", path:"/register"}} />
                        </div>
                        )
                }
                </div>):<></>
            }
        </div>
    )
}

export default Links