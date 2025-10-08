import env from '#start/env'
import { defineConfig } from '@adonisjs/lucid'

const databaseConfig = defineConfig({
  connection: 'oracle',
  connections: {
    oracle: {
      client: 'oracledb',
      connection: {
        host: env.get('DB_HOST'),
        port: env.get('DB_PORT'),
        user: env.get('DB_USER'),
        password: env.get('DB_PASSWORD'),
        database: env.get('DB_DATABASE'),
        // Configurações específicas do Oracle
        connectString: env.get('DB_CONNECT_STRING') || 
                      `${env.get('DB_HOST')}:${env.get('DB_PORT')}/${env.get('DB_SID') || env.get('DB_SERVICE_NAME') || env.get('DB_DATABASE')}`,
      },
      // Configurações para Oracle
      useNullAsDefault: true,
      migrations: {
        naturalSort: true,
        paths: ['database/migrations'],
      },
      seeders: {
        paths: ['database/seeders'],
      },
    },
  },
})

export default databaseConfig
