const { Pool } = require('pg');

// Database connection configuration
const authDbConfig = {
  host: 'localhost',
  port: 5432,
  database: 'hrms_auth',
  user: 'postgres',
  password: 'password',
};

const hrDbConfig = {
  host: 'localhost',
  port: 5432,
  database: 'hrms_hr',
  user: 'postgres',
  password: 'password',
};

const employeeDbConfig = {
  host: 'localhost',
  port: 5432,
  database: 'hrms_employee',
  user: 'postgres',
  password: 'password',
};

async function checkDatabase(dbConfig, dbName) {
  const pool = new Pool(dbConfig);
  
  try {
    console.log(`\n=== Checking ${dbName} Database ===`);
    
    // Test connection
    const client = await pool.connect();
    console.log(`✅ Connected to ${dbName} database`);
    
    // Get table information
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    
    console.log(`📋 Tables in ${dbName}:`, tablesResult.rows.map(row => row.table_name));
    
    // Check each table for data
    for (const table of tablesResult.rows) {
      const tableName = table.table_name;
      const countResult = await client.query(`SELECT COUNT(*) FROM ${tableName}`);
      const count = countResult.rows[0].count;
      console.log(`  - ${tableName}: ${count} records`);
      
      // Show sample data for tables with data
      if (parseInt(count) > 0) {
        const sampleResult = await client.query(`SELECT * FROM ${tableName} LIMIT 3`);
        console.log(`    Sample data:`, sampleResult.rows);
      }
    }
    
    client.release();
  } catch (error) {
    console.error(`❌ Error checking ${dbName}:`, error.message);
  } finally {
    await pool.end();
  }
}

async function main() {
  console.log('🔍 Checking HRMS Database Status...\n');
  
  await checkDatabase(authDbConfig, 'Auth');
  await checkDatabase(hrDbConfig, 'HR');
  await checkDatabase(employeeDbConfig, 'Employee');
  
  console.log('\n✅ Database check complete!');
  console.log('\n💡 To run this script: node check-db.js');
  console.log('💡 Make sure PostgreSQL is running and the databases exist');
}

main().catch(console.error);
