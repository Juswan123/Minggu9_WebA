const fs = require('fs').promises;
const path = require('path');
const TASKS_FILE = path.join(__dirname, 'tasks.json');

/**
 @returns {Promise<Array>}
 */
async function readTasks() {
  try {
    const data = await fs.readFile(TASKS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

/**
 @param {Array} tasks 
 */
async function writeTasks(tasks) {
  await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
}

/**
 @param {string} description
 */
async function addTask(description) {
  const tasks = await readTasks();
  
  let newId = 1;
  if (tasks.length > 0) {
    const maxId = Math.max(...tasks.map(t => t.id));
    newId = maxId + 1;
  }
  
  const newTask = {
    id: newId,
    description: description,
    completed: false,
    createdAt: new Date().toISOString()
  };
  
  tasks.push(newTask);
  await writeTasks(tasks);
  
  console.log(`✓ Task berhasil ditambahkan dengan ID ${newId}: "${description}"`);
}

async function listTasks() {
  const tasks = await readTasks();
  
  if (tasks.length === 0) {
    console.log('Tidak ada task. Tambahkan task baru dengan: node index.js add "nama task"');
    return;
  }
  
  console.log('\n=== DAFTAR TUGAS ===\n');
  
  tasks.forEach((task, index) => {
    const status = task.completed ? '✓' : '○';
    const statusText = task.completed ? 'SELESAI' : 'BELUM';
    
    console.log(`${index + 1}. [${status}] ${task.description}`);
    console.log(`   ID: ${task.id} | Status: ${statusText}`);
    console.log('');
  });
}

/**
 @param {number} taskId 
 */
async function completeTask(taskId) {
  const tasks = await readTasks();
  const task = tasks.find(t => t.id === parseInt(taskId));
  
  if (!task) {
    console.log(`✗ Task dengan ID ${taskId} tidak ditemukan`);
    return;
  }
  
  if (task.completed) {
    console.log(`Task "${task.description}" sudah selesai sebelumnya`);
    return;
  }
  
  task.completed = true;
  task.completedAt = new Date().toISOString();
  
  await writeTasks(tasks);
  console.log(`✓ Task "${task.description}" ditandai selesai`);
}

/**
 @param {number} taskIndex
 */
async function deleteTask(taskId) {
  const tasks = await readTasks();
  const taskIndex = tasks.findIndex(t => t.id === parseInt(taskId));
  
  if (taskIndex === -1) {
    console.log(`✗ Task dengan ID ${taskId} tidak ditemukan`);
    return;
  }
  
  const deletedTask = tasks.splice(taskIndex, 1)[0];
  await writeTasks(tasks);
  
  console.log(`✓ Task "${deletedTask.description}" berhasil dihapus`);
}

module.exports = {
  addTask,
  listTasks,
  completeTask,
  deleteTask
};