const { Client } = require("pg")

async function main() {
  const adminUrl =
    "postgresql://postgres:postgres@localhost:51214/postgres?sslmode=disable"

  const client = new Client({ connectionString: adminUrl })

  try {
    await client.connect()
    await client.query("CREATE DATABASE elo")
    console.log("Database 'elo' created")
  } catch (error) {
    if (String(error.message).includes('already exists')) {
      console.log("Database 'elo' already exists")
      return
    }
    console.error(error)
    process.exitCode = 1
  } finally {
    await client.end().catch(() => {})
  }
}

main()