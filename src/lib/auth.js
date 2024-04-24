// auth.ts
import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"
import CredentialsProvider from "next-auth/providers/credentials"
import { connectToDb } from "@/lib/utils";
import { User } from "@/lib/models";
import bcrypt from "bcryptjs";
import { authConfig } from "@/lib/auth.config";


const login = async (credentials) => {
    try {
        connectToDb();
        const user = await User.findOne({name: credentials.username});
        if (!user) throw new Error("Wrong credentials.");

        const isCorrect = await bcrypt.compare(credentials.password, user.password);
        if (!isCorrect) throw new Error("Wrong credentials.");
        console.log(user);
        return user;
    }
    catch (error) {
        console.log(error);
        throw new Error("Failed to log in.");
    }

    

}

export const { handlers: {GET, POST}, auth ,signIn, signOut,
} = NextAuth({ 
    ...authConfig,
    providers: [
    GitHub({
        clientId:process.env.GITHUB_ID,
        clientSecret:process.env.GITHUB_SECRET}),
    CredentialsProvider({
        async authorize(credentials){
            try{
                const user = await login(credentials);
                return user;
            }
            catch (error){
                return null;
            }
        }
    })
    ],

    callbacks: {
        async signIn({user, account, profile}){
            // console.log("--------------");
            // console.log("signIn callback")
            // console.log("user:", user);
            // console.log("account:", account);
            // console.log("profile:", profile);
            if (account.provider == 'github'){
                connectToDb();
                try{
                    var usr = await User.findOne({email: profile.email});
                    
                    if (!usr){
                        const newUser = new User({
                            name: profile.login,
                            email: profile.email,
                            //image: profile.image,

                        });
                        usr = await newUser.save();
                    }
                    //usr['isAdmin'] = isAdmin;
                }
                catch (error){
                    console.log(error);
                    return false;
                }
            }
            return true;
        },
        ...authConfig.callbacks,
    },
    })
