// script.js - simple front-end auth simulation (localStorage)
const app = {
  signup({prenom, nom, email, password}){
    const users = JSON.parse(localStorage.getItem('users')||'{}');
    if(users[email]) return {ok:false, msg:'Un compte existe déjà avec cet e-mail.'};
    users[email] = {prenom, nom, email, password};
    localStorage.setItem('users', JSON.stringify(users));
    return {ok:true};
  },
  login({email, password}){
    const users = JSON.parse(localStorage.getItem('users')||'{}');
    const u = users[email];
    if(!u) return {ok:false, msg:'Aucun compte trouvé.'};
    if(u.password !== password) return {ok:false, msg:'Mot de passe incorrect.'};
    localStorage.setItem('auth', JSON.stringify({email}));
    return {ok:true, user:u};
  },
  logout(){
    localStorage.removeItem('auth');
  },
  getAuth(){
    const a = JSON.parse(localStorage.getItem('auth')||'null');
    if(!a) return null;
    const users = JSON.parse(localStorage.getItem('users')||'{}');
    return users[a.email] || null;
  }
};

// small helper to show messages
function showMessage(container, text, type='error'){
  container.innerText = text;
  container.className = 'alert ' + (type==='error' ? 'error' : 'success');
  setTimeout(()=> { container.innerText=''; container.className=''; }, 4000);
}
