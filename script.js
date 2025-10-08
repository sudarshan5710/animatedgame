document.addEventListener('DOMContentLoaded', function() {
    const laptop = document.querySelector('.laptop');
    const pages = document.querySelectorAll('.page-3d');
    const navDots = document.querySelectorAll('.nav-dot');
    
    let isDown = false;
    let startX, startY;
    let rotateX = -20;
    let rotateY = -13;

    // Set initial position
    laptop.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(0deg)`;

    // Laptop rotation with mouse
    laptop.addEventListener('mousedown', function(e) {
        isDown = true;
        startX = e.pageX;
        startY = e.pageY;
        laptop.style.cursor = 'grabbing';
    });

    document.addEventListener('mouseup', function() {
        isDown = false;
        laptop.style.cursor = 'grab';
    });

    document.addEventListener('mousemove', function(e) {
        if (!isDown) return;
        e.preventDefault();
        const walkX = (e.pageX - startX) * 0.2;
        const walkY = (e.pageY - startY) * 0.2;
        rotateY += walkX;
        rotateX += walkY;
        laptop.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(0deg)`;
        startX = e.pageX;
        startY = e.pageY;
    });

    // Touch support for mobile devices
    laptop.addEventListener('touchstart', function(e) {
        isDown = true;
        startX = e.touches[0].pageX;
        startY = e.touches[0].pageY;
        e.preventDefault();
    });

    document.addEventListener('touchend', function() {
        isDown = false;
    });

    document.addEventListener('touchmove', function(e) {
        if (!isDown) return;
        const walkX = (e.touches[0].pageX - startX) * 0.2;
        const walkY = (e.touches[0].pageY - startY) * 0.2;
        rotateY += walkX;
        rotateX += walkY;
        laptop.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(0deg)`;
        startX = e.touches[0].pageX;
        startY = e.touches[0].pageY;
        e.preventDefault();
    });

    // Open/close laptop with Enter key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            laptop.classList.toggle('open');
            showNotification(laptop.classList.contains('open') ? 'Laptop opened!' : 'Laptop closed!');
        }
    });

    // Event delegation for ALL navigation
    document.addEventListener('click', function(e) {
        // Navigation buttons
        if (e.target.closest('.page-box')) {
            const pageBox = e.target.closest('.page-box');
            const pageType = pageBox.getAttribute('data-page');
            showScreen(pageType + '-screen');
        }
        
        // Feature items
        if (e.target.closest('.feature-item')) {
            const featureItem = e.target.closest('.feature-item');
            const pageType = featureItem.getAttribute('data-page');
            showScreen(pageType + '-screen');
        }
        
        // Project items
        if (e.target.closest('.project-item')) {
            const projectItem = e.target.closest('.project-item');
            const projectId = projectItem.getAttribute('data-project');
            showProjectDetail(projectId);
        }
        
        // Back buttons
        if (e.target.closest('.back-btn')) {
            const backBtn = e.target.closest('.back-btn');
            const targetScreen = backBtn.getAttribute('data-back') + '-screen';
            showScreen(targetScreen);
        }
        
        // Contact buttons
        if (e.target.closest('.contact-btn')) {
            const contactBtn = e.target.closest('.contact-btn');
            const action = contactBtn.getAttribute('data-action');
            handleContactAction(action);
        }
        
        // Navigation dots
        if (e.target.closest('.nav-dot')) {
            const navDot = e.target.closest('.nav-dot');
            const pageId = navDot.getAttribute('data-page');
            navigateToPage(pageId);
        }
    });

    // Screen management
    function showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen-content').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            showNotification(`Navigated to ${screenId.replace('-screen', '')}`);
        }
    }

    // Project detail function
    function showProjectDetail(projectId) {
        const projects = {
            '1': {
                title: 'E-Commerce Website',
                description: 'A full-stack e-commerce platform built with modern web technologies. Features include user authentication, product catalog, shopping cart, payment integration, and admin dashboard.',
                technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe API', 'Redux', 'JWT'],
                features: [
                    'User authentication & authorization system',
                    'Product search & filtering with advanced algorithms',
                    'Shopping cart functionality with real-time updates',
                    'Secure payment processing with multiple gateways'
                ],
                icon: '🛒',
                techBadges: ['React', 'Node.js', 'MongoDB'],
                image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop'
            },
            '2': {
                title: 'Mobile App UI',
                description: 'A fitness tracking mobile application with intuitive user interface design. Focused on providing users with seamless workout tracking and progress monitoring.',
                technologies: ['Figma', 'Adobe XD', 'React Native', 'Firebase', 'Chart.js', 'Push Notifications'],
                features: [
                    'Workout tracking with real-time metrics',
                    'Progress analytics with beautiful charts',
                    'Social features and community challenges',
                    'Custom workout plans and routines'
                ],
                icon: '📱',
                techBadges: ['Figma', 'React Native', 'Firebase'],
                image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop'
            }
        };

        const project = projects[projectId];
        
        if (!project) return;
        
        // Show project detail screen
        showScreen('project-detail-screen');
        showNotification(`Viewing ${project.title}`);
    }

    // Contact actions
    function handleContactAction(action) {
        switch(action) {
            case 'email':
                window.location.href = 'mailto:sudarshan.design@email.com';
                showNotification('Opening email client...', 'info');
                break;
            case 'linkedin':
                showNotification('Opening LinkedIn profile...', 'info');
                break;
            case 'github':
                showNotification('Opening GitHub profile...', 'info');
                break;
        }
    }

    // Download resume function
    function downloadResume() {
        showNotification('Downloading resume...', 'success');
        setTimeout(() => {
            showNotification('Resume downloaded successfully!', 'success');
        }, 1000);
    }

    // Page navigation
    function navigateToPage(pageId) {
        // Update navigation dots
        navDots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('data-page') === pageId) {
                dot.classList.add('active');
            }
        });

        // Scroll to page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });
            showNotification(`Navigated to ${pageId.replace('-', ' ')}`);
        }
    }

    // Scroll-based page detection
    let currentPage = 'project-summary';
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.6
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                currentPage = entry.target.id;
                // Update navigation dots
                navDots.forEach(dot => {
                    dot.classList.remove('active');
                    if (dot.getAttribute('data-page') === currentPage) {
                        dot.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    // Observe all pages
    pages.forEach(page => {
        observer.observe(page);
    });

    // Form submission
    const contactForm = document.querySelector('.form-3d');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Message sent successfully!', 'success');
            contactForm.reset();
        });
    }

    // Utility function for notifications
    function showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.custom-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.textContent = message;
        notification.className = 'custom-notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 3000;
            animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 3000);
    }

    // Add CSS for notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Update time in laptop top bar
    function updateTime() {
        const now = new Date();
        const timeString = now.getHours().toString().padStart(2, '0') + ':' + 
                          now.getMinutes().toString().padStart(2, '0');
        const timeElement = document.querySelector('.laptop-time');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
    }

    // Update time every minute
    updateTime();
    setInterval(updateTime, 60000);

    console.log('Portfolio loaded successfully!');
    console.log('1. Press ENTER to open/close laptop');
    console.log('2. Click and drag to rotate laptop');
    console.log('3. Scroll to explore 3D pages');
    console.log('4. Click navigation dots for quick access');
});