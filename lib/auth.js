import GoogleProvider from 'next-auth/providers/google';
const allowed=()=>new Set((process.env.ALLOWED_EMAILS||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean));
export const authReady=()=>Boolean(process.env.GOOGLE_CLIENT_ID&&process.env.GOOGLE_CLIENT_SECRET&&process.env.NEXTAUTH_SECRET&&allowed().size);
export const canAccess=email=>typeof email==='string'&&allowed().has(email.toLowerCase());
export const authOptions={providers:[GoogleProvider({clientId:process.env.GOOGLE_CLIENT_ID||'',clientSecret:process.env.GOOGLE_CLIENT_SECRET||''})],secret:process.env.NEXTAUTH_SECRET,session:{strategy:'jwt'},callbacks:{async signIn({profile,user}){return authReady()&&profile?.email_verified===true&&canAccess(user.email)}}};