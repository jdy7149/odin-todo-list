const saveItem = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

const getItem = (key) => {
    const data = localStorage.getItem(key);
    return JSON.parse(data);
}