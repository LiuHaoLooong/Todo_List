// 单个待办事项组件
class TodoItem {
    constructor(todo, onDelete) {
        this.todo = todo;
        this.onDelete = onDelete;
        this.element = null;
    }
    
    // 创建DOM元素
    createElement() {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'todo-item';
        itemDiv.setAttribute('data-id', this.todo.id);
        
        itemDiv.innerHTML = `
            <span class="todo-text">${this.todo.text}</span>
            <button class="delete-btn">删除</button>
        `;
        
        // 添加删除事件
        const deleteBtn = itemDiv.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            this.onDelete(this.todo.id);
        });
        
        this.element = itemDiv;
        return itemDiv;
    }
    
    // 从DOM中移除
    remove() {
        if (this.element) {
            this.element.remove();
        }
    }
}

export default TodoItem;