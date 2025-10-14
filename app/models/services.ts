//import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Services extends BaseModel {
  public static table = 'TSIUSU' // Nome da tabela no Oracle
  //public static primaryKey = 'CODUSU' // Chave primária Oracle
  public static selfAssignPrimaryKey = true // Evita aspas duplas no Oracle

  @column({ columnName: 'CODUSU' })
  declare codUsu: number

  @column({ columnName: 'NOMEUSU' })
  declare nomeUsu: string

  @column({ columnName: 'EMAIL' })
  declare email: string

  @column({ columnName: 'CONTACESSO' })
  declare contaAcesso: string

  @column({ columnName: 'INTERNO' })
  declare interno: string

  @column({ columnName: 'CODGRUPO' })
  declare codGrupo: number

  @column({ columnName: 'CODEMP' })
  declare codEmp: number

  @column({ columnName: 'CODFUNC' })
  declare codFunc: number

  @column({ columnName: 'NIVEL' })
  declare nivel: number

  @column({ columnName: 'CPF' })
  declare cpf: string

  @column({ columnName: 'RG' })
  declare rg: string

  @column({ columnName: 'NOMEUSUCPLT' })
  declare nomeUsuCplt: string

  @column({ columnName: 'USER_NAME' })
  declare userName: string
}
