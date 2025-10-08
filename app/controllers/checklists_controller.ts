import type { HttpContext } from '@adonisjs/core/http'
import Checklist from '#models/checklist'
//import { serialize } from 'v8'

export default class ChecklistsController {
  /**
   * Listar checklists
   */
  async index({ request, response }: HttpContext) {
    try {
      const { limit = 20 } = request.qs()

      const items = await Checklist.query().limit(Number(limit)).exec()
      const data = items.map((item) => {
        const serialized = item.serialize()
        return {
          id: serialized.nucheck,
          codEmp: serialized.codEmp,
          codUsu: serialized.codUsu,
          dhalter: serialized.dhalter,
          codMod: serialized.codMod,
          codVeiculo: serialized.codVeiculo,
          tipCheck: serialized.tipCheck,
          codEmpos: serialized.codEmpos,
          numOs: serialized.numOs,
          status: serialized.status,
          km: serialized.km,
          horimetro: serialized.horimetro,
          codLocal: serialized.codLocal,
          step: serialized.step,
          dhIni: serialized.dhIni,
          dhFin: serialized.dhFin,
          codCenCus: serialized.codCenCus,
        }
      })

      return response.ok({
        success: true,
        message: 'Checklists listados com sucesso',
        data,
        total: data.length,
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar checklists',
        error: error.message,
      })
    }
  }

  /**
   * Buscar checklist por NUCHECK
   */
  async show({ params, response }: HttpContext) {
    try {
      const checklist = await Checklist.findOrFail(params.id)
      return response.ok({
        success: true,
        message: 'Checklist encontrado com sucesso',
        data: checklist,
      })
    } catch (error) {
      return response.notFound({
        success: false,
        message: 'Checklist não encontrado',
        error: error.message,
      })
    }
  }

  /**
   * Buscar checklists por filtros
   */
  async search({ request, response }: HttpContext) {
    try {
      const {
        codemp,
        codusu,
        status,
        tipcheck,
        codveiculo,
        numos,
        step,
      } = request.qs()

      const query = Checklist.query()

      if (codemp) query.where('CODEMP', codemp)
      if (codusu) query.where('CODUSU', codusu)
      if (status) query.where('STATUS', status)
      if (tipcheck) query.where('TIPCHECK', tipcheck)
      if (codveiculo) query.where('CODVEICULO', codveiculo)
      if (numos) query.where('NUMOS', numos)
      if (step) query.where('STEP', step)

      const results = await query.exec()
      return response.ok({
        success: true,
        message: 'Busca realizada com sucesso',
        data: results,
        total: results.length,
        filters: { codemp, codusu, status, tipcheck, codveiculo, numos, step },
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar checklists',
        error: error.message,
      })
    }
  }
}
