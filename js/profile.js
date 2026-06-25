
window.addEventListener('load', () => {
    const user = JSON.parse(localStorage.getItem('user'))

    if( !user ) {
        return window.location.href = '/login.html'
    }

    const userName = document.getElementById('user-name')
    const firstName = document.getElementById('first-name')
    const lastName = document.getElementById('last-name')
    const email = document.getElementById('email')
    const age = document.getElementById('age')
    const gender = document.getElementById('gender')

    userName.textContent = user.firstName + ' ' + user.lastName
    firstName.textContent = user.firstName
    lastName.textContent = user.lastName
    email.textContent = user.email
    age.textContent = user.age
    gender.textContent = user.gender


})


const logoutBtn = document.getElementById('logout-btn')
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('user')

    window.location.href = '/login.html'
})


const changePasswordModel = document.getElementById('change-password-model')
const closeModelBtn = document.querySelector('.close-btn')
const changePasswordBtn = document.querySelector('.change-password-btn')

changePasswordBtn.addEventListener('click', () => {
    changePasswordModel.style.display = 'block'
})

closeModelBtn.addEventListener('click', () => {
    changePasswordModel.style.display = 'none'
})

window.addEventListener('click', (e) => {

    if(e.target == changePasswordModel){
        changePasswordModel.style.display = 'none'
    }
})


const changePasswordForm = document.getElementById('change-password-form')
changePasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    const user = JSON.parse(localStorage.getItem('user'))

    const currentPassword = document.getElementById('current-password').value
    const newPassword = document.getElementById('new-password').value
    const confirmPassword = document.getElementById('confirm-password').value

    if( currentPassword != user.password ){
        return alert('Current password is incorrect!')
    }

    if( newPassword != confirmPassword ){
        return alert('New password and confirm password does not match!')
    }

    try{
        user.password = newPassword
        const res = await fetch(`http://localhost:5000/users/${user.id}`, {method : 'PUT', body : JSON.stringify(user), headers : {'Content-Type' : 'application.json'},
    });

    if(res.ok == true){
        alert('Password changed successfully!');
        changePasswordModel.style.display = 'none'
        localStorage.setItem('user', JSON.stringify(user))
    }
    else{
        alert('Failed to change password!');
    }

    }
    catch(error){

    }
})