const pool = require('../config/db.js');

module.exports = {
    async getBykeyword(keyword){
        const res = await pool.query('SELECT * FROM actor WHERE first_name ILIKE $1 or last_name ILIKE $1', [`%${keyword}%`]);
        return res.rows;
    },

    async create(data){
        const {first_name, last_name} = data;
        const res = await pool.query('INSERT INTO actor (first_name, last_name,last_update) VALUES ($1, $2, $3) RETURNING *', [first_name, last_name,new Date()]);
        return res.rows[0];
    },

    async update(id, data){
        const {actor_id, first_name, last_name} = data;
        const res = await pool.query('UPDATE actor SET first_name = $1, last_name = $2, last_update = $3 WHERE actor_id = $4 RETURNING *', [first_name, last_name, new Date(), id]);
        return res.rows[0];
    },
    async delete(actor_id){
        const res = await pool.query('DELETE FROM actor WHERE actor_id = $1', [actor_id]);
        return {message: 'Actor deleted successfully' };
    },
    async getById(id){
        const res = await pool.query('SELECT * FROM actor WHERE actor_id = $1', [id]);
        return res.rows[0];
    }
};