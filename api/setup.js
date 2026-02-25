const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function setup() {
    // 1. Extract connection info from .env
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
        console.error('❌ Error: DATABASE_URL not found in api/.env');
        return;
    }

    const baseUrl = dbUrl.substring(0, dbUrl.lastIndexOf('/')) + '/postgres';
    const targetDb = 'ums_exam_db';

    console.log('⏳ Starting Database Setup...');

    // 2. Connect to default 'postgres' db to create the new one
    const client = new Client({ connectionString: baseUrl });

    try {
        await client.connect();

        // Check if DB exists
        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${targetDb}'`);
        if (res.rowCount === 0) {
            console.log(`🔨 Creating database: ${targetDb}...`);
            await client.query(`CREATE DATABASE ${targetDb}`);
        } else {
            console.log(`✅ Database ${targetDb} already exists.`);
        }
        await client.end();

        // 3. Connect to the NEW database
        const dbClient = new Client({ connectionString: dbUrl });
        await dbClient.connect();
        console.log(`🔌 Connected to ${targetDb}. Running scripts...`);

        // Update path to look in the database folder
        const sqlDir = path.join(__dirname, '../database');
        const files = ['schema.sql', 'procedures.sql', 'seed.sql'];

        for (const file of files) {
            console.log(`📖 Executing ${file}...`);
            const sqlPath = path.join(sqlDir, file);
            const sql = fs.readFileSync(sqlPath, 'utf8');
            await dbClient.query(sql);
            console.log(`✅ ${file} completed.`);
        }

        await dbClient.end();
        console.log('\n✨ DATABASE SETUP SUCCESSFUL! You can now run the API.');

    } catch (err) {
        console.error('\n❌ SETUP FAILED:');
        console.error(err.message);
        process.exit(1);
    }
}

setup();
