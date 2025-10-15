import type { HttpContext } from '@adonisjs/core/http'
import Vehicle from '#models/vehicle'

export default class VehiclesController {
  /**
   * Listar todos os veículos
   */
  async index({ response }: HttpContext) {
    try {
      const vehicles = await Vehicle.query().limit(50).exec()

      const serializedVehicles = vehicles.map(vehicle => vehicle.serialize())

      return response.json({
        success: true,
        message: 'Veículos listados com sucesso',
        data: serializedVehicles,
        total: serializedVehicles.length
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar veículos',
        error: error.message
      })
    }
  }

  /**
   * Buscar veículo por ID
   */
  async show({ params, response }: HttpContext) {
    try {
      const vehicle = await Vehicle.findOrFail(params.id)

      return response.ok({
        success: true,
        message: 'Veículo encontrado com sucesso',
        data: vehicle
      })
    } catch (error) {
      return response.notFound({
        success: false,
        message: 'Veículo não encontrado',
        error: error.message
      })
    }
  }

  /**
   * Buscar veículos por filtros
   */
  async search({ request, response }: HttpContext) {
    try {
      const { 
        placa, 
        marcaModelo, 
        tipoVeiculo, 
        ativo, 
        codVeiculo,
        codMarcaVei,
        codModeloVei,
        combustivel,
        anoFabric,
        anoMod,
        limite = 50
      } = request.qs()

      const query = Vehicle.query()
        .select([
          'CODVEICULO',
          'PLACA',
          'MARCAMODELO',
          'TIPOVEICULO',
          'ATIVO',
          'COMBUSTIVEL',
          'ANOFABRIC',
          'ANOMOD',
          'CHASSIS',
          'RENAVAM',
          'POTENCIA',
          'CAPACIDADETANQUE',
          'PESOMAX',
          'TARA',
          'MAXLOTACAO',
          'KMATUAL',
          'KMACUM',
          'CODMARCAVEI',
          'CODMODELOVEI',
          'COR',
          'NROFROTA',
          'PROPRIO',
          'BLOQUEADO'
        ])

      // Filtros principais para busca rápida
      if (codVeiculo) {
        query.where('CODVEICULO', codVeiculo)
      }

      if (placa) {
        query.whereILike('PLACA', `%${placa.toUpperCase()}%`)
      }

      // Filtros adicionais
      if (marcaModelo) {
        query.whereILike('MARCAMODELO', `%${marcaModelo}%`)
      }

      if (tipoVeiculo) {
        query.whereILike('TIPOVEICULO', `%${tipoVeiculo}%`)
      }

      if (ativo) {
        query.where('ATIVO', ativo.toUpperCase())
      }

      if (codMarcaVei) {
        query.where('CODMARCAVEI', codMarcaVei)
      }

      if (codModeloVei) {
        query.where('CODMODELOVEI', codModeloVei)
      }

      if (combustivel) {
        query.whereILike('COMBUSTIVEL', `%${combustivel}%`)
      }

      if (anoFabric) {
        query.where('ANOFABRIC', anoFabric)
      }

      if (anoMod) {
        query.where('ANOMOD', anoMod)
      }

      // Ordenar por placa para facilitar a busca
      query.orderBy('PLACA', 'asc')

      const vehicles = await query.limit(parseInt(limite)).exec()

      // Serializar os dados para o frontend
      const serializedVehicles = vehicles.map(vehicle => ({
        codVeiculo: vehicle.codVeiculo,
        placa: vehicle.placa,
        marcaModelo: vehicle.marcaModelo || 'Não informado',
        tipoVeiculo: vehicle.tipoVeiculo || 'Não informado',
        ativo: vehicle.ativo,
        combustivel: vehicle.combustivel || 'Não informado',
        anoFabric: vehicle.anoFabric,
        anoMod: vehicle.anoMod,
        chassis: vehicle.chassis || 'Não informado',
        renavam: vehicle.renavam || 'Não informado',
        potencia: vehicle.potencia,
        capacidadeTanque: vehicle.capacidadeTanque,
        pesoMax: vehicle.pesoMax,
        tara: vehicle.tara,
        maxLotacao: vehicle.maxLotacao,
        kmAtual: vehicle.kmAtual,
        kmAcum: vehicle.kmAcum,
        codMarcaVei: vehicle.codMarcaVei,
        codModeloVei: vehicle.codModeloVei,
        cor: vehicle.cor || 'Não informado',
        nroFrota: vehicle.nroFrota || 'Não informado',
        proprio: vehicle.proprio,
        bloqueado: vehicle.bloqueado
      }))

      return response.ok({
        success: true,
        message: 'Busca realizada com sucesso',
        data: serializedVehicles,
        total: serializedVehicles.length,
        filters: { 
          placa, 
          marcaModelo, 
          tipoVeiculo, 
          ativo, 
          codVeiculo,
          codMarcaVei,
          codModeloVei,
          combustivel,
          anoFabric,
          anoMod,
          limite
        }
      })
    } catch (error) {
      console.error('Erro ao buscar veículos:', error)
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar veículos',
        error: error.message
      })
    }
  }

  /**
   * Criar novo veículo
   */
  async store({ request, response }: HttpContext) {
    try {
      const vehicleData = request.only([
        'placa', 'marcaModelo', 'tipoVeiculo', 'ativo', 'combustivel',
        'anoFabric', 'anoMod', 'chassis', 'renavam', 'potencia',
        'capacidadeTanque', 'pesoMax', 'tara', 'maxLotacao'
      ])

      const vehicle = await Vehicle.create(vehicleData)

      return response.created({
        success: true,
        message: 'Veículo criado com sucesso',
        data: vehicle
      })
    } catch (error) {
      return response.badRequest({
        success: false,
        message: 'Erro ao criar veículo',
        error: error.message
      })
    }
  }

  /**
   * Atualizar veículo existente
   */
  async update({ params, request, response }: HttpContext) {
    try {
      const vehicle = await Vehicle.findOrFail(params.id)
      
      const vehicleData = request.only([
        'placa', 'marcaModelo', 'tipoVeiculo', 'ativo', 'combustivel',
        'anoFabric', 'anoMod', 'chassis', 'renavam', 'potencia',
        'capacidadeTanque', 'pesoMax', 'tara', 'maxLotacao'
      ])

      vehicle.merge(vehicleData)
      await vehicle.save()

      return response.ok({
        success: true,
        message: 'Veículo atualizado com sucesso',
        data: vehicle
      })
    } catch (error) {
      return response.badRequest({
        success: false,
        message: 'Erro ao atualizar veículo',
        error: error.message
      })
    }
  }

  /**
   * Deletar veículo
   */
  async destroy({ params, response }: HttpContext) {
    try {
      const vehicle = await Vehicle.findOrFail(params.id)
      await vehicle.delete()

      return response.ok({
        success: true,
        message: 'Veículo deletado com sucesso'
      })
    } catch (error) {
      return response.badRequest({
        success: false,
        message: 'Erro ao deletar veículo',
        error: error.message
      })
    }
  }

  /**
   * Buscar veículos por placa específica
   */
  async findByPlate({ params, response }: HttpContext) {
    try {
      const vehicles = await Vehicle.query()
        .where('PLACA', params.placa)
        .exec()

      return response.ok({
        success: true,
        message: 'Busca por placa realizada com sucesso',
        data: vehicles,
        total: vehicles.length
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar veículo por placa',
        error: error.message
      })
    }
  }

  /**
   * Buscar veículos ativos
   */
  async active({ response }: HttpContext) {
    try {
      const vehicles = await Vehicle.query()
        .where('ATIVO', 'S')
        .limit(100)
        .exec()

      return response.ok({
        success: true,
        message: 'Veículos ativos listados com sucesso',
        data: vehicles,
        total: vehicles.length
      })
    } catch (error) {
      return response.internalServerError({
        success: false,
        message: 'Erro ao buscar veículos ativos',
        error: error.message
      })
    }
  }
}
