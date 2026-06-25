const registerForm = document.getElementById('register-form')
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    const firstName = document.getElementById('first-name').value
    const lastName = document.getElementById('last-name').value
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    const age = document.getElementById('age').value
    const gender = document.getElementById('gender').value

    let newUser = null

    const usersCount = await getUsers()
    if( usersCount == 0 ){

        newUser = {
            firstName : firstName,
            lastName : lastName,
            email : email,
            password : password,
            age : age,
            gender : gender,
            role : 'admin',
    }
    }
    else{
        newUser = {
            firstName : firstName,
            lastName : lastName,
            email : email,
            password : password,
            age : age,
            gender : gender,
        role : 'user'
    }
    }

    try{
        const res = await fetch('http://localhost:5000/users', {
            method : 'POST',
            body : JSON.stringify(newUser),
            headers : { 'Content-Type' : 'application.json'}
        })
    
    if( res.ok == true ){
        alert('Registration successful!')
        window.location.href = '/login.html'
    }
    else{
        alert('Something went wrong! Please try again!')
    }
    }
    catch(error){
        alert('An error occurred during registration! Please try again.')
    }
})

window.addEventListener('load', () => {
    const user = localStorage.getItem('user')

    if( user ){
        window.location.href = '/profile.html'
    }
})

async function getUsers(){

    const res = await fetch('http://localhost:5000/users')
    const users = await res.json()
    return users.length
}