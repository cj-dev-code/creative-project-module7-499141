import Link from "next/link"
import Image from "next/image"
import Links from "@/components/navbar/links/Links"
import styles from "./navbar.module.css"
import { auth } from "@/lib/auth";

const Navbar = async () => {

    const session = await auth();

    return (

        <div>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <div className={styles.imageContainer}>
                        <Image src="/hireme.png" alt="Hire me!" fill />
                    </div>
                </div>
                <div>
                    <Links session={session}/>
                </div>

            </div>
        </div>
    )
}

export default Navbar