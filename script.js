// Portfolio Website JavaScript

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initCustomCursor();
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initChatbot();
    initBackToTop();
    initHamburgerMenu();
    init3DEffects();
    initThreeJSVisualization();
    initEnhancedScrollEffects();
    initInteractiveParticles();
    createParticles();
    initInteractiveEffects();
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const loadingFill = document.querySelector('.loading-fill');
    const loadingPercentage = document.querySelector('.loading-percentage');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 2;
        loadingFill.style.width = progress + '%';
        loadingPercentage.textContent = progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('loaded');
                document.body.classList.add('loaded');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 500);
        }
    }, 50);
}

// Custom Cursor
function initCustomCursor() {
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    
    window.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        
        cursorDot.style.left = clientX + 'px';
        cursorDot.style.top = clientY + 'px';
        
        // Add delay to ring cursor
        setTimeout(() => {
            cursorRing.style.left = clientX + 'px';
            cursorRing.style.top = clientY + 'px';
        }, 50);
    });
    
    // Change cursor on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorDot.style.transform = 'scale(2)';
            cursorDot.style.backgroundColor = '#fff';
            cursorRing.style.borderColor = '#fff';
        });
        
        element.addEventListener('mouseleave', () => {
            cursorDot.style.transform = 'scale(1)';
            cursorDot.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--secondary-color');
            cursorRing.style.borderColor = getComputedStyle(document.documentElement).getPropertyValue('--secondary-color');
        });
    });
}

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const navbar = document.getElementById('navbar');
    
    // Smooth scrolling and active link highlighting
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');
            
            // Scroll to section
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Scroll spy
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });
        
        // Update active navigation
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
        
        // Add scrolled class to navbar
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Observe skill bars
    const skillBars = document.querySelectorAll('.level-fill');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const width = fill.style.width;
                fill.style.width = '0%';
                setTimeout(() => {
                    fill.style.width = width;
                }, 100);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showMessage('Please fill in all fields.', 'error');
            return;
        }
        
        // Simulate form submission
        showMessage('Message sent successfully!', 'success');
        form.reset();
        
        // Add chatbot message
        addBotMessage("Thank you for your message! I'll get back to you soon.");
    });
    
    function showMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `alert alert-${type}`;
        messageDiv.textContent = text;
        form.parentNode.insertBefore(messageDiv, form);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Enhanced Chatbot with advanced features
function initChatbot() {
    const messagesContainer = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    
    // Initialize chat window toggle functionality
    window.toggleChatWindow = function() {
        const chatWindow = document.getElementById('chatWindow');
        const chatbotFloat = document.getElementById('chatbotFloat');
        
        if (chatWindow.style.display === 'none' || !chatWindow.style.display) {
            chatWindow.style.display = 'flex';
            chatbotFloat.style.opacity = '0';
            setTimeout(() => {
                chatbotFloat.style.display = 'none';
            }, 300);
        } else {
            chatWindow.style.display = 'none';
            chatbotFloat.style.display = 'flex';
            setTimeout(() => {
                chatbotFloat.style.opacity = '1';
            }, 100);
        }
    };
    
    // Enhanced chatbot responses with more detailed information
    const responses = {
        'hello': 'Hello! Welcome to Prabhu\'s portfolio. I\'m your AI assistant. How can I help you today?',
        'hi': 'Hi there! Welcome to Prabhu\'s portfolio. I\'m your AI assistant. How can I help you today?',
        'name': 'My name is PPP Assistant, your intelligent guide for this portfolio. I can help you learn about Prabhu\'s work and experience!',
        'portfolio': 'This is Prabhu Pritam Pradhan\'s interactive 3D portfolio showcasing his skills in Python, Java, C, C++, Machine Learning, and Web Development. The portfolio features advanced 3D visualizations and smooth scrolling effects.',
        'skills': 'Prabhu has advanced skills in Python (with frameworks and libraries), Java (object-oriented programming), C (low-level system understanding), C++ (data structures and algorithms), and is currently learning Machine Learning. He also has intermediate skills in Web Development with HTML, CSS, and JavaScript.',
        'projects': 'Currently featured projects include:\n\n1. **SkyWatch Weather App** - A responsive web application with real-time weather data, 5-day forecasts, and air quality information using OpenWeather API.\n\n2. **Face Recognition System** - An AI-powered identification system using Python and OpenCV.\n\n3. **Additional Projects** - More exciting projects are coming soon!',
        'contact': 'You can contact Prabhu via:\n\n📧 Email: prabhupritampradhan4@gmail.com\n💻 GitHub: github.com/Prabhupritam-001\n🔗 LinkedIn: linkedin.com/in/prabhu-pritam-pradhan-93193435a\n📍 Location: Balugaon, Khordha, Odisha 752030',
        'experience': 'Prabhu has 2+ years of programming experience and has successfully completed 5+ projects with 100% client satisfaction. He\'s currently pursuing his BTech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning.',
        'university': 'Prabhu is currently pursuing his BTech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at GIET University, Gunupur. He\'s passionate about applying his knowledge to create intelligent and impactful applications.',
        'location': 'Prabhu is from Balugaon, Khordha, Odisha 752030. He\'s a dedicated software developer with a strong foundation in multiple programming languages and technologies.',
        'weather': 'The SkyWatch Weather App is a comprehensive web application that provides real-time weather information, 5-day forecasts, air quality data, and climate details. It features a responsive design with dark/light theme toggle and location-based weather search.',
        'face': 'The Face Recognition System is an ongoing project implementing facial recognition technology for security and identification purposes using Python and OpenCV.',
        'code': 'You can view the source code for the SkyWatch Weather App by clicking the "Source Code" button on the project card. It includes HTML structure, JavaScript logic with API integration, and key features implementation.',
        '3d': 'This portfolio features advanced 3D visualizations including a multi-layered rotating sphere, Three.js wireframe geometry, interactive particle systems, and smooth parallax scrolling effects with depth layers.',
        'scroll': 'The portfolio includes smooth 3D scrolling effects with multi-layer parallax systems, depth-based scrolling speeds, and enhanced section transitions for an immersive user experience.',
        'thank': 'You\'re very welcome! Is there anything else I can help you with regarding Prabhu\'s portfolio or projects?',
        'bye': 'Goodbye! Thank you for visiting Prabhu\'s portfolio. Have a wonderful day! 🚀✨',
        'help': 'I can help you learn about:\n\n• Prabhu\'s technical skills and experience\n• Featured projects and their details\n• Contact information\n• Source code for projects\n• 3D visualizations and effects\n• Navigation through the portfolio\n\nJust ask me anything!',
        'default': "I'm not sure about that. You can ask me about Prabhu's skills, projects, contact information, or general help. Try asking about his projects, skills, or experience!"
    };
    
    window.sendMessage = function() {
        const message = userInput.value.trim();
        if (message === '') return;
        
        // Add user message
        addUserMessage(message);
        userInput.value = '';
        
        // Process message and respond
        setTimeout(() => {
            const response = getBotResponse(message.toLowerCase());
            addBotMessage(response);
        }, 1000);
    };
    
    window.handleKeyPress = function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    };
    
    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.textContent = message;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    function addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message';
        messageDiv.textContent = message;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    function getBotResponse(message) {
        // Enhanced keyword matching with priority
        const keywords = [
            { key: 'hello', priority: 10 },
            { key: 'hi', priority: 10 },
            { key: 'name', priority: 9 },
            { key: 'portfolio', priority: 8 },
            { key: 'skills', priority: 8 },
            { key: 'projects', priority: 8 },
            { key: 'contact', priority: 8 },
            { key: 'experience', priority: 7 },
            { key: 'university', priority: 7 },
            { key: 'location', priority: 7 },
            { key: 'weather', priority: 6 },
            { key: 'face', priority: 6 },
            { key: 'code', priority: 6 },
            { key: '3d', priority: 6 },
            { key: 'scroll', priority: 6 },
            { key: 'thank', priority: 5 },
            { key: 'bye', priority: 5 },
            { key: 'help', priority: 5 }
        ];
        
        // Sort keywords by priority and check for matches
        keywords.sort((a, b) => b.priority - a.priority);
        
        for (const keyword of keywords) {
            if (message.includes(keyword.key)) {
                return responses[keyword.key];
            }
        }
        
        // Check for partial matches
        if (message.includes('project') || message.includes('work')) {
            return responses['projects'];
        }
        if (message.includes('skill') || message.includes('language')) {
            return responses['skills'];
        }
        if (message.includes('email') || message.includes('github') || message.includes('linkedin')) {
            return responses['contact'];
        }
        if (message.includes('source') || message.includes('code')) {
            return responses['code'];
        }
        
        // Default response
        return responses['default'];
    }
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Hamburger Menu
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }));
}

// Utility function to scroll to section
window.scrollToSection = function(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

// Enhanced 3D Effects with Three.js integration
function init3DEffects() {
    const sphereContainer = document.querySelector('.sphere-container');
    const sphere = document.querySelector('.sphere');
    const floatingSpheres = document.querySelectorAll('.floating-sphere');
    
    // Enhanced 3D parallax effect for hero visual
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        // Main sphere movement with enhanced 3D effect
        sphereContainer.style.transform = `
            translate(${(x - 0.5) * 60}px, ${(y - 0.5) * 60}px) 
            rotateX(${(y - 0.5) * -20}deg) 
            rotateY(${(x - 0.5) * 20}deg)
        `;
        
        
        // Enhanced floating spheres movement with different speeds and rotations - centered
        floatingSpheres.forEach((sphere, index) => {
            const offset = Math.sin(window.scrollY * 0.03 + index) * 30;
            const verticalOffset = Math.cos(window.scrollY * 0.03 + index * 0.5) * 15;
            const rotationOffset = window.scrollY * 0.15 * (index + 1);
            const zDepth = Math.sin(window.scrollY * 0.01 + index) * 100;
            
            // Center the floating spheres in the hero visual
            sphere.style.transform = `
                translate3d(${(scrollPercent - 0.5) * (30 + index * 10)}px, ${(window.scrollY * 0.15 + verticalOffset)}px, ${zDepth}px) 
                rotateX(${rotationOffset}deg) 
                rotateY(${rotationOffset * 0.5}deg)
                translateX(${offset}px)
                scale(${1 + Math.sin(window.scrollY * 0.02 + index) * 0.2})
            `;
        });
    });
    
    // Enhanced scroll effects with 3D depth
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const scrollPercent = scrollY / (document.body.scrollHeight - window.innerHeight);
        
        // Enhanced floating spheres scroll effect with 3D movement
        floatingSpheres.forEach((sphere, index) => {
            const offset = Math.sin(scrollY * 0.03 + index) * 50;
            const verticalOffset = Math.cos(scrollY * 0.03 + index * 0.5) * 25;
            const rotationOffset = scrollY * 0.15 * (index + 1);
            const zDepth = Math.sin(scrollY * 0.01 + index) * 100;
            
            sphere.style.transform = `
                translate3d(${(scrollPercent - 0.5) * (50 + index * 15)}px, ${(scrollY * 0.15 + verticalOffset)}px, ${zDepth}px) 
                rotateX(${rotationOffset}deg) 
                rotateY(${rotationOffset * 0.5}deg)
                translateX(${offset}px)
                scale(${1 + Math.sin(scrollY * 0.02 + index) * 0.2})
            `;
        });
        
        // Enhanced sphere rotation based on scroll
        const sphereRotation = scrollY * 0.1;
        const sphereContainer = document.querySelector('.sphere-container');
        if (sphereContainer) {
            sphereContainer.style.transform += ` rotateZ(${sphereRotation}deg)`;
        }
    });
    
    // Add interactive hover effects to 3D elements
    const heroVisual = document.querySelector('.hero-visual');
    heroVisual.addEventListener('mouseenter', () => {
        // Speed up rotations on hover
        document.querySelectorAll('.sphere-layer').forEach(layer => {
            layer.style.animationPlayState = 'running';
        });
    });
    
    heroVisual.addEventListener('mouseleave', () => {
        // Slow down rotations when not hovering
        document.querySelectorAll('.sphere-layer').forEach(layer => {
            layer.style.animationPlayState = 'paused';
        });
    });
}

// Create 3D Sphere with Dots using Three.js
function initThreeJSVisualization() {
    // Create Three.js scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    
    // Add to threejs container
    const threejsContainer = document.querySelector('.threejs-container');
    threejsContainer.appendChild(renderer.domElement);
    
    // Create sphere with dots
    const dotsGeometry = new THREE.BufferGeometry();
    
    // Generate random points on sphere surface
    const vertices = [];
    const count = 500; // Number of dots
    
    for (let i = 0; i < count; i++) {
        // Generate random point on sphere surface
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 4;
        
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);
        
        vertices.push(x, y, z);
    }
    
    dotsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    
    const dotsMaterial = new THREE.PointsMaterial({
        color: 0x00ffff,
        size: 0.2,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: true
    });
    
    const dots = new THREE.Points(dotsGeometry, dotsMaterial);
    scene.add(dots);
    
    // Add some inner dots for depth
    const innerDotsGeometry = new THREE.BufferGeometry();
    const innerVertices = [];
    const innerCount = 300;
    
    for (let i = 0; i < innerCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = Math.random() * 3; // Inner radius
        
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);
        
        innerVertices.push(x, y, z);
    }
    
    innerDotsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(innerVertices, 3));
    
    const innerDotsMaterial = new THREE.PointsMaterial({
        color: 0x8a2be2,
        size: 0.12,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true
    });
    
    const innerDots = new THREE.Points(innerDotsGeometry, innerDotsMaterial);
    scene.add(innerDots);
    
    // Add even more inner dots for density
    const coreDotsGeometry = new THREE.BufferGeometry();
    const coreVertices = [];
    const coreCount = 200;
    
    for (let i = 0; i < coreCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = Math.random() * 1.5; // Core radius
        
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);
        
        coreVertices.push(x, y, z);
    }
    
    coreDotsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(coreVertices, 3));
    
    const coreDotsMaterial = new THREE.PointsMaterial({
        color: 0xff00ff,
        size: 0.08,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true
    });
    
    const coreDots = new THREE.Points(coreDotsGeometry, coreDotsMaterial);
    scene.add(coreDots);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0x8a2be2, 2, 100);
    pointLight.position.set(15, 15, 15);
    scene.add(pointLight);
    
    const pointLight2 = new THREE.PointLight(0x00ffff, 2, 100);
    pointLight2.position.set(-15, -15, -15);
    scene.add(pointLight2);
    
    const pointLight3 = new THREE.PointLight(0xff00ff, 1.5, 100);
    pointLight3.position.set(0, 0, 15);
    scene.add(pointLight3);
    
    // Position camera
    camera.position.z = 12;
    
    // Animation loop
    const animate = () => {
        requestAnimationFrame(animate);
        
        // Rotate the sphere
        dots.rotation.x += 0.001;
        dots.rotation.y += 0.002;
        innerDots.rotation.x -= 0.0005;
        innerDots.rotation.y -= 0.001;
        coreDots.rotation.x += 0.0015;
        coreDots.rotation.y += 0.0025;
        
        // Mouse interaction
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = -(e.clientY / window.innerHeight) * 2 + 1;
            
            dots.rotation.x = y * 0.3;
            dots.rotation.y = x * 0.3;
            innerDots.rotation.x = y * 0.2;
            innerDots.rotation.y = x * 0.2;
            coreDots.rotation.x = y * 0.4;
            coreDots.rotation.y = x * 0.4;
        });
        
        renderer.render(scene, camera);
    };
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Enhanced scrolling effects with parallax layers
function initEnhancedScrollEffects() {
    const sections = document.querySelectorAll('section');
    const scrollContainer = document.querySelector('main');
    
    // Create multiple parallax layers with 3D depth
    const createParallaxLayer = (depth, speed) => {
        const layer = document.createElement('div');
        layer.className = 'parallax-layer';
        layer.style.transform = `translateZ(${depth}px) scale(${1 + depth * 0.001})`;
        layer.style.opacity = 1 - (Math.abs(depth) * 0.01);
        layer.style.transition = 'transform 0.1s ease-out';
        document.body.appendChild(layer);
        
        return layer;
    };
    
    // Create multiple depth layers for 3D effect
    const layers = [];
    for (let i = -800; i <= 800; i += 100) {
        layers.push(createParallaxLayer(i, i * 0.01));
    }
    
    // Enhanced scroll animation with smooth 3D effects
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const scrollPercent = scrollY / (document.body.scrollHeight - window.innerHeight);
        
        // Animate layers based on scroll with smooth 3D movement
        layers.forEach((layer, index) => {
            const depth = -800 + (index * 100);
            const speed = depth * 0.008;
            const rotation = scrollY * 0.002 * (index % 2 === 0 ? 1 : -1);
            const scale = 1 + (Math.abs(depth) * 0.0005);
            
            // Smooth 3D parallax movement
            layer.style.transform = `
                translate3d(${Math.sin(scrollY * 0.001 + index) * 20}px, ${scrollY * speed}px, ${depth}px) 
                rotate(${rotation}deg)
                scale(${scale})
            `;
            layer.style.opacity = 0.05 + (Math.abs(depth) * 0.0005);
        });
        
        // Enhanced section transitions with 3D depth
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top + window.scrollY;
            const sectionHeight = rect.height;
            
            // Calculate section progress (0 to 1)
            const sectionProgress = Math.max(0, Math.min(1, (scrollY - sectionTop + window.innerHeight) / (sectionHeight + window.innerHeight)));
            
            // Parallax effect for each section with 3D depth
            const parallaxOffset = (scrollY - sectionTop) * 0.3;
            const elements = section.querySelectorAll('.hero-visual, .about-image, .section-header');
            
            elements.forEach((element, elIndex) => {
                if (element) {
                    // Enhanced 3D parallax with depth and rotation
                    const depthOffset = elIndex * 50;
                    const rotationOffset = sectionProgress * 5 * (elIndex % 2 === 0 ? 1 : -1);
                    
                    element.style.transform = `
                        translateY(${parallaxOffset * (elIndex * 0.1 + 0.1)}px)
                        translateZ(${depthOffset}px)
                        rotate(${rotationOffset}deg)
                    `;
                    element.style.opacity = 0.8 + (sectionProgress * 0.2);
                }
            });
            
            // Enhanced 3D effect for hero section
            if (section.id === 'home') {
                const heroVisual = section.querySelector('.hero-visual');
                if (heroVisual) {
                    // Smooth 3D rotation based on scroll
                    const rotationX = scrollY * 0.05;
                    const rotationY = scrollY * 0.03;
                    const scale = 1 + (scrollY * 0.0001);
                    
                    heroVisual.style.transform = `
                        perspective(1000px)
                        rotateX(${rotationX}deg)
                        rotateY(${rotationY}deg)
                        scale(${scale})
                    `;
                }
            }
        });
        
        // Smooth 3D navigation bar effect
        const navbar = document.getElementById('navbar');
        if (navbar) {
            const navOffset = window.scrollY * 0.5;
            navbar.style.transform = `translateY(${navOffset}px)`;
        }
    });
    
    // Smooth scroll behavior enhancement
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Interactive 3D background particles
function initInteractiveParticles() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.zIndex = '-1';
    canvas.style.pointerEvents = 'none';
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.color = Math.random() > 0.5 ? '#8a2be2' : '#00ffff';
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > width) this.x = 0;
            if (this.x < 0) this.x = width;
            if (this.y > height) this.y = 0;
            if (this.y < 0) this.y = height;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    function initParticles() {
        particles = [];
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle());
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', resize);
    resize();
    initParticles();
    animate();
    
    // Mouse interaction
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        particles.forEach(particle => {
            const dx = mouseX - particle.x;
            const dy = mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                particle.speedX += (dx / distance) * 0.1;
                particle.speedY += (dy / distance) * 0.1;
            }
        });
    });
}

// Particle effects
function createParticles() {
    const container = document.body;
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 6 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 2) + 's';
        container.appendChild(particle);
   }
}

// Initialize particles after loading
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(createParticles, 2000);
    initConstellationGenerator();
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (centerY - y) / 15;
            const rotateY = (x - centerX) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
    
    // Add 3D tilt effect to skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (centerY - y) / 15;
            const rotateY = (x - centerX) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
        });
    });
    
    // Add 3D tilt effect to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (centerY - y) / 20;
            const rotateY = (x - centerX) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(15px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
        });
    });
    
    // Add 3D effect to navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('mousemove', (e) => {
            const rect = link.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const width = rect.width;
            
       const tilt = (x / width - 0.5) * 25;
            
            link.style.transform = `translateZ(15px) rotateY(${tilt}deg)`;
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateZ(0) rotateY(0deg)';
        });
    });
    
    // Add 3D effect to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (centerY - y) / 10;
            const rotateY = (x - centerX) / 10;
            
            btn.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
        });
    });
});

// Profile image error handler
function handleProfileImageError(img) {
    img.style.display = 'none';
    const container = img.parentNode;
    container.innerHTML = '<div class="profile-placeholder"><div class="profile-initials">PPP</div></div>';
}

// Weather App Functions
function openWeatherApp() {
    // Create a modal or popup for the weather app
    const modal = document.createElement('div');
    modal.className = 'weather-modal';
    modal.innerHTML = `
        <div class="weather-modal-content">
            <span class="close-weather-modal">&times;</span>
            <div class="weather-app-container">
                <div class="weather-app-header">
                    <h2>SkyWatch - Weather Forecasting Application</h2>
                    <p>Interactive weather application with real-time data</p>
                </div>
                <div class="weather-app-preview">
                    <div class="weather-screenshot">
                        <div class="weather-card">
                            <div class="weather-main">
                                <div class="weather-icon">☀️</div>
                                <div class="weather-temp">25°C</div>
                                <div class="weather-location">Balugaon, IN</div>
                            </div>
                            <div class="weather-details">
                                <div class="detail-item">
                                    <span>Humidity</span>
                                    <span>65%</span>
                                </div>
                                <div class="detail-item">
                                    <span>Wind</span>
                                    <span>12 km/h</span>
                                </div>
                                <div class="detail-item">
                                    <span>Pressure</span>
                                    <span>1013 hPa</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="weather-features">
                        <h3>Key Features:</h3>
                        <ul>
                            <li>Real-time weather data from OpenWeather API</li>
                            <li>5-day weather forecast</li>
                            <li>Air quality index (AQI) information</li>
                            <li>Sunrise and sunset times</li>
                            <li>Humidity, pressure, and wind speed data</li>
                            <li>Responsive design with dark/light theme toggle</li>
                            <li>Location-based weather search</li>
                        </ul>
                    </div>
                </div>
                <div class="weather-tech">
                    <h3>Technologies Used:</h3>
                    <div class="tech-stack">
                        <span class="tech-tag">HTML5</span>
                        <span class="tech-tag">CSS3</span>
                        <span class="tech-tag">JavaScript</span>
                        <span class="tech-tag">OpenWeather API</span>
                        <span class="tech-tag">Font Awesome</span>
                        <span class="tech-tag">Iconify</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-weather-modal');
    closeBtn.onclick = function() {
        modal.remove();
    }
    
    // Close when clicking outside
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.remove();
        }
    }
}

function showWeatherCode() {
    // Create a modal for the weather app code
    const modal = document.createElement('div');
    modal.className = 'code-modal';
    modal.innerHTML = `
        <div class="code-modal-content">
            <div class="code-modal-header">
                <h2>SkyWatch - Weather App Code</h2>
                <div class="file-tabs">
                    <div class="file-tab active" onclick="switchCodeTab('html')">HTML</div>
                    <div class="file-tab" onclick="switchCodeTab('js')">JavaScript</div>
                    <div class="file-tab" onclick="switchCodeTab('features')">Features</div>
                </div>
            </div>
            <div class="code-modal-body">
                <div class="code-sidebar">
                    <h3>Code Structure</h3>
                    <ul class="code-nav">
                        <li><a href="#" class="active" onclick="scrollToCodeSection('html')">HTML Structure</a></li>
                        <li><a href="#" onclick="scrollToCodeSection('js')">JavaScript Logic</a></li>
                        <li><a href="#" onclick="scrollToCodeSection('css')">CSS Styling</a></li>
                        <li><a href="#" onclick="scrollToCodeSection('api')">API Integration</a></li>
                        <li><a href="#" onclick="scrollToCodeSection('features')">Key Features</a></li>
                    </ul>
                </div>
                <div class="code-main">
                    <div id="html-section" class="code-section">
                        <h3>HTML Structure</h3>
                        <pre><code><!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SkyWatch</title>
    <link rel="stylesheet" href="weather.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js" defer></script>
</head>
<body>
    <nav class="navbar">
        <div class="nav-brand">SkyWatch</div>
        <ul class="nav-links">
            <li><a href="#Location">Home</a></li>
            <li><a href="#weeklyForecast">Weekly Forecast</a></li>
            <li><a href="#climateInfo">Climate Info</a></li>
        </ul>
        <div class="theme-toggle">
            <i class="fas fa-sun"></i>
            <label class="switch">
                <input type="checkbox" id="themeSwitcher">
                <span class="slider round"></span>
            </label>
            <i class="fas fa-moon"></i>
        </div>
    </nav>
    
    <div class="container">
        <div class="inputs">
            <div class="search">
                <input type="text" placeholder="Enter Location" id="Location" />
                <i class="fa fa-search" onclick="findLoc()"></i>
            </div>
            <img class="mainIcon" src="" alt="Weather Icon" />
            <h1 class="temp"></h1>
            <div class="realFeel"></div>
            <div class="info"></div>
            <div class="dateTime"></div>
            <div class="city"></div>
        </div>
        <div class="output">
            <!-- Weather details and forecast -->
        </div>
    </div>
    <script src="weather.js"></script>
</body>
</html></code></pre>
                    </div>
                    <div id="js-section" class="code-section" style="display: none;">
                        <h3>JavaScript Logic</h3>
                        <pre><code>const API_KEY = "d4038b39344d64e7396182d013780a43";
const CURRENT_WEATHER_ENDPOINT = \`https://api.openweathermap.org/data/2.5/weather?appid=\${API_KEY}&units=metric&q=\`;
const FORECAST_ENDPOINT = \`https://api.openweathermap.org/data/2.5/forecast?appid=\${API_KEY}&units=metric&q=\`;

function findLoc() {
    const locationInput = Location.value.trim();
    if (!locationInput) return alert("Please enter a location.");

    fetch(CURRENT_WEATHER_ENDPOINT + locationInput)
        .then((response) => response.json())
        .then((data) => {
            if (data.cod !== 200) {
                alert(data.message);
                return;
            }

            // Update UI with weather data
            city.innerHTML = \`\${data.name}, \${data.sys.country}\`;
            mainIcon.src = \`https://openweathermap.org/img/wn/\${data.weather[0].icon}@2x.png\`;
            temp.innerHTML = \`\${data.main.temp}°C\`;
            realFeel.innerHTML = \`Feels Like \${data.main.feels_like}°C\`;

            // Update climate details
            hData.innerHTML = \`\${Math.round(data.main.humidity)}%\`;
            prData.innerHTML = \`\${Math.round(data.main.pressure)} mbar\`;
            wsData.innerHTML = \`\${Math.round(data.wind.speed)} m/s\`;

            // Fetch 5-day forecast
            fetch(FORECAST_ENDPOINT + locationInput)
                .then((res) => res.json())
                .then((forecastData) => {
                    // Process and display forecast
                    const forecastMap = new Map();
                    forecastData.list.forEach((item) => {
                        const date = item.dt_txt.split(" ")[0];
                        const time = item.dt_txt.split(" ")[1];
                        if (time === "12:00:00" && !forecastMap.has(date)) {
                            forecastMap.set(date, item);
                        }
                    });

                    forecastMap.forEach((item, date) => {
                        const div = document.createElement("div");
                        div.classList.add("daily-forecast");
                        div.innerHTML = \`
                            <p><strong>\${new Date(item.dt * 1000).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</strong></p>
                            <img src="https://openweathermap.org/img/wn/\${item.weather[0].icon}@2x.png" />
                            <p class="outlook-info">\${item.weather[0].description}</p>
                            <span>
                                <span>Min: \${Math.round(item.main.temp_min)}°</span>
                                <span>Max: \${Math.round(item.main.temp_max)}°</span>
                            </span>
                        \`;
                        outlook.appendChild(div);
                    });
                });
        });
}</code></pre>
                    </div>
                    <div id="features-section" class="code-section" style="display: none;">
                        <h3>Key Features Implemented:</h3>
                        <ul>
                            <li><span class="keyword">Real-time weather data</span> from OpenWeather API</li>
                            <li><span class="keyword">5-day weather forecast</span> with daily summaries</li>
                            <li><span class="keyword">Air quality index (AQI)</span> information</li>
                            <li><span class="keyword">Sunrise and sunset times</span> with icons</li>
                            <li><span class="keyword">Climate details</span> - humidity, pressure, wind speed</li>
                            <li><span class="keyword">Responsive design</span> with dark/light theme toggle</li>
                            <li><span class="keyword">Location-based weather search</span> with real-time updates</li>
                            <li><span class="keyword">Interactive UI</span> with weather icons and animations</li>
                            <li><span class="keyword">Error handling</span> for invalid locations</li>
                            <li><span class="keyword">Modern UI/UX</span> with smooth transitions</li>
                        </ul>
                    </div>
                </div>
            </div>
            <span class="close-code-modal">&times;</span>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-code-modal');
    closeBtn.onclick = function() {
        modal.remove();
    }
    
    // Close when clicking outside
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.remove();
        }
    }
}

// Code navigation functions
window.switchCodeTab = function(tabName) {
    // Update file tabs
    const tabs = document.querySelectorAll('.file-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    // Show corresponding section
    const sections = document.querySelectorAll('.code-section');
    sections.forEach(section => section.style.display = 'none');
    
    if (tabName === 'html') {
        document.getElementById('html-section').style.display = 'block';
    } else if (tabName === 'js') {
        document.getElementById('js-section').style.display = 'block';
    } else if (tabName === 'features') {
        document.getElementById('features-section').style.display = 'block';
    }
}

window.scrollToCodeSection = function(sectionId) {
    const section = document.getElementById(sectionId + '-section');
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Update active navigation
        const navLinks = document.querySelectorAll('.code-nav a');
        navLinks.forEach(link => link.classList.remove('active'));
        
        const activeLink = Array.from(navLinks).find(link => 
            link.textContent.toLowerCase().includes(sectionId)
        );
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
}

// Constellation Generator - Surprise Feature
function initConstellationGenerator() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.zIndex = '-2';
    canvas.style.pointerEvents = 'none';
    canvas.style.opacity = '0.3';
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let stars = [];
    let width, height;
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initStars();
    }
    
    function initStars() {
        stars = [];
        const starCount = 100;
        
        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2 + 1,
                speed: Math.random() * 0.5 + 0.1,
                opacity: Math.random() * 0.8 + 0.2,
                twinkleSpeed: Math.random() * 0.05 + 0.01,
                angle: Math.random() * Math.PI * 2,
                distance: Math.random() * 100 + 50
            });
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw stars
        stars.forEach(star => {
            star.angle += star.speed * 0.01;
            star.x += Math.cos(star.angle) * 0.1;
            star.y += Math.sin(star.angle) * 0.1;
            
            // Keep stars in bounds
            if (star.x < 0) star.x = width;
            if (star.x > width) star.x = 0;
            if (star.y < 0) star.y = height;
            if (star.y > height) star.y = 0;
            
            // Twinkle effect
            star.opacity = Math.sin(Date.now() * star.twinkleSpeed + star.x) * 0.3 + 0.5;
            
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw constellation lines
            stars.forEach(otherStar => {
                const distance = Math.sqrt(
                    Math.pow(star.x - otherStar.x, 2) + 
                    Math.pow(star.y - otherStar.y, 2)
                );
                
                if (distance < 150) {
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (150 - distance) / 150})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(star.x, star.y);
                    ctx.lineTo(otherStar.x, otherStar.y);
                    ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(animate);
    }
    
    // Interactive constellation creation
    canvas.addEventListener('click', (e) => {
        const newStar = {
            x: e.clientX,
            y: e.clientY,
            size: Math.random() * 3 + 2,
            speed: Math.random() * 0.5 + 0.1,
            opacity: 1,
            twinkleSpeed: Math.random() * 0.05 + 0.01,
            angle: Math.random() * Math.PI * 2,
            distance: Math.random() * 100 + 50
        };
        
        stars.push(newStar);
        
        // Add sparkle effect
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = {
                    x: e.clientX,
                    y: e.clientY,
                    size: Math.random() * 2 + 1,
                    speed: Math.random() * 2 + 1,
                    angle: Math.random() * Math.PI * 2,
                    life: 1.0
                };
                
                // Animate sparkle
                const sparkleInterval = setInterval(() => {
                    sparkle.x += Math.cos(sparkle.angle) * sparkle.speed;
                    sparkle.y += Math.sin(sparkle.angle) * sparkle.speed;
                    sparkle.life -= 0.1;
                    
                    if (sparkle.life <= 0) {
                        clearInterval(sparkleInterval);
                    }
                }, 50);
            }, i * 100);
        }
    });
    
    window.addEventListener('resize', resize);
    resize();
    animate();
    
    // Add shooting star effect periodically
    setInterval(() => {
        const shootingStar = {
            x: Math.random() * width,
            y: Math.random() * height / 2,
            speed: Math.random() * 5 + 3,
            angle: Math.random() * Math.PI / 4 + Math.PI / 8,
            life: 1.0
        };
        
        const shootInterval = setInterval(() => {
            ctx.beginPath();
            ctx.moveTo(shootingStar.x, shootingStar.y);
            shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
            shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
            ctx.lineTo(shootingStar.x, shootingStar.y);
            ctx.strokeStyle = 'rgba(255, 255, 255, ' + shootingStar.life + ')';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            shootingStar.life -= 0.05;
            
            if (shootingStar.life <= 0 || shootingStar.x > width || shootingStar.y > height) {
                clearInterval(shootInterval);
            }
        }, 50);
    }, 3000);
}

// Enhanced Source Code Viewer
function initEnhancedCodeViewer() {
    // Add syntax highlighting enhancement
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach(block => {
        const code = block.textContent;
        const highlightedCode = highlightSyntax(code);
        block.innerHTML = highlightedCode;
    });
    
    function highlightSyntax(code) {
        // HTML highlighting
        code = code.replace(/(<[^>]+>)/g, '<span class="syntax-tag">$1</span>');
        code = code.replace(/(class|id|href|src|alt|title)="([^"]*)"/g, '<span class="syntax-attribute">$1</span>="<span class="syntax-string">$2</span>"');
        
        // JavaScript highlighting
        code = code.replace(/(function|const|let|var|if|else|for|while|return|import|export|from|class|extends|new|this)/g, '<span class="syntax-keyword">$1</span>');
        code = code.replace(/("([^"]*)"|'([^']*)')/g, '<span class="syntax-string">$1</span>');
        code = code.replace(/(\/\/.*)/g, '<span class="syntax-comment">$1</span>');
        code = code.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="syntax-comment">$1</span>');
        
        // CSS highlighting
        code = code.replace(/([a-zA-Z-]+)\s*:/g, '<span class="syntax-property">$1</span>:');
        code = code.replace(/(#([0-9a-fA-F]{3}){1,2}|rgb\([^)]+\)|rgba\([^)]+\))/g, '<span class="syntax-color">$1</span>');
        
        return code;
    }
    
    // Add line numbers to code blocks
    const preBlocks = document.querySelectorAll('pre');
    preBlocks.forEach(pre => {
        const code = pre.querySelector('code');
        if (code) {
            const lines = code.innerHTML.split('\n');
            const numberedLines = lines.map((line, index) => 
                `<span class="line-number">${index + 1}</span>${line}`
            ).join('\n');
            code.innerHTML = numberedLines;
        }
    });
    
    // Add copy button to code blocks
    preBlocks.forEach(pre => {
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
        
        copyBtn.addEventListener('click', () => {
            const code = pre.textContent;
            navigator.clipboard.writeText(code).then(() => {
                copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
                }, 2000);
            });
        });
        
        pre.style.position = 'relative';
        pre.appendChild(copyBtn);
    });
}

// Theme toggle functionality
function initThemeToggle() {
    const themeSwitcher = document.getElementById('themeSwitcher');
    
    if (themeSwitcher) {
        // Check for saved theme preference or default to dark
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeSwitcher.checked = savedTheme === 'light';
        
        themeSwitcher.addEventListener('change', () => {
            const newTheme = themeSwitcher.checked ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Add transition effect
            document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
            setTimeout(() => {
                document.body.style.transition = '';
            }, 500);
        });
    }
}

// Enhanced Mouse Interaction with Sound
function initMouseInteractionWithSound() {
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    const sphereContainer = document.querySelector('.sphere-container');
    const sphereLayers = document.querySelectorAll('.sphere-layer');
    
    // Sound effects using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    function playTone(frequency, duration, type = 'sine', volume = 0.1) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + duration);
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    
    // Mouse tracking with enhanced sphere interaction
    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        
        // Move cursor dot
        cursorDot.style.left = `${targetX}px`;
        cursorDot.style.top = `${targetY}px`;
        
        // Move cursor ring with lag
        setTimeout(() => {
            cursorRing.style.left = `${targetX}px`;
            cursorRing.style.top = `${targetY}px`;
        }, 60);
        
        // Sphere interaction with 3D parallax effect
        const rect = sphereContainer.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Calculate mouse position relative to sphere center
        const deltaX = targetX - centerX;
        const deltaY = targetY - centerY;
        
        // Apply 3D tilt effect to sphere container
        const tiltX = (deltaY / (rect.height / 2)) * 15; // Max 15 degrees
        const tiltY = -(deltaX / (rect.width / 2)) * 15;  // Max 15 degrees
        
        sphereContainer.style.transform = `translate(-50%, -50%) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        
        // Add subtle movement to sphere layers based on mouse speed
        const speed = Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2));
        if (speed > 50) {
            sphereLayers.forEach((layer, index) => {
                const rotation = (speed / 100) * (index + 1);
                layer.style.transform = `translate(-50%, -50%) rotateX(${rotation}deg) rotateY(${rotation * 2}deg)`;
            });
        }
        
        // Play subtle ambient sound based on mouse movement speed
        if (speed > 100) {
            playTone(200 + speed, 0.1, 'triangle', 0.05);
        }
    });

    // Click effects with sound
    document.addEventListener('mousedown', () => {
        cursorDot.style.transform = 'translate(-50%, -50%) scale(0.5)';
        cursorRing.style.transform = 'translate(-50%, -50%) scale(1.5)';
        playTone(800, 0.1, 'square', 0.2);
    });

    document.addEventListener('mouseup', () => {
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Hover effects with sound
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-card, .stat-card, .nav-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorRing.style.transform = 'translate(-50%, -50%) scale(0.8)';
            playTone(400, 0.05, 'sine', 0.1);
        });
        
        element.addEventListener('mouseleave', () => {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // Scroll sound effects
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            playTone(150, 0.2, 'sawtooth', 0.05);
        }, 100);
    });

    // Typing sound for input fields
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            playTone(600 + Math.random() * 200, 0.02, 'square', 0.05);
        });
    });

    // Enhanced sphere interaction with sound
    sphereContainer.addEventListener('mouseenter', () => {
        // Speed up rotations when mouse enters sphere area
        sphereLayers.forEach(layer => {
            layer.style.animationDuration = '10s';
        });
        playTone(300, 0.3, 'sine', 0.15);
    });

    sphereContainer.addEventListener('mouseleave', () => {
        // Return to normal speed
        sphereLayers.forEach((layer, index) => {
            const durations = ['35s', '25s', '20s'];
            layer.style.animationDuration = durations[index] || '20s';
        });
        playTone(250, 0.2, 'triangle', 0.1);
    });

    // Add particle effects on click with sound
    document.addEventListener('click', (e) => {
        createParticles(e.clientX, e.clientY);
        playTone(1000, 0.1, 'square', 0.3);
    });

    function createParticles(x, y) {
        const particleCount = 15;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.background = Math.random() > 0.5 ? '#00ffff' : '#8a2be2';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            particle.style.boxShadow = '0 0 15px currentColor';
            particle.style.transition = 'all 0.5s ease-out';
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 150 + 50;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            document.body.appendChild(particle);
            
            // Animate particle
            setTimeout(() => {
                particle.style.left = `${x + vx}px`;
                particle.style.top = `${y + vy}px`;
                particle.style.opacity = '0';
                particle.style.transform = 'scale(0)';
                
                setTimeout(() => {
                    particle.remove();
                }, 500);
            }, 10);
        }
    }

    // Keyboard sound effects
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            playTone(500 + (e.keyCode * 5), 0.05, 'square', 0.1);
        }
    });

    // Section transition sounds
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                playTone(200, 0.3, 'triangle', 0.1);
            }
        });
    });

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Background ambient sound (subtle)
    function createAmbientSound() {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.type = 'noise';
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.01, audioContext.currentTime);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.start();
        
        // Modulate the sound
        setInterval(() => {
            const freq = 800 + Math.random() * 400;
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
        }, 1000);
    }
    
    // Start ambient sound on user interaction
    document.addEventListener('click', createAmbientSound, { once: true });
}

// Initialize the enhanced mouse interaction and sound features
document.addEventListener('DOMContentLoaded', () => {
    initMouseInteractionWithSound();
});
