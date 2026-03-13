export default class Register {
    constructor() {
        document.title = "DevConnect | Register Account";
    }

    async getHtml() {
        return `
            <div class="register-view fade-in">
                <div class="card form-card">
                    <div class="card-header">
                        <h2>Create Your Account</h2>
                        <p>Join the developer network today.</p>
                    </div>
                    
                    <form id="registerForm" novalidate>
                        
                        <div class="form-group">
                            <label for="fullName">Full Name</label>
                            <input type="text" id="fullName" placeholder="Ada Lovelace" required>
                            <div class="error-msg" id="nameError">Name must be at least 3 characters.</div>
                        </div>

                        <div class="form-group">
                            <label for="email">Work Email</label>
                            <input type="email" id="email" placeholder="ada@devconnect.io" required>
                            <div class="error-msg" id="emailError">Please enter a valid email format.</div>
                        </div>

                        <!-- Complex Validation: Password Strength -->
                        <div class="form-group">
                            <label for="password">Security Password</label>
                            <div class="password-wrapper">
                                <input type="password" id="password" placeholder="Create a strong password" required>
                            </div>
                            
                            <!-- Dynamic DOM Password Meter -->
                            <div class="strength-meter-container mt-2">
                                <div class="strength-meter-bar" id="strengthBar"></div>
                            </div>
                            <div class="strength-label mt-1" id="strengthText">Password Strength</div>
                            
                            <div class="password-requirements mt-2">
                                <p id="req-length" class="req-item"><span class="icon">✗</span> At least 8 characters</p>
                                <p id="req-number" class="req-item"><span class="icon">✗</span> Contains a number</p>
                                <p id="req-special" class="req-item"><span class="icon">✗</span> Contains a special character (!@#$%^&*)</p>
                                <p id="req-upper" class="req-item"><span class="icon">✗</span> Contains an uppercase letter</p>
                            </div>
                        </div>

                        <!-- Dynamic DOM Manipulation based on Selection -->
                        <div class="form-group mt-4">
                            <label for="roleSelect">Primary Role</label>
                            <select id="roleSelect" required>
                                <option value="" disabled selected>Select your expertise...</option>
                                <option value="developer">Software Engineer</option>
                                <option value="designer">UX/UI Designer</option>
                                <option value="manager">Product Manager</option>
                            </select>
                        </div>
                        
                        <!-- Container for dynamic DOM Injection -->
                        <div id="dynamicFieldsContainer" class="dynamic-container"></div>

                        <button type="submit" class="btn-primary w-100 mt-4" id="submitBtn">Complete Registration</button>
                    </form>
                </div>
            </div>
        `;
    }

    // Function called by router.js after injecting HTML
    executeDOMManipulation() {
        this.setupPasswordValidation();
        this.setupDynamicRoleFields();
        this.setupFormSubmission();
    }

    setupPasswordValidation() {
        const pInput = document.getElementById('password');
        const sBar = document.getElementById('strengthBar');
        const sText = document.getElementById('strengthText');
        
        // Requirement Nodes
        const rLen = document.getElementById('req-length');
        const rNum = document.getElementById('req-number');
        const rSpec = document.getElementById('req-special');
        const rUpp = document.getElementById('req-upper');

        pInput.addEventListener('input', (e) => {
            const val = e.target.value;
            let strengthScore = 0;

            // 1. Length Check
            if (val.length >= 8) {
                strengthScore += 25;
                rLen.classList.add('met');
                rLen.querySelector('.icon').innerText = '✓';
            } else {
                rLen.classList.remove('met');
                rLen.querySelector('.icon').innerText = '✗';
            }

            // 2. Number Check (Regex)
            if (/\d/.test(val)) {
                strengthScore += 25;
                rNum.classList.add('met');
                rNum.querySelector('.icon').innerText = '✓';
            } else {
                rNum.classList.remove('met');
                rNum.querySelector('.icon').innerText = '✗';
            }

            // 3. Special Char Check (Regex)
            if (/[!@#$%^&*]/.test(val)) {
                strengthScore += 25;
                rSpec.classList.add('met');
                rSpec.querySelector('.icon').innerText = '✓';
            } else {
                rSpec.classList.remove('met');
                rSpec.querySelector('.icon').innerText = '✗';
            }

            // 4. Uppercase Check (Regex)
            if (/[A-Z]/.test(val)) {
                strengthScore += 25;
                rUpp.classList.add('met');
                rUpp.querySelector('.icon').innerText = '✓';
            } else {
                rUpp.classList.remove('met');
                rUpp.querySelector('.icon').innerText = '✗';
            }

            // Direct DOM Manipulation: Updating visual meter classes + inline styles
            sBar.style.width = strengthScore + '%';
            
            // Remove old classes
            sBar.classList.remove('weak', 'medium', 'strong');
            
            // Apply new classes and text dynamically
            if (val.length === 0) {
                sText.innerText = "Password Strength";
                sText.style.color = "var(--text-muted)";
            } else if (strengthScore <= 25) {
                sBar.classList.add('weak');
                sText.innerText = "Very Weak";
                sText.style.color = "var(--error)";
            } else if (strengthScore === 50) {
                sBar.classList.add('weak');
                sText.innerText = "Weak";
                sText.style.color = "var(--error)";
            } else if (strengthScore === 75) {
                sBar.classList.add('medium');
                sText.innerText = "Good";
                sText.style.color = "var(--warning)";
            } else {
                sBar.classList.add('strong');
                sText.innerText = "Strong";
                sText.style.color = "var(--success)";
            }
        });
    }

    setupDynamicRoleFields() {
        const select = document.getElementById('roleSelect');
        const container = document.getElementById('dynamicFieldsContainer');

        select.addEventListener('change', (e) => {
            const role = e.target.value;
            
            // Level 2 Task 4 Core Requirement: Dynamic DOM Manipulation
            // Destroy existing dynamic children
            container.innerHTML = '';
            
            // We use document.createElement to programmatically build the DOM tree
            
            if (role === 'developer') {
                // Create GitHub Wrapper
                const wrapper = document.createElement('div');
                wrapper.className = 'form-group fade-in';
                
                const label = document.createElement('label');
                label.innerText = 'GitHub Profile URL';
                
                const input = document.createElement('input');
                input.type = 'url';
                input.id = 'githubUrl';
                input.placeholder = 'https://github.com/username';
                input.required = true;
                
                wrapper.appendChild(label);
                wrapper.appendChild(input);
                
                // Mount to DOM
                container.appendChild(wrapper);
            } 
            else if (role === 'designer') {
                // Create Portfolio Wrapper
                const wrapper = document.createElement('div');
                wrapper.className = 'form-group fade-in';
                
                const label = document.createElement('label');
                label.innerText = 'Dribbble / Behance Portfolio';
                
                const input = document.createElement('input');
                input.type = 'url';
                input.id = 'portfolioUrl';
                input.placeholder = 'https://dribbble.com/username';
                input.required = true;
                
                wrapper.appendChild(label);
                wrapper.appendChild(input);
                
                // Mount to DOM
                container.appendChild(wrapper);
            }
            else if (role === 'manager') {
                // Create Experience Wrapper
                const wrapper = document.createElement('div');
                wrapper.className = 'form-group fade-in';
                
                const label = document.createElement('label');
                label.innerText = 'Years of Agile Experience';
                
                const input = document.createElement('input');
                input.type = 'number';
                input.id = 'agileYears';
                input.min = "0";
                input.max = "50";
                input.placeholder = 'e.g. 5';
                input.required = true;
                
                wrapper.appendChild(label);
                wrapper.appendChild(input);
                
                // Mount to DOM
                container.appendChild(wrapper);
            }
        });
    }

    setupFormSubmission() {
        const form = document.getElementById('registerForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Check overall validity via browser built-ins
            if (form.checkValidity()) {
                // Mock API Call delay
                const btn = document.getElementById('submitBtn');
                const originalText = btn.innerText;
                btn.innerText = 'Processing...';
                btn.disabled = true;
                
                setTimeout(() => {
                    alert('Registration Successful Data validated client-side and dynamically constructed!');
                    // Redirect to home using SPA router
                    history.pushState(null, null, '/');
                    // We must manually trigger the popstate equivalent since pushState doesn't fire it
                    window.dispatchEvent(new Event('popstate'));
                }, 1000);
            } else {
                // Trigger HTML5 validation UI
                form.reportValidity();
            }
        });
    }
}
