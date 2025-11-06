const { addTask, listTasks, completeTask, deleteTask } = require('./tasks');

async function main() {
  const command = process.argv[2];
  const args = process.argv.slice(3);
  
  try {
    switch (command) {
      case 'add':
        if (args.length === 0) {
          console.log('✗ Error: Deskripsi task tidak boleh kosong');
          console.log('Contoh: node index.js add "Belajar JavaScript"');
          return;
        }
        await addTask(args.join(' '));
        break;
      
      case 'list':
        await listTasks();
        break;
      
      case 'complete':
        if (args.length === 0) {
          console.log('✗ Error: ID task harus diisi');
          console.log('Contoh: node index.js complete 1234567890');
          return;
        }
        await completeTask(args[0]);
        break;
      
      case 'delete':
        if (args.length === 0) {
          console.log('✗ Error: ID task harus diisi');
          console.log('Contoh: node index.js delete 1234567890');
          return;
        }
        await deleteTask(args[0]);
        break;

      default:
        console.log('✗ Command tidak dikenali');
        showHelp();
    }
  } catch (error) {
    console.error('✗ Terjadi error:', error.message);
  }
}

main();