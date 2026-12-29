import './style.css';import {seal,open} from './crypto.js';const $=id=>document.getElementById(id);const root=document.documentElement;try{root.dataset.theme=localStorage.getItem('securedrop-theme')||'dark'}catch{}$('theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('securedrop-theme',root.dataset.theme)}catch{}};
const maxBytes = 20_000_000;
const packageOverhead = 48;
function refreshSelection() {
  const file = $('file').files[0];
  $('encrypt').disabled = !!file && file.size > maxBytes;
  $('decrypt').disabled = !!file && file.size > maxBytes + packageOverhead;
  if (!file) {
    $('status').textContent = '';
  } else if ($('decrypt').disabled) {
    $('status').textContent = 'This file exceeds both size limits. Select a smaller file.';
  } else if ($('encrypt').disabled) {
    $('status').textContent = 'Over 20 MB. Only decryption is available for this package size.';
  } else {
    $('status').textContent = file.size.toLocaleString() + ' bytes selected.';
  }
}
$('file').onchange = refreshSelection;
async function run(decrypt){const f=$('file').files[0],p=$('password').value;if(!f||p.length<12){$('status').textContent='Choose a file and enter a passphrase of at least 12 characters.';return}if(f.size>(decrypt ? maxBytes + packageOverhead : maxBytes)){$('status').textContent='File too large';return}$('clear').disabled=$('encrypt').disabled=$('decrypt').disabled=$('file').disabled=$('password').disabled=true;$('status').textContent='Processing locally…';try{if(!globalThis.crypto?.subtle)throw Error('HTTPS or localhost required');const data=new Uint8Array(await f.arrayBuffer());const result=await(decrypt?open(data,p):seal(data,p));const u=URL.createObjectURL(new Blob([result],{type:'application/octet-stream'}));const a=document.createElement('a');a.href=u;a.download=decrypt?(f.name.endsWith('.sdrop')?f.name.slice(0,-6)||'decrypted.bin':'decrypted.bin'):f.name+'.sdrop';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$('status').textContent=decrypt?'Authenticated decryption complete.':'Encryption complete. Share the passphrase separately.';$('password').value=''}catch(e){$('status').textContent=e.message}finally{$('password').value='';
  $('clear').disabled = $('file').disabled = $('password').disabled = false;
  $('encrypt').disabled = f.size > maxBytes;
  $('decrypt').disabled = f.size > maxBytes + packageOverhead;
}}$('encrypt').onclick=()=>run(false);$('decrypt').onclick=()=>run(true);
$('clear').onclick = () => {
  $('file').value = '';
  refreshSelection();
  $('password').value = '';
  $('status').textContent = 'File selection and passphrase cleared.';
  $('file').focus();
};
