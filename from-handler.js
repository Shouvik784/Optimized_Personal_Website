const humanDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function typeEffect(element, text) {
    element.textContent = '';
    for (let i = 0; i < text.length; i++) {
        element.textContent += text[i];
        await humanDelay(Math.random() * 30 + 10);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('button, input, textarea, .social-icon').forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.transform = el.style.transform || 'translateY(0)';
            el.style.transition = 'transform 0.15s ease-out';
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translateY(0)';
            el.style.transition = 'transform 0.2s ease-in';
        });
    });
    
    document.querySelectorAll('input, textarea, button').forEach(el => {
        el.addEventListener('focus', (e) => {
            e.target.parentNode.classList.add('focused');
        });
        
        el.addEventListener('blur', (e) => {
            e.target.parentNode.classList.remove('focused');
        });
    });
    
    const animateOnScroll = () => {
        document.querySelectorAll('.form-group, .contact-card, .section-header').forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };
    
    document.querySelectorAll('.form-group, .contact-card, .section-header').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });
    
    setTimeout(animateOnScroll, 300);
    window.addEventListener('scroll', animateOnScroll);
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            resetFormMessages(contactForm);
            
            const name = document.getElementById('name');
            const email = document.getElementById('contactEmail');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            
            let isValid = true;
            
            if (!name.value.trim()) {
                showError('nameError', 'Please enter your name');
                isValid = false;
            }
            
            if (!email.value.trim()) {
                showError('emailContactError', 'Please enter your email');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError('emailContactError', 'Please enter a valid email');
                isValid = false;
            }
            
            if (!subject.value.trim()) {
                showError('subjectError', 'Please enter a subject');
                isValid = false;
            }
            
            if (!message.value.trim()) {
                showError('messageError', 'Please enter your message');
                isValid = false;
            }
            
            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                
                await humanDelay(300);
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.style.transform = 'scale(0.98)';
                
                submitBtn.style.animation = 'pulse 1.5s infinite';
                
                const processingTime = Math.random() * 500 + 1000;
                
                setTimeout(() => {
                    contactForm.reset();
                    
                    const successMessage = document.getElementById('formSuccess');
                    if (successMessage) {
                        successMessage.style.display = 'flex';
                        successMessage.style.opacity = '0';
                        successMessage.style.transform = 'translateY(10px)';
                        
                        setTimeout(() => {
                            successMessage.style.transition = 'opacity 0.4s ease-out, transform 0.4s ease-out';
                            successMessage.style.opacity = '1';
                            successMessage.style.transform = 'translateY(0)';
                            
                            setTimeout(() => {
                                successMessage.style.transform = 'translateY(-3px)';
                                setTimeout(() => {
                                    successMessage.style.transform = 'translateY(0)';
                                }, 150);
                            }, 100);
                        }, 10);
                        
                        setTimeout(() => {
                            successMessage.scrollIntoView({ 
                                behavior: 'smooth', 
                                block: 'center' 
                            });
                        }, 300);
                    }
                    
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                    
                    setTimeout(() => {
                        if (successMessage) {
                            successMessage.style.display = 'none';
                        }
                    }, 5000);
                }, 1500);
            }
        });
    }
    
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            resetFormMessages(newsletterForm);
            
            const email = document.getElementById('newsletterEmail');
            let isValid = true;
            
            if (!email.value.trim()) {
                showError('emailError', 'Please enter your email');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError('emailError', 'Please enter a valid email');
                isValid = false;
            }
            
            if (isValid) {
                const submitBtn = newsletterForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
                
                setTimeout(() => {
                    newsletterForm.reset();
                    
                    const successMessage = document.getElementById('newsletterSuccess');
                    if (successMessage) {
                        successMessage.style.display = 'flex';
                        
                        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                    
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                    
                    setTimeout(() => {
                        if (successMessage) {
                            successMessage.style.display = 'none';
                        }
                    }, 5000);
                }, 1500);
            }
        });
    }
    
    async function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'block';
            
            const input = errorElement.previousElementSibling;
            if (input) {
                input.classList.add('error');
                input.style.animation = 'shake 0.5s';
                
                setTimeout(() => {
                    input.style.animation = '';
                }, 500);
                
                await typeEffect(errorElement, message);
                
                if (!document.querySelector('.input-with-icon.error')) {
                    input.focus({ preventScroll: true });
                    
                    setTimeout(() => {
                        input.scrollIntoView({
                            behavior: 'smooth',
                            block: 'center'
                        });
                    }, 100);
                }
            }
        }
    }
    
    function resetFormMessages(form) {
        form.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
        
        form.querySelectorAll('.error').forEach(el => {
            el.classList.remove('error');
        });
        
        form.querySelectorAll('.success-message').forEach(el => {
            el.style.display = 'none';
        });
    }
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
    
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', function() {
            const errorId = this.getAttribute('id') + 'Error';
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.style.display = 'none';
                this.classList.remove('error');
            }
        });
    });
});
