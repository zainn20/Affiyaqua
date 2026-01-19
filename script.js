// Custom JavaScript for AFIYAQUA Website

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mainNav = document.getElementById('mainNav');
    const orderButtons = document.querySelectorAll('.order-btn');
    const quickOrderForm = document.getElementById('quickOrderForm');
    const orderSuccess = document.getElementById('orderSuccess');
    
    // WhatsApp number
    const whatsappNumber = "6281234567890";
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        
        // Change icon
        const icon = this.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });
    
    // Close mobile menu when clicking on a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    // Sticky navigation on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
        
        // Animation on scroll
        animateOnScroll();
    });
    
    // Animation on scroll function
    function animateOnScroll() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        const windowHeight = window.innerHeight;
        
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
    }
    
    // Trigger animation on load
    setTimeout(() => {
        animateOnScroll();
    }, 100);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Product order buttons (WhatsApp)
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            const price = this.getAttribute('data-price');
            
            const message = `Halo AFIYAQUA, saya ingin memesan:\n\nProduk: ${product}\nHarga: Rp ${price}\n\nBisa dikirim ke alamat saya?`;
            
            window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
        });
    });
    
    // Quick order form submission
    quickOrderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('customerName').value;
        const phone = document.getElementById('customerPhone').value;
        const product = document.getElementById('orderProduct').value;
        const quantity = document.getElementById('orderQuantity').value;
        
        // Validate form
        if (!name || !phone || !product) {
            alert('Harap isi semua field yang wajib diisi.');
            return;
        }
        
        // Create WhatsApp message
        const message = `Halo AFIYAQUA, saya ingin memesan:\n\nNama: ${name}\nNo. WhatsApp: ${phone}\nProduk: ${product}\nJumlah: ${quantity}\n\nMohon konfirmasi ketersediaan dan estimasi pengiriman. Terima kasih.`;
        
        // Open WhatsApp
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
        
        // Show success message
        orderSuccess.classList.remove('hidden');
        
        // Reset form
        quickOrderForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            orderSuccess.classList.add('hidden');
        }, 5000);
    });
    
    // Form validation for phone number
    const phoneInput = document.getElementById('customerPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            // Remove non-numeric characters
            this.value = this.value.replace(/\D/g, '');
        });
    }
    
    // Add active class to current section in navigation
    function highlightCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link, #mobileMenu a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('text-blue-600', 'font-bold');
            link.classList.add('text-gray-700');
            
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.remove('text-gray-700');
                link.classList.add('text-blue-600', 'font-bold');
            }
        });
    }
    
    // Run on scroll
    window.addEventListener('scroll', highlightCurrentSection);
    
    // Initialize
    highlightCurrentSection();
    
    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
        
        // Add loading state
        if (!img.complete) {
            img.classList.add('loading');
        }
    });
});