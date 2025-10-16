const express=require('express');
const route=express.Router();

const {UserRegister,getRegister} = require('../controller/UserController')

route.post('/register',UserRegister);
route.get('/register',getRegister);

module.exports =route;
