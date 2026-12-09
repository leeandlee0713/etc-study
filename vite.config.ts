import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {freshArticles} from './server/freshArticles';
export default defineConfig(({mode})=>({
 // Relative URLs support GitHub Pages project paths and custom domains.
 base: process.env.BASE_PATH || './',
 plugins:[react(),tailwindcss(),{name:'article-api-preview',configureServer(server){const env=loadEnv(mode,process.cwd(),'');server.middlewares.use('/api/fresh-articles.json',async(req,res)=>{const response=await freshArticles(new Request('http://localhost/api/fresh-articles',{method:req.method}),env);res.statusCode=response.status;response.headers.forEach((v,k)=>res.setHeader(k,v));res.end(await response.text());});}}],
 build:{outDir:'dist',emptyOutDir:true},
 server:{host:'0.0.0.0',allowedHosts:true}
}));
