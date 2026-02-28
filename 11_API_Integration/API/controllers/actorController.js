const { getBykeyword } = require('../models/actor');
const Actor = require('../models/actor');

module.exports = {
    async getById(req, res) {
        const actor = await Actor.getBykeyword(req.params.keyword.id);
        res.json(actor);
},
    async create(req, res) {
        const newActor = await Actor.create(req.body);
        res.status(201).json(newActor);
    },
    async update(req, res) {
        const updatedActor = await Actor.update(req.body);
        res.json(updatedActor);
    },
    async delete(req, res) {
        await Actor.delete(req.params.id);
        res.json({ message: 'Actor deleted successfully' });
    }, 
    async getBykeyword(req, res) {
        const keyword = req.query.keyword || '';
        const actors = await Actor.getBykeyword(keyword);
        res.json(actors);
    }
};