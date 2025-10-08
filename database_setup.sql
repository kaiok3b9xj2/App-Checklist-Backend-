-- Script SQL para configuração inicial do banco Oracle
-- Execute estes comandos no seu banco Oracle para preparar o ambiente

-- 1. A tabela TESTE_TSIUSU já existe com a estrutura completa

-- 2. Criar índices para melhor performance
CREATE INDEX idx_teste_tsiusu_email ON TESTE_TSIUSU(EMAIL);
CREATE INDEX idx_teste_tsiusu_nomeusu ON TESTE_TSIUSU(NOMEUSU);
CREATE INDEX idx_teste_tsiusu_nivel ON TESTE_TSIUSU(NIVEL);
CREATE INDEX idx_teste_tsiusu_cpf ON TESTE_TSIUSU(CPF);

-- 3. Inserir dados de exemplo na tabela TESTE_TSIUSU
INSERT INTO TESTE_TSIUSU (CODUSU, NOMEUSU, EMAIL, CONTACESSO, INTERNO, CODGRUPO, CODEMP, NIVEL, CPF, RG, NOMEUSUCPLT, USER_NAME) VALUES 
(1, 'JOAO', 'joao.silva@email.com', 'joao123', 'S', 1, 1, 1, '12345678901', '1234567', 'João Silva Santos', 'joao.silva');

INSERT INTO TESTE_TSIUSU (CODUSU, NOMEUSU, EMAIL, CONTACESSO, INTERNO, CODGRUPO, CODEMP, NIVEL, CPF, RG, NOMEUSUCPLT, USER_NAME) VALUES 
(2, 'MARIA', 'maria.santos@email.com', 'maria123', 'S', 1, 1, 2, '98765432109', '9876543', 'Maria Santos Costa', 'maria.santos');

INSERT INTO TESTE_TSIUSU (CODUSU, NOMEUSU, EMAIL, CONTACESSO, INTERNO, CODGRUPO, CODEMP, NIVEL, CPF, RG, NOMEUSUCPLT, USER_NAME) VALUES 
(3, 'PEDRO', 'pedro.oliveira@email.com', 'pedro123', 'N', 2, 1, 1, '11122233344', '1112223', 'Pedro Oliveira Lima', 'pedro.oliveira');

-- 4. Commit das alterações
COMMIT;

-- 5. Verificar se os dados foram inseridos
SELECT * FROM TESTE_TSIUSU ORDER BY CODUSU;

-- 6. Testar a consulta de health check
SELECT SYSDATE FROM DUAL;

-- 7. Verificar informações da instância (para health check detalhado)
SELECT 
    INSTANCE_NAME,
    VERSION,
    STATUS,
    DATABASE_STATUS,
    STARTUP_TIME
FROM V$INSTANCE;
