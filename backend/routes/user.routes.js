const express=require('express')
const {getUsers,createUsers,updateUser,deleteUser}=require('../controllers/user.controller')
const router=express.Router()

router.get('/users',getUsers)
router.post('/create',createUsers)
router.put('/update/:id',updateUser)
router.delete('/delete/:id',deleteUser)
module.exports=router
