require('dotenv').config({
    path: process.env.ENV_FILE || '.env',
    override: true,
});

module.exports = {
    development: {
        username: process.env.DB_USER,
        password: process.env.DB_PASS_DEV,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST_DEV,
        port: process.env.DB_PORT || 3306,
        dialect: process.env.DB_DIALECT || 'mysql',
        timezone: '-03:00',
    },
    production: {
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 3306,
        dialect: process.env.DB_DIALECT || 'postgresql',
        timezone: '-03:00',
    },
};
