const fs = require('node:fs')
const path = require('node:path')

const p = path.resolve(__dirname, "./UserData.json")

function wData(file, data) {
    const obj = JSON.stringify(data, null, 2)
    fs.writeFile(file, obj, 'utf8', (err) => {
        if (err) {
            console.error("Error", err)
            return
        }
        console.log("successfully")
    })
}

function rData(file) {
    const data = fs.readFileSync(file, 'utf8')
    return JSON.parse(data)
}

let d = rData(p)

const getAll = (req, res) => {
    if(d.length==0){
        res.json({message:"there is no data"})
    } else {
        res.json(d)
    }
}

const getById = (req, res) => {
    let { id } = req.params
    let idx = d.findIndex(u => u.id == id)
    if (idx == -1) {
        res.json({ message: "user not found" })
    } else {
        res.json({ message: "user found", user: d[idx] })
    }
}

const add = (req, res) => {
    let u = req.body
    let exists = d.find(x => x.email == u.email)
    if (exists) {
        res.json({ error: "email already exists" })
    } else {
        const newU = { id: d.length + 1, ...u }
        d.push(newU)
        wData(p, d)
        res.json({ message: "user added", newU })
    }
}

const update = (req, res) => {
    let { id } = req.params
    if (!id) return res.status(400).json({ message: "must send id in url" })

    let idx = d.findIndex(u => u.id == id)
    if (idx == -1) {
        res.json({ message: "user not found" })
    } else {
        let { name, age, email } = req.body
        d[idx].email = email || d[idx].email
        d[idx].name = name || d[idx].name
        d[idx].age = age || d[idx].age
        wData(p, d)
        res.json({ message: "updated successfully" })
    }
}

const del = (req, res) => {
    const id = req.params.id || req.body.id
    if (!id) return res.status(400).json({ message: "must provide id" })

    let idx = d.findIndex(u => u.id == id)
    if (idx == -1) return res.status(404).json({ error: "user not found to delete" })

    d.splice(idx, 1)
    wData(p, d)
    res.json({ message: "user deleted successfully" })
}

const getByName = (req, res) => {
    const { name } = req.query
    if (!name) return res.status(400).json({ message: "query parameter 'name' is required" })

    const users = d.filter(u => u.name.toLowerCase() === name.toLowerCase())

    if (users.length === 0) {
        res.status(404).json({ message: "no user found with this name" })
    } else {
        res.json({ message: "user(s) found", users })
    }
}

const filterMinAge = (req, res) => {
    const min = parseInt(req.query.minAge)
    if (isNaN(min)) return res.status(400).json({ message: "query parameter 'minAge' must be a number" })

    const f = d.filter(u => u.age >= min)
    if (f.length === 0) return res.status(404).json({ message: `No users found with age >= ${min}` })

    res.json({ message: `Users with age >= ${min}`, users: f })
}

module.exports = {
    getAll,
    add,
    getById,
    update,
    del,
    getByName,
    filterMinAge
}
