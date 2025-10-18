// Order Page Specific Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Print Order Functionality
  const printOrderBtn = document.getElementById('printOrder');
  if (printOrderBtn) {
    printOrderBtn.addEventListener('click', function() {
      window.print();
    });
  }

  // Reorder Functionality
  const reorderBtn = document.getElementById('reorderBtn');
  if (reorderBtn) {
    reorderBtn.addEventListener('click', function() {
      if (confirm('Add all items from this order to your cart?')) {
        // Simulate adding to cart
        const items = document.querySelectorAll('.order-item');
        let itemCount = items.length;
        
        // Show loading state
        reorderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
        reorderBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
          alert(`Successfully added ${itemCount} items to your cart!`);
          reorderBtn.innerHTML = '<i class="fas fa-redo"></i> Reorder';
          reorderBtn.disabled = false;
          
          // Redirect to cart page
          window.location.href = 'cart.html';
        }, 1500);
      }
    });
  }

  // Track Order Functionality
  const trackOrderBtn = document.getElementById('trackOrder');
  if (trackOrderBtn) {
    trackOrderBtn.addEventListener('click', function() {
      // In a real application, this would open a tracking modal or page
      alert('Opening order tracking information...');
      // window.open('tracking.html?order=BF2023-1245', '_blank');
    });
  }

  // Return Order Functionality
  const returnOrderBtn = document.getElementById('returnOrder');
  if (returnOrderBtn) {
    returnOrderBtn.addEventListener('click', function() {
      if (confirm('Start return process for this order?')) {
        // Redirect to returns page
        window.location.href = 'returns.html?order=BF2023-1245';
      }
    });
  }

  // Contact Support Functionality
  const contactSupportBtn = document.getElementById('contactSupport');
  if (contactSupportBtn) {
    contactSupportBtn.addEventListener('click', function() {
      // Redirect to contact page with order reference
      window.location.href = 'contact.html?order=BF2023-1245';
    });
  }

  // Product Quick View
  const quickViewButtons = document.querySelectorAll('.btn-outline');
  quickViewButtons.forEach(button => {
    if (button.textContent.includes('Quick View')) {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('.product-title').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;
        
        // In a real application, this would open a modal with product details
        alert(`Quick View: ${productName} - ${productPrice}`);
      });
    }
  });

  // Add to Cart from Related Products
  const addToCartButtons = document.querySelectorAll('.product-actions .btn:not(.btn-outline)');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const productCard = this.closest('.product-card');
      const productName = productCard.querySelector('.product-title').textContent;
      
      // Show loading state
      const originalText = this.innerHTML;
      this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
      this.disabled = true;
      
      // Simulate API call
      setTimeout(() => {
        alert(`"${productName}" added to cart!`);
        this.innerHTML = originalText;
        this.disabled = false;
        
        // Update cart count (if cart counter exists)
        updateCartCount(1);
      }, 1000);
    });
  });

  // Cart Count Update Function
  function updateCartCount(increment) {
    const cartIcon = document.querySelector('.nav-icons a[href*="cart"]');
    if (cartIcon) {
      let currentCount = parseInt(cartIcon.getAttribute('data-count') || '0');
      currentCount += increment;
      cartIcon.setAttribute('data-count', currentCount);
      
      // Update badge if it exists, or create one
      let badge = cartIcon.querySelector('.cart-badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'cart-badge';
        badge.style.cssText = `
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--accent);
          color: white;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          font-size: 0.7rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        `;
        cartIcon.style.position = 'relative';
        cartIcon.appendChild(badge);
      }
      badge.textContent = currentCount;
    }
  }

  // Order Status Animation
  const progressSteps = document.querySelectorAll('.progress-step');
  progressSteps.forEach((step, index) => {
    // Add animation delay for visual effect
    step.style.animationDelay = `${index * 0.2}s`;
    step.classList.add('fade-in');
  });

  // Order Items Hover Effects
  const orderItems = document.querySelectorAll('.order-item');
  orderItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.transform = 'translateX(5px)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.transform = 'translateX(0)';
    });
  });

  // Delivery Information Tooltip
  const infoItems = document.querySelectorAll('.info-item');
  infoItems.forEach(item => {
    item.addEventListener('click', function() {
      const title = this.querySelector('strong').textContent;
      const description = this.querySelector('p').textContent;
      
      // Create and show tooltip
      showTooltip(this, `${title}: ${description}`);
    });
  });

  function showTooltip(element, message) {
    // Remove existing tooltip
    const existingTooltip = document.querySelector('.custom-tooltip');
    if (existingTooltip) {
      existingTooltip.remove();
    }
    
    // Create new tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    tooltip.textContent = message;
    tooltip.style.cssText = `
      position: absolute;
      background: var(--dark);
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 0.8rem;
      z-index: 1000;
      max-width: 200px;
      text-align: center;
    `;
    
    document.body.appendChild(tooltip);
    
    // Position tooltip
    const rect = element.getBoundingClientRect();
    tooltip.style.left = `${rect.left + window.scrollX}px`;
    tooltip.style.top = `${rect.top + window.scrollY - tooltip.offsetHeight - 10}px`;
    
    // Remove tooltip after 3 seconds
    setTimeout(() => {
      tooltip.remove();
    }, 3000);
  }
});

// CSS Animation for Fade In
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .fade-in {
    animation: fadeIn 0.6s ease forwards;
  }
  
  @media print {
    .header,
    .footer,
    .order-actions,
    .related-products,
    .breadcrumb {
      display: none !important;
    }
    
    .order-container {
      grid-template-columns: 1fr !important;
    }
    
    body {
      background: white !important;
    }
    
    .order-details-section {
      padding: 20px 0 !important;
    }
  }
`;
document.head.appendChild(style);