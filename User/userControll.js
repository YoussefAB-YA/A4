const express = require('express')
const userService = require('./userService.js')
const router = express.Router()

router.get('/get-users', userService.getAll)
router.get('/get-user-by-id/:id', userService.getById)
router.get('/get-by-name', userService.getByName)
router.get('/filter', userService.filterMinAge)
router.post('/add', userService.add)
router.patch('/update/:id', userService.update)
router.delete('/delete/:id', userService.del)

module.exports = router
