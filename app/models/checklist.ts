import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Checklist extends BaseModel {
  public static table = 'TCFCHKOPER'
  public static primaryKey = 'NUCHECK'
  public static selfAssignPrimaryKey = true

  @column({ columnName: 'NUCHECK', isPrimary: true })
  declare nucheck: number

  @column({ columnName: 'CODEMP' })
  declare codEmp: number

  @column({ columnName: 'CODUSU' })
  declare codUsu: number

  @column.dateTime({ columnName: 'DHALTER' })
  declare dhalter: DateTime | null

  @column({ columnName: 'CODMOD' })
  declare codMod: string | number

  @column({ columnName: 'CODVEICULO' })
  declare codVeiculo: string | number

  @column({ columnName: 'TIPCHECK' })
  declare tipCheck: string

  @column({ columnName: 'CODEMPOS' })
  declare codEmpos: number

  @column({ columnName: 'NUMOS' })
  declare numOs: string | number

  @column({ columnName: 'STATUS' })
  declare status: string

  @column({ columnName: 'KM' })
  declare km: number | null

  @column({ columnName: 'HORIMETRO' })
  declare horimetro: number | null

  @column({ columnName: 'CODLOCAL' })
  declare codLocal: string | number

  @column({ columnName: 'STEP' })
  declare step: number | string

  @column.dateTime({ columnName: 'DHINI' })
  declare dhIni: DateTime | null

  @column.dateTime({ columnName: 'DHFIN' })
  declare dhFin: DateTime | null

  @column({ columnName: 'CODCENCUS' })
  declare codCenCus: number | string

  @column({ columnName: 'ASSINATURA' })
  declare assinatura: string | null
}