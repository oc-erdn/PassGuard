export const groups = {lower:'abcdefghijklmnopqrstuvwxyz',upper:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',digits:'0123456789',symbols:'!@#$%^&*()-_=+[]{}:,.?'};
export function randomIndex(max, cryptoSource=globalThis.crypto) {
  if (!Number.isInteger(max)||max<1||max>256) throw new Error('Invalid random range');
  const limit=256-256%max; const byte=new Uint8Array(1);
  do {cryptoSource.getRandomValues(byte);} while(byte[0]>=limit);
  return byte[0]%max;
}
export function generatePassword(length, selected, cryptoSource=globalThis.crypto){
  const sets=selected.map(key=>groups[key]);
  if(!Number.isInteger(length)||length<15||length>64||!sets.length||sets.some(s=>!s)) throw new Error('Select at least one character group.');
  const pool=sets.join(''); let password;
  do {password=Array.from({length},()=>pool[randomIndex(pool.length,cryptoSource)]).join('');} while(!sets.every(s=>[...password].some(c=>s.includes(c))));
  return password;
}
export function observations(password){return [[`${password.length} characters (15+ recommended)`,password.length>=15],['Lowercase letters',/[a-z]/.test(password)],['Uppercase letters',/[A-Z]/.test(password)],['Numbers',/[0-9]/.test(password)],['Symbols',/[^a-zA-Z0-9\s]/.test(password)],['No obvious repeated characters',!/(.)\1{2,}/u.test(password)]];}
