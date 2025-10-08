import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class UsersController {
  /**
   * Listar todos os usuários
   */
  async index({ response }: HttpContext) {
    try {

      const users = await User.query().limit(2).exec()

      const serializedUsers = users.map(user => user.serialize())

      return response.json({
        success: true,
        message: 'Usuários listados com sucesso',
        data: serializedUsers,
        total: serializedUsers.length
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar usuários',
        error: error.message
      })
    }
  }

  /**
   * Buscar usuário por ID
   */
  async show({ params, response }: HttpContext) {
    try {
      const user = await User.findOrFail(params.id)

      return response.ok({
        success: true,
        message: 'Usuário encontrado com sucesso',
        data: user
      })
    } catch (error) {
      return response.notFound({
        success: false,
        message: 'Usuário não encontrado',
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

      const query = User.query()

      if (name) {
        query.whereILike('NOMEUSU', `%${name}%`)
      }

      if (email) {
        query.whereILike('EMAIL', `%${email}%`)
      }

      if (status) {
        query.where('NIVEL', status) // Usando NIVEL como filtro de status
      }

      const users = await query.exec()

      return response.ok({
        success: true,
        message: 'Busca realizada com sucesso',
        data: users,
        total: users.length,
        filters: { name, email, status }
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar usuários',
        error: error.message
      })
    }
  }
}
