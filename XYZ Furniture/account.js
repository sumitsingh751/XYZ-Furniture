// Header scroll effect
window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Tab functionality
const menuLinks = document.querySelectorAll('.menu-link');
const contentTabs = document.querySelectorAll('.content-tab');

menuLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Remove active class from all menu items
    menuLinks.forEach(item => item.classList.remove('active'));
    
    // Add active class to clicked menu item
    this.classList.add('active');
    
    // Hide all content tabs
    contentTabs.forEach(tab => tab.classList.remove('active'));
    
    // Show the selected content tab
    const targetId = this.getAttribute('href');
    document.querySelector(targetId).classList.add('active');
  });
});

// Form handling
const addressForm = document.getElementById('addressForm');
const profileForm = document.getElementById('profileForm');
const passwordForm = document.getElementById('passwordForm');

// Address form submission
if (addressForm) {
  addressForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const addressData = {
      fullName: formData.get('fullName'),
      phone: formData.get('phone'),
      address1: formData.get('address1'),
      address2: formData.get('address2'),
      city: formData.get('city'),
      state: formData.get('state'),
      zipCode: formData.get('zipCode')
    };
    
    // In a real application, you would send this data to your server
    console.log('Address data:', addressData);
    
    // Show success message
    alert('Address saved successfully!');
    this.reset();
  });
}

// Profile form submission
if (profileForm) {
  profileForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const profileData = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      phone: formData.get('phone')
    };
    
    // In a real application, you would send this data to your server
    console.log('Profile data:', profileData);
    
    // Show success message
    alert('Profile updated successfully!');
  });
}

// Password form submission
if (passwordForm) {
  passwordForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const currentPassword = formData.get('currentPassword');
    const newPassword = formData.get('newPassword');
    const confirmPassword = formData.get('confirmPassword');
    
    // Basic validation
    if (newPassword !== confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    
    if (newPassword.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }
    
    // In a real application, you would send this data to your server
    console.log('Password change requested');
    
    // Show success message
    alert('Password updated successfully!');
    this.reset();
  });
}

// Wishlist item removal
document.addEventListener('click', function(e) {
  if (e.target.closest('.btn-outline') && e.target.closest('.wishlist-actions')) {
    e.preventDefault();
    const wishlistItem = e.target.closest('.wishlist-item');
    if (wishlistItem && confirm('Remove this item from your wishlist?')) {
      wishlistItem.style.opacity = '0';
      setTimeout(() => {
        wishlistItem.remove();
        // Update wishlist count
        const wishlistCount = document.querySelector('.stat-number:nth-child(2)');
        if (wishlistCount) {
          const currentCount = parseInt(wishlistCount.textContent);
          wishlistCount.textContent = currentCount - 1;
        }
      }, 300);
    }
  }
});

// Animation for sections
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
    }
  });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Logout functionality
const logoutLink = document.querySelector('a[href="#logout"]');
if (logoutLink) {
  logoutLink.addEventListener('click', function(e) {
    e.preventDefault();
    if (confirm('Are you sure you want to logout?')) {
      // In a real application, you would clear the session and redirect
      window.location.href = 'index.html';
    }
  });
}