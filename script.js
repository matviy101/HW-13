// DELAY 
const delay = ms => {
  return new Promise(resolve => {
    setTimeout(() => resolve(ms), ms);
  });
};

const logDelay = time => console.log(`Resolved after ${time}ms`);

delay(2000).then(logDelay);
delay(1000).then(logDelay);
delay(1500).then(logDelay);


//  USERS 
const users = [
  { name: 'Mango', active: true },
  { name: 'Poly', active: false },
  { name: 'Ajax', active: true },
  { name: 'Lux', active: false },
];

const toggleUserState = (allUsers, userName) => {
  return new Promise(resolve => {
    const updatedUsers = allUsers.map(user =>
      user.name === userName
        ? { ...user, active: !user.active }
        : user
    );

    resolve(updatedUsers);
  });
};

const logUsers = updatedUsers => console.table(updatedUsers);

toggleUserState(users, 'Mango').then(logUsers);
toggleUserState(users, 'Lux').then(logUsers);


// TRANSACTION 
const randomIntegerFromInterval = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

const makeTransaction = (transaction) => {
  return new Promise((resolve, reject) => {
    const delay = randomIntegerFromInterval(200, 500);

    setTimeout(() => {
      const canProcess = Math.random() > 0.3;

      if (canProcess) {
        resolve([transaction.id, delay]);
      } else {
        reject(transaction.id);
      }
    }, delay);
  });
};

const logSuccess = (id, time) => {
  console.log(`Transaction ${id} processed in ${time}ms`);
};

const logError = id => {
  console.warn(`Error processing transaction ${id}. Please try again later.`);
};

makeTransaction({ id: 70, amount: 150 })
  .then(([id, time]) => logSuccess(id, time))
  .catch(logError);