export const authConfig = {
    pages: {
        signIn: "/login"
    },
    providers: [],
    callbacks: {
        async jwt({token, user}){
            console.log("-----------------");
            console.log('jwt');
            console.log(user);
            console.log(user?._id);
            if (user){
                token.id = user._id.toString();
                token.isAdmin = user.isAdmin; }
            return token;
        },

        async session({session, token}){
            // console.log("-----------------");
            // console.log('session');
            // console.log(session);
            // console.log("token", token);
            if (token){
                session.user.id = token.id;
                session.user.isAdmin = token.isAdmin;
            }
            return session;
        },

        authorized({auth, request}){
            // Manually checking and forwarding 
            console.log("-----------------");
            console.log('authorized callback');
            console.log("auth", auth);
            // console.log("request.nextUrl", request.nextUrl.href);
            const user = auth?.user;
            
            const isOnAdminPanel = request.nextUrl?.href.endsWith("/admin");
            const isOnLoginPage = request.nextUrl?.href.endsWith("/login");
            
            if ((!user?.isAdmin) && isOnAdminPanel){
                return Response.redirect(new URL("/", request.nextUrl));
            }
            if (isOnLoginPage && user){
                return Response.redirect(new URL("/", request.nextUrl));
            }
            
            // only admin can reach admin board
            // only authenticated users can leave comments.
            // only authenticated users can logout?
            // only unauthenticated users can reach the login page.
            
            //console.log("request", request);
            return true;
        }
    }

}