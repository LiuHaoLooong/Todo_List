// 本地存储
class Storage {
    constructor(key) {
        this.key = key;
    }
    
    // 获取数据
    get() {
        try {
            const data = localStorage.getItem(this.key);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('获取本地存储数据失败:', error);
            return [];
        }
    }
    
    // 保存数据
    save(data) {
        try {
            localStorage.setItem(this.key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('保存数据到本地存储失败:', error);
            return false;
        }
    }
    
    // 清空数据
    clear() {
        try {
            localStorage.removeItem(this.key);
            return true;
        } catch (error) {
            console.error('清空本地存储数据失败:', error);
            return false;
        }
    }
}

export default Storage;