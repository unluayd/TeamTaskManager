// Gorevler, bu egitim projesinde veritabani yerine bellek ici dizide saklanir.
const tasks = [];

// Her yeni goreve benzersiz sayisal kimlik vermek icin sayac tutulur.
let nextTaskId = 1;

// Controller katmani yeni bir gorev olustururken siradaki benzersiz kimligi alir.
function getNextTaskId() {
  const taskId = nextTaskId;
  nextTaskId += 1;

  return taskId;
}

export { getNextTaskId, tasks };