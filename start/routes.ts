/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

// Rota principal da API
router.get('/', async () => {
  return {
    message: 'Checklist API - Backend funcionandoooo!',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  }
})

// Rotas de Health Check
router.group(() => {
  router.get('/', '#controllers/health_controller.index')
  router.get('/database', '#controllers/health_controller.database')
  router.get('/detailed', '#controllers/health_controller.detailed')
}).prefix('/health')

// Rotas de Usuários
router.group(() => {
  router.get('/', '#controllers/users_controller.index')
  router.get('/search', '#controllers/users_controller.search')
  router.get('/:id', '#controllers/users_controller.show')
}).prefix('/users')

// Rotas de Checklists
router.group(() => {
  router.get('/', '#controllers/checklists_controller.index')
  router.get('/search', '#controllers/checklists_controller.search')
  router.get('/:id', '#controllers/checklists_controller.show')
}).prefix('/checklists')

// Rotas de Serviços
router.group(() => {
  router.get('/', '#controllers/services_controller.index')
  router.get('/search', '#controllers/services_controller.search')
  router.get('/:id', '#controllers/services_controller.show')
}).prefix('/services')

