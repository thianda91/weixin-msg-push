const Group = require('../models/group');
const Category = require('../models/category');

class GroupCategoryController {
  // 显示分组列表
  static async showGroups(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    try {
      const groups = await Group.getAll();
      res.render('admin/groups', { groups });
    } catch (error) {
      console.error('获取分组列表失败:', error);
      res.render('admin/groups', { groups: [], error: '获取分组列表失败' });
    }
  }

  // 显示添加分组页面
  static async showAddGroup(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }
    res.render('admin/addGroup');
  }

  // 处理添加分组请求
  static async addGroup(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { name, description } = req.body;

    try {
      await Group.create(name, description);
      res.redirect('/admin/groups');
    } catch (error) {
      console.error('添加分组失败:', error);
      res.render('admin/addGroup', { error: '添加分组失败' });
    }
  }

  // 显示编辑分组页面
  static async showEditGroup(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { id } = req.params;

    try {
      const group = await Group.findById(id);
      if (!group) {
        return res.redirect('/admin/groups');
      }
      res.render('admin/editGroup', { group });
    } catch (error) {
      console.error('获取分组信息失败:', error);
      res.redirect('/admin/groups');
    }
  }

  // 处理编辑分组请求
  static async editGroup(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { id } = req.params;
    const { name, description } = req.body;

    try {
      await Group.update(id, name, description);
      res.redirect('/admin/groups');
    } catch (error) {
      console.error('编辑分组失败:', error);
      res.render('admin/editGroup', { error: '编辑分组失败' });
    }
  }

  // 处理删除分组请求
  static async deleteGroup(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { id } = req.params;

    try {
      await Group.delete(id);
      res.redirect('/admin/groups');
    } catch (error) {
      console.error('删除分组失败:', error);
      res.redirect('/admin/groups');
    }
  }

  // 显示分组的分类管理页面
  static async showGroupCategories(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { id } = req.params;

    try {
      const group = await Group.findById(id);
      const categories = await Category.getAll();
      const groupCategories = await Group.getCategories(id);

      // 标记哪些分类已添加到分组
      const markedCategories = categories.map(category => ({
        ...category,
        isAdded: groupCategories.some(gc => gc.id === category.id)
      }));

      res.render('admin/groupCategories', { group, categories: markedCategories });
    } catch (error) {
      console.error('获取分组分类失败:', error);
      res.redirect('/admin/groups');
    }
  }

  // 处理添加分类到分组
  static async addCategoryToGroup(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { groupId, categoryId } = req.body;

    try {
      await Group.addCategory(groupId, categoryId);
      res.redirect(`/admin/groups/${groupId}/categories`);
    } catch (error) {
      console.error('添加分类到分组失败:', error);
      res.redirect(`/admin/groups/${groupId}/categories`);
    }
  }

  // 处理从分组中移除分类
  static async removeCategoryFromGroup(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { groupId, categoryId } = req.params;

    try {
      await Group.removeCategory(groupId, categoryId);
      res.redirect(`/admin/groups/${groupId}/categories`);
    } catch (error) {
      console.error('从分组中移除分类失败:', error);
      res.redirect(`/admin/groups/${groupId}/categories`);
    }
  }

  // 显示分类列表
  static async showCategories(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    try {
      const categories = await Category.getAll();
      res.render('admin/categories', { categories });
    } catch (error) {
      console.error('获取分类列表失败:', error);
      res.render('admin/categories', { categories: [], error: '获取分类列表失败' });
    }
  }

  // 显示添加分类页面
  static async showAddCategory(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }
    res.render('admin/addCategory');
  }

  // 处理添加分类请求
  static async addCategory(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { name, description } = req.body;

    try {
      await Category.create(name, description);
      res.redirect('/admin/categories');
    } catch (error) {
      console.error('添加分类失败:', error);
      res.render('admin/addCategory', { error: '添加分类失败' });
    }
  }

  // 显示编辑分类页面
  static async showEditCategory(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { id } = req.params;

    try {
      const category = await Category.findById(id);
      if (!category) {
        return res.redirect('/admin/categories');
      }
      res.render('admin/editCategory', { category });
    } catch (error) {
      console.error('获取分类信息失败:', error);
      res.redirect('/admin/categories');
    }
  }

  // 处理编辑分类请求
  static async editCategory(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { id } = req.params;
    const { name, description } = req.body;

    try {
      await Category.update(id, name, description);
      res.redirect('/admin/categories');
    } catch (error) {
      console.error('编辑分类失败:', error);
      res.render('admin/editCategory', { error: '编辑分类失败' });
    }
  }

  // 处理删除分类请求
  static async deleteCategory(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }

    const { id } = req.params;

    try {
      await Category.delete(id);
      res.redirect('/admin/categories');
    } catch (error) {
      console.error('删除分类失败:', error);
      res.redirect('/admin/categories');
    }
  }
}

module.exports = GroupCategoryController;
