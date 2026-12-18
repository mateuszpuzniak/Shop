const passwordInput = document.querySelector('#password')
const termsCheckbox = document.querySelector('.terms-checkbox')
const registerBtn = document.querySelector('.register-btn')
registerBtn.disabled = true

const length = document.querySelector('#length')
const uppercase = document.querySelector('#uppercase')
const lowercase = document.querySelector('#lowercase')
const number = document.querySelector('#number')
const special = document.querySelector('#special')

function checkForm() {
	const passLeng = passwordInput.value.length
	const hasUppercase = new RegExp('[A-Z]')
	const hasLowercase = new RegExp('[a-z]')
	const hasNumber = /[0-9]/
	const hasSpecial = /[^A-Za-z0-9]/
	const isPasswordValid =
		passLeng >= 8 &&
		hasUppercase.test(passwordInput.value) &&
		hasLowercase.test(passwordInput.value) &&
		hasNumber.test(passwordInput.value) &&
		hasSpecial.test(passwordInput.value) &&
		termsCheckbox.checked

	if (isPasswordValid) {
		registerBtn.disabled = false
	} else {
		registerBtn.disabled = true
	}
}

passwordInput.addEventListener('input', event => {
	console.log(passwordInput.value)
	const passLeng = passwordInput.value.length
	const hasUppercase = new RegExp('[A-Z]')
	const hasLowercase = new RegExp('[a-z]')
	const hasNumber = /[0-9]/
	const hasSpecial = /[^A-Za-z0-9]/
	if (passLeng >= 8) {
		console.log('Hasło poprawne')
		length.textContent = 'Minimum 8 znaków - OK'
		length.style.color = 'green'
	} else {
		console.log('Hasło za krótkie')
		length.textContent = 'Minimum 8 znaków - BRAK'
		length.style.color = 'red'
	}
	if (hasUppercase.test(passwordInput.value) === true) {
		console.log('Duża litera OK')
		uppercase.textContent = 'Dużą literę (A-Z) - OK'
		uppercase.style.color = 'green'
	} else {
		console.log('Brak dużej litery')
		uppercase.textContent = 'Dużą literę (A-Z) - BRAK'
		uppercase.style.color = 'red'
	}
	if (hasLowercase.test(passwordInput.value) === true) {
		console.log('Mała litera OK')
		lowercase.textContent = 'Mała litera (a-z) - OK'
		lowercase.style.color = 'green'
	} else {
		console.log('Brak małej litery')
		lowercase.textContent = 'Mała litera (a-z) - BRAK'
		lowercase.style.color = 'red'
	}
	if (hasNumber.test(passwordInput.value) === true) {
		console.log('Cyfra OK')
		number.textContent = 'Cyfra (0-9) - OK'
		number.style.color = 'green'
	} else {
		console.log('Brak cyfry')
		number.textContent = 'Cyfra (0-9) - BRAK'
		number.style.color = 'red'
	}
	if (hasSpecial.test(passwordInput.value) === true) {
		console.log('Znak specjalny OK')
		special.textContent = 'Znak specjalny (!@#$%) - OK'
		special.style.color = 'green'
	} else {
		console.log('Brak znaku specjalnego')
		special.textContent = 'Znak specjalny (!@#$%) - BRAK'
		special.style.color = 'red'
	}
	if (termsCheckbox.checked) {
		console.log('Checkbox zaznaczony - OK')
        termsCheckbox.style.color = 'green'
	} else {
		console.log('Checkbox zaznaczony - BRAK')
        termsCheckbox.style.color = 'red'
	}
    checkForm()
})
termsCheckbox.addEventListener('change', () => {
	checkForm()
})
