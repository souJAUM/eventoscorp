import {generateKeyPairSync,sign,verify} from 'node:crypto';
export const chaves=()=>generateKeyPairSync('ed25519');
export function emitir(d,k){const p=Buffer.from(JSON.stringify(d)).toString('base64url');return `v1.${p}.${sign(null,Buffer.from(p),k).toString('base64url')}`}
export function verificar(t,k){try{const [v,p,s,...rest]=t.split('.');if(v!=='v1'||rest.length||!verify(null,Buffer.from(p),k,Buffer.from(s,'base64url')))return null;return JSON.parse(Buffer.from(p,'base64url').toString())}catch{return null}}
