// 添加待办事项组件
class AddTodo {
    constructor(onAdd) {
        this.onAdd = onAdd;
        this.inputElement = document.getElementById('todoInput');
        this.buttonElement = document.getElementById('addBtn');
        
        this.setupEventListeners();
    }
    
    // 设置事件监听
    setupEventListeners() {
        // 按钮点击事件
        this.buttonElement.addEventListener('click', () => {
            this.handleAdd();
        });
        
        // 输入框回车事件
        this.inputElement.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleAdd();
            }
        });
    }
    
    // 处理添加操作
    handleAdd() {
        const text = this.inputElement.value.trim();
        
        if (text) {
            const result = this.onAdd(text);
            if (result.success) {
                this.inputElement.value = ''; // 清空输入框
                this.inputElement.focus();   // 重新聚焦
            } else {
                alert(result.message || '添加失败，请重试');
            }
        } else {
            alert('请输入待办事项内容');
        }
    }
}

export default AddTodo;