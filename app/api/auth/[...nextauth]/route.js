import NextAuth from 'next-auth';
import {authOptions,authReady} from '../../../../lib/auth';
const handler=NextAuth(authOptions);
const route=(req,ctx)=>authReady()?handler(req,ctx):Response.json({error:'Autenticación no configurada'},{status:503});
export {route as GET,route as POST};