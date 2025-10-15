import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Vehicle extends BaseModel {
  public static table = 'TGFVEI' // Nome da tabela no Oracle
  public static selfAssignPrimaryKey = true // Evita aspas duplas no Oracle

  // Colunas AD_ (Auditoria)
  @column({ columnName: 'AD_CODMARCAVEI' })
  declare adCodMarcaVei: number

  @column({ columnName: 'AD_CODMODELOVEI' })
  declare adCodModeloVei: number

  @column({ columnName: 'AD_CODMODRAS' })
  declare adCodModRas: number

  @column({ columnName: 'AD_CODPARC' })
  declare adCodParc: number

  @column({ columnName: 'AD_CODPARCPROPANTT' })
  declare adCodParcPropAntt: number

  @column({ columnName: 'AD_CODPARCRASTREADORA' })
  declare adCodParcRastreadora: number

  @column({ columnName: 'AD_CODTIP' })
  declare adCodTip: number

  @column({ columnName: 'AD_CODTIPRD' })
  declare adCodTipRd: number

  @column({ columnName: 'AD_CODTIPVEI' })
  declare adCodTipVei: number

  @column({ columnName: 'AD_CODUSUALTER' })
  declare adCodUsuAlter: number

  @column({ columnName: 'AD_CODUSUINC' })
  declare adCodUsuInc: number

  @column({ columnName: 'AD_CODUSUVAL' })
  declare adCodUsuVal: number

  @column({ columnName: 'AD_CODVEI1' })
  declare adCodVei1: number

  @column({ columnName: 'AD_CODVEI2' })
  declare adCodVei2: number

  @column({ columnName: 'AD_CODVEI3' })
  declare adCodVei3: number

  @column({ columnName: 'AD_CODVEIGRGLOBAL' })
  declare adCodVeiGrGlobal: number

  @column({ columnName: 'AD_CODVEIREBOC' })
  declare adCodVeiReboc: number

  @column({ columnName: 'AD_CODVEITRAFEGUS' })
  declare adCodVeiTrafegus: number

  @column({ columnName: 'AD_COMPVEIC' })
  declare adCompVeic: string

  @column({ columnName: 'AD_DHALTER' })
  declare adDhAlter: Date

  @column({ columnName: 'AD_DHINCLUSAO' })
  declare adDhInclusao: Date

  @column({ columnName: 'AD_DHVAL' })
  declare adDhVal: Date

  @column({ columnName: 'AD_DTENTREGATEC' })
  declare adDtEntregaTec: Date

  @column({ columnName: 'AD_DTVENCGARANTREMFORCA' })
  declare adDtVencGarantRemforca: Date

  @column({ columnName: 'AD_DTVENCVEI' })
  declare adDtVencVei: Date

  @column({ columnName: 'AD_DTVENDA' })
  declare adDtVenda: Date

  @column({ columnName: 'AD_IDVEICULOONIX' })
  declare adIdVeiculoOnix: string

  @column({ columnName: 'AD_INTEGRARPOSICOES' })
  declare adIntegrarPosicoes: string

  @column({ columnName: 'AD_NRFROTA' })
  declare adNrFrota: string

  @column({ columnName: 'AD_NRODETRAN' })
  declare adNroDetran: string

  @column({ columnName: 'AD_NROTERMINAL' })
  declare adNroTerminal: string

  @column({ columnName: 'AD_NUMANTENA' })
  declare adNumAntena: string

  @column({ columnName: 'AD_NUMCT' })
  declare adNumCt: string

  @column({ columnName: 'AD_OBSBLOQ' })
  declare adObsBloq: string

  @column({ columnName: 'AD_OBSERVACAO' })
  declare adObservacao: string

  @column({ columnName: 'AD_PASSEIO' })
  declare adPasseio: string

  @column({ columnName: 'AD_RASTREADOR' })
  declare adRastreador: string

  @column({ columnName: 'AD_RESPVENDA' })
  declare adRespVenda: string

  @column({ columnName: 'AD_SASSMAQ' })
  declare adSassMaq: string

  @column({ columnName: 'AD_SERIALRAS' })
  declare adSerialRas: string

  @column({ columnName: 'AD_TARA' })
  declare adTara: number

  @column({ columnName: 'AD_TIPOPROP' })
  declare adTipoProp: string

  @column({ columnName: 'AD_VALBD' })
  declare adValBd: number

  @column({ columnName: 'AD_VALTRANSP' })
  declare adValTransp: number

  @column({ columnName: 'AD_VENDIDO' })
  declare adVendido: string

  @column({ columnName: 'AD_VINCULADO' })
  declare adVinculado: string

  @column({ columnName: 'AD_VLRNEG' })
  declare adVlrNeg: number

  // Colunas principais
  @column({ columnName: 'AFERICAO' })
  declare afericao: string

  @column({ columnName: 'AMBOS' })
  declare ambos: string

  @column({ columnName: 'ANOFABRIC' })
  declare anoFabric: number

  @column({ columnName: 'ANOMOD' })
  declare anoMod: number

  @column({ columnName: 'ANTT' })
  declare antt: string

  @column({ columnName: 'ATIVO' })
  declare ativo: string

  @column({ columnName: 'BLOQUEADO' })
  declare bloqueado: string

  @column({ columnName: 'CAPACIDADETANQUE' })
  declare capacidadeTanque: number

  @column({ columnName: 'CAPPOTCIL' })
  declare capPotCil: number

  @column({ columnName: 'CATEGORIA' })
  declare categoria: string

  @column({ columnName: 'CAVALO' })
  declare cavalo: string

  @column({ columnName: 'CHASSIS' })
  declare chassis: string

  @column({ columnName: 'CMKG' })
  declare cmKg: number

  @column({ columnName: 'CODBEM' })
  declare codBem: number

  @column({ columnName: 'CODCENCUS' })
  declare codCencus: number

  @column({ columnName: 'CODCID' })
  declare codCid: number

  @column({ columnName: 'CODEMBARCACAO' })
  declare codEmbarcacao: number

  @column({ columnName: 'CODEMPFOLHA' })
  declare codEmpFolha: number

  @column({ columnName: 'CODFORMCUSTOFRETE' })
  declare codFormCustoFrete: number

  @column({ columnName: 'CODFORMFRETE' })
  declare codFormFrete: number

  @column({ columnName: 'CODFUNC' })
  declare codFunc: number

  @column({ columnName: 'CODMARCAMOD' })
  declare codMarcaMod: number

  @column({ columnName: 'CODMARCAVEI' })
  declare codMarcaVei: number

  @column({ columnName: 'CODMODELOVEI' })
  declare codModeloVei: number

  @column({ columnName: 'CODMOTORISTA' })
  declare codMotorista: number

  @column({ columnName: 'CODPARC' })
  declare codParc: number

  @column({ columnName: 'CODPARCGESTOR' })
  declare codParcGestor: number

  @column({ columnName: 'CODPARCPROPANTT' })
  declare codParcPropAntt: number

  @column({ columnName: 'CODPROD' })
  declare codProd: number

  @column({ columnName: 'CODPRODAGRUPAPT' })
  declare codProdAgrupapt: number

  @column({ columnName: 'CODPRODAGRUPAPTENC' })
  declare codProdAgrupaptenc: number

  @column({ columnName: 'CODQUEST' })
  declare codQuest: number

  @column({ columnName: 'CODTIPCAR' })
  declare codTipCar: number

  @column({ columnName: 'CODTIPRD' })
  declare codTipRd: number

  @column({ columnName: 'CODTIPVEI' })
  declare codTipVei: number

  @column({ columnName: 'CODVEI1' })
  declare codVei1: number

  @column({ columnName: 'CODVEI2' })
  declare codVei2: number

  @column({ columnName: 'CODVEI3' })
  declare codVei3: number

  @column({ columnName: 'CODVEICULO', isPrimary: true })
  declare codVeiculo: number

  @column({ columnName: 'COMBUSTIVEL' })
  declare combustivel: string

  @column({ columnName: 'CONDVEI' })
  declare condVei: string

  @column({ columnName: 'CONDVIN' })
  declare condVin: string

  @column({ columnName: 'COR' })
  declare cor: string

  @column({ columnName: 'CORDENATRAN' })
  declare cordenaTran: string

  @column({ columnName: 'CORFAB' })
  declare corFab: string

  @column({ columnName: 'DISTEIXOS' })
  declare distEixos: number

  @column({ columnName: 'EMITEEXPED' })
  declare emiteExped: string

  @column({ columnName: 'EMPPARC' })
  declare empParc: string

  @column({ columnName: 'ESPECIETIPO' })
  declare especieTipo: string

  @column({ columnName: 'ESPVEI' })
  declare espVei: string

  @column({ columnName: 'FOTO' })
  declare foto: string

  @column({ columnName: 'IDMCTRASTREADOR' })
  declare idMcRastreador: string

  @column({ columnName: 'KMACUM' })
  declare kmAcum: number

  @column({ columnName: 'KMATUAL' })
  declare kmAtual: number

  @column({ columnName: 'KMBASEACUM' })
  declare kmBaseAcum: number

  @column({ columnName: 'KMRODADODIA' })
  declare kmRodadoDia: number

  @column({ columnName: 'M3MAX' })
  declare m3Max: number

  @column({ columnName: 'MARCAMODELO' })
  declare marcaModelo: string

  @column({ columnName: 'MAXLOTACAO' })
  declare maxLotacao: number

  @column({ columnName: 'NOMEEMBARCACAO' })
  declare nomeEmbarcacao: string

  @column({ columnName: 'NROFROTA' })
  declare nroFrota: string

  @column({ columnName: 'NUMMOTOR' })
  declare numMotor: string

  @column({ columnName: 'NURESPPERG' })
  declare nuRespPerg: number

  @column({ columnName: 'PARTICIPACONTRPNEU' })
  declare participaContrPneu: string

  @column({ columnName: 'PESOMAX' })
  declare pesoMax: number

  @column({ columnName: 'PLACA' })
  declare placa: string

  @column({ columnName: 'POTENCIA' })
  declare potencia: number

  @column({ columnName: 'PROPRIO' })
  declare proprio: string

  @column({ columnName: 'RENAVAM' })
  declare renavam: string

  @column({ columnName: 'RESTRICAO' })
  declare restricao: string

  @column({ columnName: 'SERIAL' })
  declare serial: string

  @column({ columnName: 'TARA' })
  declare tara: number

  @column({ columnName: 'TIPCAR' })
  declare tipCar: string

  @column({ columnName: 'TIPFORMFRETE' })
  declare tipFormFrete: string

  @column({ columnName: 'TIPINT' })
  declare tipInt: string

  @column({ columnName: 'TIPO' })
  declare tipo: string

  @column({ columnName: 'TIPOAFERICAO' })
  declare tipoAfericao: string

  @column({ columnName: 'TIPOCAR' })
  declare tipoCar: string

  @column({ columnName: 'TIPOCOMBUST' })
  declare tipoCombust: string

  @column({ columnName: 'TIPOEMBARCACAO' })
  declare tipoEmbarcacao: string

  @column({ columnName: 'TIPOPROP' })
  declare tipoProp: string

  @column({ columnName: 'TIPORASTREADOR' })
  declare tipoRastreador: string

  @column({ columnName: 'TIPOROD' })
  declare tipoRod: string

  @column({ columnName: 'TIPOVEICULO' })
  declare tipoVeiculo: string

  @column({ columnName: 'TIPPROP' })
  declare tipProp: string

  @column({ columnName: 'TIPROD' })
  declare tipProd: string

  @column({ columnName: 'TIPVEI' })
  declare tipVei: string

  @column({ columnName: 'VALTRANSP' })
  declare valTransp: number

  @column({ columnName: 'VIATRANSP' })
  declare viaTransp: string

  @column({ columnName: 'VLRDEPRECMENSAL' })
  declare vlrDeprecMensal: number

  @column({ columnName: 'VLRSEGMENSAL' })
  declare vlrSegMensal: number

  @column({ columnName: 'VOLTAGEM' })
  declare voltagem: number
}
