function setCookie(cookie_name, cookie_value, cookie_validity_in_days) {
  const d = new Date();
  let now = d.getTime()

  d.setTime(now + (cookie_validity_in_days * 24 * 60 * 60 * 1000));
  let expires = "expires=" + d.toUTCString();
    
  document.cookie = cookie_name + "=" + cookie_value + ";" + expires + ";path=/";
}
  
function getCookie(cname) {
  let name = cname + "=";
  let ca = document.cookie.split(';');

  for(let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}
  

function checkCookie() {
  if (getCookie ("cookies_accepted") === "") {
    document.getElementById('cookies').style.display = "flex";
  }
} 

function acceptCookies() {
  setCookie("cookies_accepted", "true", 30);
  document.getElementById("cookies").style.display = "none";
}

function declineCookies () {
  setCookie("cookies_accepted", "false", 1);
  document.getElementById("cookies").style.display = "none";
}