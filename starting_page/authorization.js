// Demo-only login: runs in the browser, so it is NOT real security.
const Auth = {
  users() { try { return JSON.parse(localStorage.getItem('users') || '{}'); } catch (e) { return {}; } },
  all() { return Object.assign({}, this.users(), { Simon: 'Simon' }); },
  login(u, p) {
    const a = this.all();
    if (Object.prototype.hasOwnProperty.call(a, u) && a[u] === p) { sessionStorage.setItem('user', u); return true; }
    return false;
  },
  register(u, p) {
    if (Object.prototype.hasOwnProperty.call(this.all(), u)) return false;
    const x = this.users(); x[u] = p;
    try { localStorage.setItem('users', JSON.stringify(x)); } catch (e) {}
    return true;
  },
  current() { return sessionStorage.getItem('user'); },
  require() { if (!this.current()) location.replace('login.html'); },
  logout() { sessionStorage.removeItem('user'); location.href = 'login.html'; },
  topbar(back) {
    const h = document.createElement('header');
    h.className = 'topbar';
    h.innerHTML = '<a class="brand" href="MainApplication.html"><span class="brand-mark">P</span>Bronco Parking</a><nav>' +
      (back ? '<a class="btn btn-ghost" href="MainApplication.html">Campus map</a>' : '') +
      '<span class="who">Signed in as ' + this.current() + '</span><button class="btn btn-ghost" type="button" id="logout">Log out</button></nav>';
    document.body.prepend(h);
    document.getElementById('logout').onclick = () => this.logout();
  }
};