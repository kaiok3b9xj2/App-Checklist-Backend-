import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class HealthController {
  /**
   * Health check geral da API
   */
  async index({ response }: HttpContext) {
    try {
      const startTime = Date.now()
      
      // Teste básico de conectividade com o banco
      await db.rawQuery('SELECT 1 FROM DUAL')
      
      const responseTime = Date.now() - startTime
      
      return response.ok({
        success: true,
        message: 'API funcionando corretamente',
        data: {
          status: 'healthy',
          timestamp: new Date().toISOString(),
          uptime: process.uptime(),
          responseTime: `${responseTime}ms`,
          environment: process.env.NODE_ENV,
          version: '1.0.0'
        }
      })
    } catch (error) {
      return response.serviceUnavailable({
        success: false,
        message: 'Serviço indisponível',
        data: {
          status: 'unhealthy',
          timestamp: new Date().toISOString(),
          error: error.message
        }
      })
    }
  }

  /**
   * Health check específico do banco de dados
   */
  async database({ response }: HttpContext) {
    try {
      const startTime = Date.now()
      
      // Testa a conexão com o banco Oracle
      const result = await db.rawQuery('SELECT SYSDATE FROM DUAL')
      const responseTime = Date.now() - startTime
      
      // Informações adicionais do banco
      const dbInfo = await db.rawQuery(`
        SELECT 
          INSTANCE_NAME,
          VERSION,
          STATUS,
          DATABASE_STATUS,
          STARTUP_TIME
        FROM V$INSTANCE
      `)
      
      return response.ok({
        success: true,
        message: 'Conexão com banco Oracle OK',
        data: {
          status: 'connected',
          responseTime: `${responseTime}ms`,
          timestamp: new Date().toISOString(),
          serverTime: result.rows?.[0]?.[0] || null,
          database: {
            instance: dbInfo.rows?.[0]?.[0] || 'N/A',
            version: dbInfo.rows?.[0]?.[1] || 'N/A',
            status: dbInfo.rows?.[0]?.[2] || 'N/A',
            databaseStatus: dbInfo.rows?.[0]?.[3] || 'N/A',
            startupTime: dbInfo.rows?.[0]?.[4] || 'N/A'
          }
        }
      })
    } catch (error) {
      return response.serviceUnavailable({
        success: false,
        message: 'Erro na conexão com o banco Oracle',
        data: {
          status: 'disconnected',
          timestamp: new Date().toISOString(),
          error: error.message,
          details: 'Verifique as configurações de conexão com o Oracle'
        }
      })
    }
  }

  /**
   * Health check detalhado com métricas
   */
  async detailed({ response }: HttpContext) {
    try {
      const startTime = Date.now()
      
      // Testa conexão com banco
      await db.rawQuery('SELECT 1 FROM DUAL')
      const dbResponseTime = Date.now() - startTime
      
      // Informações do sistema
      const memoryUsage = process.memoryUsage()
      
      return response.ok({
        success: true,
        message: 'Health check detalhado',
        data: {
          api: {
            status: 'healthy',
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
            version: '1.0.0',
            environment: process.env.NODE_ENV
          },
          database: {
            status: 'connected',
            responseTime: `${dbResponseTime}ms`,
            connection: 'Oracle'
          },
          system: {
            memory: {
              rss: `${Math.round(memoryUsage.rss / 1024 / 1024)}MB`,
              heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`,
              heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
              external: `${Math.round(memoryUsage.external / 1024 / 1024)}MB`
            },
            cpu: {
              platform: process.platform,
              arch: process.arch,
              nodeVersion: process.version
            }
          }
        }
      })
    } catch (error) {
      return response.serviceUnavailable({
        success: false,
        message: 'Falha no health check detalhado',
        data: {
          status: 'unhealthy',
          timestamp: new Date().toISOString(),
          error: error.message
        }
      })
    }
  }
}
