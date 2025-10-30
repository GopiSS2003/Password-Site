let lengthIp = document.getElementById('length');
        let uppercaseIp = document.getElementById('uppercase');
        let lowercaseIp = document.getElementById('lowercase');
        let numberIp = document.getElementById('numbers');
        let specialIp = document.getElementById('special');
        let generateBtn = document.getElementById('generate');
        let passwordOutput = document.getElementById('password');
        let copyBtn = document.getElementById('copy');
        let errorDiv = document.getElementById('error');
        let strengthDiv = document.getElementById('strength');
        let themeSwitch = document.getElementById('themeSwitch');
        let body = document.body;

        function getCharset() {
            let charset = '';
            if (uppercaseIp.checked) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            if (lowercaseIp.checked) charset += 'abcdefghijklmnopqrstuvwxyz';
            if (numberIp.checked) charset += '0123456789';
            if (specialIp.checked) charset += '!@#$%^&*()_+~';
            return charset;
        }

        function getStrength(password) {
            let score = 0;
            if (password.length >= 12) score++;
            if (/[A-Z]/.test(password)) score++;
            if (/[a-z]/.test(password)) score++;
            if (/\d/.test(password)) score++;
            if (/[!@#$%^&*()_+~]/.test(password)) score++;
            if (score <= 2) return 'Weak';
            if (score <= 4) return 'Medium';
            return 'Strong';
        }

        function generatePassword() {
            errorDiv.textContent = '';
            strengthDiv.textContent = '';
            let length = parseInt(lengthIp.value, 10);
            if (isNaN(length) || length < 6 || length > 32) {
                errorDiv.textContent = "Password length must be between 6 and 32";
                passwordOutput.value = '';
                return;
            }
            let charset = getCharset();
            if (!charset) {
                errorDiv.textContent = "Select at least one character type";
                passwordOutput.value = '';
                return;
            }
            let password = '';
            for (let i = 0; i < length; i++) {
                password += charset.charAt(Math.floor(Math.random() * charset.length));
            }
            passwordOutput.value = password;
            strengthDiv.textContent = "Strength: " + getStrength(password);
        }

        generateBtn.addEventListener('click', generatePassword);

        copyBtn.addEventListener('click', () => {
            if (passwordOutput.value) {
                navigator.clipboard.writeText(passwordOutput.value).then(() => {
                    // Optional: Provide feedback that the password was copied
                    let originalText = copyBtn.textContent;
                    copyBtn.textContent = 'Copied!';
                    setTimeout(() => {
                        copyBtn.textContent = originalText;
                    }, 2000);
                });
            }
        });

        themeSwitch.addEventListener('change', () => {
            body.classList.toggle('dark-mode', themeSwitch.checked);
        });