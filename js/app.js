import Storage from './modules/storage.js';
import TodoList from './modules/TodoList.js';
import TodoItem from './components/TodoItem.js';
import AddTodo from './components/AddTodo.js';

class TodoApp {
    constructor() {
        // 初始化存储和待办事项列表
        this.storage = new Storage('js-todo-app');
        this.todoList = new TodoList(this.storage);
        
        // 获取DOM元素
        this.todoListElement = document.getElementById('todoList');
        this.clearAllBtn = document.getElementById('clearAllBtn');
        
        // 初始化组件
        this.addTodoComponent = new AddTodo(this.addTodo.bind(this));
        
        // 设置事件监听
        this.setupEventListeners();
        
        // 初始渲染
        this.renderTodoList();
    }
    
    // 设置事件监听
    setupEventListeners() {
        // 清空所有按钮事件
        this.clearAllBtn.addEventListener('click', () => {this.clearAllTodos();});
    }
    
    // 添加待办事项
    addTodo(text) {
        const result = this.todoList.add(text);
        
        if (result.success) {
            this.renderTodoList();
        }
        
        return result;
    }
    
    // 删除待办事项
    deleteTodo(id) {
        if (confirm('确定要删除这个待办事项吗？')) {
            const result = this.todoList.delete(id);
            
            if (result.success) {
                this.renderTodoList();
            } else {
                alert(result.message || '删除失败，请重试');
            }
        }
    }
    
    // 清空所有待办事项
    clearAllTodos() {
        if (this.todoList.getCount() === 0) {
            alert('当前没有待办事项');
            return;
        }
        
        if (confirm('确定要清空所有待办事项吗?')) {
            const result = this.todoList.clearAll();
            
            if (result.success) {
                this.renderTodoList();
                
                if (result.hadItems) {
                    alert('已清空所有待办事项');
                }
            } else {
                alert(result.message || '清空失败，请重试');
            }
        }
    }
    
    // 渲染待办事项列表
    renderTodoList() {
        // 清空当前列表
        this.todoListElement.innerHTML = '';
        
        const todos = this.todoList.getAll();
        
        if (todos.length === 0) {
            // 显示空状态
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.textContent = '暂无待办事项，添加一个吧！';
            this.todoListElement.appendChild(emptyState);
        } else {
            // 渲染每个待办事项
            todos.forEach(todo => {
                const todoItem = new TodoItem(todo, this.deleteTodo.bind(this));
                this.todoListElement.appendChild(todoItem.createElement());
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});