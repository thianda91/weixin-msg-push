const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');
const GroupCategoryController = require('../controllers/groupCategoryController');

// 登录相关路由
router.get('/login', AdminController.showLogin);
router.post('/login', AdminController.login);
router.get('/logout', AdminController.logout);

// 仪表盘
router.get('/dashboard', AdminController.showDashboard);

// 分组管理路由
router.get('/groups', GroupCategoryController.showGroups);
router.get('/groups/add', GroupCategoryController.showAddGroup);
router.post('/groups/add', GroupCategoryController.addGroup);
router.get('/groups/edit/:id', GroupCategoryController.showEditGroup);
router.post('/groups/edit/:id', GroupCategoryController.editGroup);
router.get('/groups/delete/:id', GroupCategoryController.deleteGroup);
router.get('/groups/:id/categories', GroupCategoryController.showGroupCategories);
router.post('/groups/add-category', GroupCategoryController.addCategoryToGroup);
router.get('/groups/:groupId/remove-category/:categoryId', GroupCategoryController.removeCategoryFromGroup);

// 分类管理路由
router.get('/categories', GroupCategoryController.showCategories);
router.get('/categories/add', GroupCategoryController.showAddCategory);
router.post('/categories/add', GroupCategoryController.addCategory);
router.get('/categories/edit/:id', GroupCategoryController.showEditCategory);
router.post('/categories/edit/:id', GroupCategoryController.editCategory);
router.get('/categories/delete/:id', GroupCategoryController.deleteCategory);

module.exports = router;
