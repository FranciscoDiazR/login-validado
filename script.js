document.addEventListener("DOMContentLoaded", function() {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const errorEmail = document.getElementById("errorEmail");
    const errorPassword = document.getElementById("errorPassword");
    const errorConfirmPassword = document.getElementById("errorConfirmPassword");
    const showHideButton = document.getElementById("show-hide");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        validateForm();
    });

    emailInput.addEventListener("blur", function(){
        validateEmail();
    });

    emailInput.addEventListener("change", function(){
        clearError(errorEmail);
    });

    passwordInput.addEventListener("change", function(){
        clearError(errorPassword);
    });

    confirmPasswordInput.addEventListener("change", function(){
        clearError(errorConfirmPassword);
    });

    showHideButton.addEventListener("click", function(){
        if(passwordInput.type == "password"){
            passwordInput.type = "text";
            confirmPasswordInput.type = "text";
            showHideButton.textContent = "Ocultar";
        }else if(passwordInput.type == "text"){
            passwordInput.type = "password";
            confirmPasswordInput.type = "password";
            showHideButton.textContent = "Mostrar";
        }
    });
    

    function validateForm() {

        let isEmailValid = validateEmail();
        let isPasswordValid = validatePassword();
        let isConfirmPasswordValid = validateConfirmPassword();
        
        if (isEmailValid && isPasswordValid && isConfirmPasswordValid) {
            saveToLocalStorage();
            alert("Formulario enviado con éxito.");
        }

    }

    function validateEmail() {

        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        const emailValue = emailInput.value.trim(); // Eliminar espacios en blanco al inicio y al final
        let aRetornar = true;

        if (!emailRegex.test(emailValue)) {
            showError(errorEmail, "Por favor, ingrese un email válido.");
            aRetornar = false;
        }

        return aRetornar;
    }

    function validatePassword() {

        const passwordValue = passwordInput.value;
        let aRetornar = true;

        if (passwordValue.length < 8) {
            showError(errorPassword, "La contraseña debe tener al menos 8 caracteres.");
            aRetornar = false;
        }

        return aRetornar;
    }

    function validateConfirmPassword() {

        const passwordValue = passwordInput.value.trim();
        const confirmPasswordValue = confirmPasswordInput.value.trim();
        let aRetornar = true;

        if (passwordValue != confirmPasswordValue) {
            showError(errorConfirmPassword, "Las contraseñas no coinciden.");
            aRetornar = false;
        }

        return aRetornar;
    }

    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = "block";
    }

    function clearError(errorElement) {
        errorElement.textContent = "";
        errorElement.style.display = "none";
    }

    function saveToLocalStorage(){
        let emailValue = emailInput.value.trim();
        localStorage.setItem("email", emailValue); 
        let body = bodyBuilderJSON();
        console.log(body);
    }

    function bodyBuilderJSON(){
        return {
            email: emailInput.value.trim(),
            password: passwordInput.value.trim()
        };
    }

});