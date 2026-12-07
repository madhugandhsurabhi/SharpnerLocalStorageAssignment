function handleFormSubmit(event) {
    event.preventDefault();
    const username = event.target.username.value;
    const email = event.target.email.value;
    const phone = event.target.phone.value;

    const obj = {
        username, email, phone
    }

    const stringobj = JSON.stringify(obj);
    localStorage.setItem(email, stringobj);
   const users= getUsersFromLocalStorage();
    displayUsers(users);
}

function getUsersFromLocalStorage() {
    const users = [];
    const keys = Object.keys(localStorage);
    for (let i = 0; i < keys.length; i++){
        const user = JSON.parse(localStorage.getItem(keys[i]));
        users.push(user);
    }
    return users;
}
function displayUsers(users) {
    const userList = document.querySelector('ul');
    userList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `${user.username} - ${user.email} - ${user.phone}`;
        userList.appendChild(li);
    })
}
module.exports = handleFormSubmit;
