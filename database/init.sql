-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS subscription_platform DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 使用数据库
USE subscription_platform;

-- 创建管理员表
CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 创建用户表（存储微信用户信息）
CREATE TABLE IF NOT EXISTS user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    open_id VARCHAR(100) NOT NULL UNIQUE,
    nickname VARCHAR(100),
    avatar VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 创建分组表
CREATE TABLE IF NOT EXISTS `group` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 创建分类表
CREATE TABLE IF NOT EXISTS category (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 创建分组分类关联表
CREATE TABLE IF NOT EXISTS group_category (
    id INT AUTO_INCREMENT PRIMARY KEY,
    group_id INT NOT NULL,
    category_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (group_id) REFERENCES `group`(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES category(id) ON DELETE CASCADE,
    UNIQUE KEY unique_group_category (group_id, category_id)
);

-- 创建用户订阅表
CREATE TABLE IF NOT EXISTS user_subscription (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    target_type ENUM('group', 'category') NOT NULL,
    target_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_subscription (user_id, target_type, target_id)
);

-- 插入默认管理员数据
INSERT INTO admin (username, password) VALUES ('admin', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW'); -- 密码: admin

-- 插入示例分组数据
INSERT INTO `group` (name, description) VALUES 
('系统通知', '系统相关的通知'),
('活动通知', '活动相关的通知'),
('业务通知', '业务相关的通知');

-- 插入示例分类数据
INSERT INTO category (name, description) VALUES 
('系统更新', '系统更新相关的通知'),
('系统维护', '系统维护相关的通知'),
('活动预告', '活动预告相关的通知'),
('活动结果', '活动结果相关的通知'),
('业务提醒', '业务提醒相关的通知'),
('业务变更', '业务变更相关的通知');

-- 插入示例分组分类关联数据
INSERT INTO group_category (group_id, category_id) VALUES 
(1, 1), -- 系统通知 - 系统更新
(1, 2), -- 系统通知 - 系统维护
(2, 3), -- 活动通知 - 活动预告
(2, 4), -- 活动通知 - 活动结果
(3, 5), -- 业务通知 - 业务提醒
(3, 6); -- 业务通知 - 业务变更
