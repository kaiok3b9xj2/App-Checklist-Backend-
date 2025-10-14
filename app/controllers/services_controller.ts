import type { HttpContext } from '@adonisjs/core/http'
import Services from '#models/services'

export default class ServicesController {
  /**
   * Listar todos os usuários
   */
  async index({ response }: HttpContext) {
    try {

      const users = await Services.query().limit(2).exec()

      const serializedUsers = users.map(services => services.serialize())

      return response.json({
        success: true,
        message: 'Serviços listados com sucesso',
        data: serializedUsers,
        total: serializedUsers.length
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar serviços',
        error: error.message
      })
    }
  }

  /**
   * Buscar usuário por ID
   */
  async show({ params, response }: HttpContext) {
    try {
      const user = await Services.findOrFail(params.id)

      return response.ok({
        success: true,
        message: 'Serviço encontrado com sucesso',
        data: user
      })
    } catch (error) {
      return response.notFound({
        success: false,
        message: 'Serviço não encontrado',
        error: error.message
      })
    }
  }

  /**
   * Buscar usuários por filtros
   */
  async search({ request, response }: HttpContext) {
    try {
      const { name, email, status } = request.qs()

      const query = Services.query()

      if (name) {
        query.whereILike('NOMESER', `%${name}%`)
      }

      if (email) {
        query.whereILike('EMAILSER', `%${email}%`)
      }

      if (status) {
        query.where('NIVELSER', status) // Usando NIVEL como filtro de status
      }

      const services = await query.exec()

      return response.ok({
        success: true,
        message: 'Busca realizada com sucesso',
        data: services,
        total: services.length,
        filters: { name, email, status }
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar serviços',
        error: error.message
      })
    }
  }
}
