
const logoutBtn = document.getElementById('logout-btn')
const usersTableBody = document.querySelector('tbody')

logoutBtn.addEventListener('click', () => {

    localStorage.removeItem('user')
    window.location.href = '/login.html'
})

window.addEventListener('load', async () => {
    const user = JSON.parse(localStorage.getItem('user'))

    if( !user ){
        return (window.location.href = '/login.html')
    }

    if( user.role != 'admin'){
        return (window.location.href = '/login.html')
    }

const users = await getUsers()

    renderUsers(users)

})


async function deleteUser(userId){

    const res = await fetch(`http://localhost:5000/users/${userId}`, {method : 'DELETE'})
    const result = confirm('Do you really want to delete the user?')
    
    if( result == true ){
    try{
        
    if( res.ok == true ){
        alert('user deleted successfully!')
        const users = await getUsers()
        renderUsers(users)
    }
    else{
        alert('Failed to delete the user!')
    }
    }
    catch(error){
        alert('An error occurred, while deleting!')
    }
    }
}

function renderUsers(){

usersTableBody.innerHTML = "";
 users.foreach(user => {
        usersTableBody.innerHTML += `
        <tr>
                    <td>${user.firstName}</td>
                    <td>${user.lastName}</td>
                    <td>${user.age}</td>
                    <td>${user.email}</td>
                    <td>${user.password}</td>
                    <td>${user.role}</td>
                    <td><button class="edit-btn" data-id="${user.id}"  onclick='editUser(${user.id})'>
                            <i class="fas fa-edit"></i>Edit
                        </button>
                        <button class="delete-btn" data-id="${user.id}"  onclick='deleteUser(${user.id})'>
                            <i class="fas fa-trash-alt"></i>Delete
                        </button>
                    </td>
                </tr>
        `
    })
}

async function getUsers(){
    const res = await fetch('http://localhost:5000/users')
    const users = await res.json()
    return users
}

async function editUser(userId, e){

    e.preventDefault()

    editUserModel.style.display = 'none'

    const res = await fetch(`http://localhost:5000/users/${userId}`)
    const user = await res.json()

    document.getElementById('edit-first-name').value = user.firstName
    document.getElementById('edit-last-name').value = user.lastName
    document.getElementById('edit-age').value = user.age
    document.getElementById('edit-email').value = user.email
    document.getElementById('edit-password').value = user.password
    document.getElementById('edit-role').value = user.role

    const editUserBtn = document.querySelector('.edit-user-btn')
    editUserBtn.onclick = async function(){
        const editUserInfo = {
            firstName : document.getElementById('edit-first-name').value,
            lastName : document.getElementById('edit-last-name').value,
            age : Number(document.getElementById('edit-age').value),
            email : document.getElementById('edit-email').value,
            password : document.getElementById('edit-password').value,
            role : document.getElementById('edit-role').value,
        }
   
    try{
         const res = await fetch(`http://localhost:5000/users/${userId}`, { method : 'PUT', body : JSON.stringify(editUserInfo), headers : {'Content-Type' :'application/json'}})
    
        if( res.ok == true ){
            alert('User info edited successfully!')
            editUserModel.style.display = 'none'

            const updateUsers = await getUsers()
            renderUsers(updateUsers)
        }
        else{
        alert('editing failed!')
        }
    }
    catch(error) {
        alert('An error occurred while editing!')
        }
    }

}


const closeEditBtnModel = document.querySelector('.close-btn')
const editUserModel = document.getElementById('edit-user-model')

closeEditBtnModel.addEventListener('click', () => {
    editUserModel.style.display = 'none'
})

