// import { useState } from "react";

function registerUser(email ,  password) {
  
 return fetch("https://se-register-api.en.tripleten-services.com/v1/signup", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email: email , password:  password })
})
  .then((res) =>{ if (res.ok) {
      return res.json();}
       return Promise.reject(`Error: ${res.status}`);
})
}

  function authorize(email, password) {
  return fetch("https://se-register-api.en.tripleten-services.com/v1/signin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }).then((res) => {
    if (res.ok) {
      return res.json();
    } return Promise.reject(`Error: ${res.status}`); }).then((data) =>{
    localStorage.setItem("token", data.token ); return data });
}

const checkToken = (token)=> {
 
  return fetch("https://se-register-api.en.tripleten-services.com/v1/users/me", {
    method: "GET",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
  }).then((res) =>{ if (res.ok) {
      return res.json();}
       return Promise.reject(`Error: ${res.status}`);
})
}
export  {registerUser, authorize,checkToken};