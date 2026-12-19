const crypto = require('node:crypto');
module.exports = function(req,res){
res.setHeader('Cache-Control','no-store');
if(req.method!=='GET')return res.status(405).end();
const client=process.env.GITHUB_CLIENT_ID;
if(!client||!process.env.GITHUB_CLIENT_SECRET||!process.env.PORTFOLIO_ADMIN_GITHUB_ID)return res.status(503).send('GitHub authentication is not configured.');
const state=crypto.randomBytes(32).toString('hex');
res.setHeader('Set-Cookie','portfolio_oauth_state='+state+'; Path=/api/auth; HttpOnly; Secure; SameSite=Lax; Max-Age=600');
const url=new URL('https://github.com/login/oauth/authorize');
url.searchParams.set('client_id',client);url.searchParams.set('redirect_uri','https://ahmadeltawil.vercel.app/api/auth/callback');url.searchParams.set('state',state);url.searchParams.set('scope','read:user');
res.redirect(302,url.toString());
};