// 待办事项列表模块
class TodoList {
    constructor(storage) {
        this.storage = storage;
        this.todos = this.storage.get() || [];
    }
    
    // 添加待办事项
    add(text) {
        if (!text || text.trim() === '') {
            return { success: false, message: '待办事项不能为空' };
        }
        
        const newTodo = {
            id: Date.now(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.todos.push(newTodo);
        
        if (this.storage.save(this.todos)) {
            return { success: true, data: newTodo };
        } else {
            this.todos.pop(); // 如果保存失败，回滚
            return { success: false, message: '保存失败，请重试' };
        }
    }
    
    // 删除待办事项
    delete(id) {
        const initialLength = this.todos.length;
        this.todos = this.todos.filter(todo => todo.id !== id);
        
        if (this.todos.length < initialLength) {
            if (this.storage.save(this.todos)) {
                return { success: true };
            } else {
                // 如果保存失败，恢复数据
                this.todos = this.storage.get() || [];
                return { success: false, message: '删除失败，请重试' };
            }
        }
        
        return { success: false, message: '未找到对应的待办事项' };
    }
    
    // 清空所有待办事项
    clearAll() {
        const hadItems = this.todos.length > 0;
        this.todos = [];
        
        if (this.storage.save(this.todos)) {
            return { success: true, hadItems };
        } else {
            // 如果保存失败，恢复数据
            this.todos = this.storage.get() || [];
            return { success: false, message: '清空失败，请重试' };
        }
    }
    
    // 获取所有待办事项
    getAll() {
        return [...this.todos]; // 返回副本，避免直接修改
    }
    
    // 获取待办事项数量
    getCount() {
        return this.todos.length;
    }
}

export default TodoList;