  // Header scroll effect
  window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  // Search functionality would be implemented here
  const searchForm = document.querySelector('.search-container');
  
  searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const searchInput = this.querySelector('.search-input');
    const searchTerm = searchInput.value.trim();
  
    if (searchTerm) {
      // In a real implementation, this would redirect to search results
      // or fetch results via AJAX
      console.log('Searching for:', searchTerm);
    }
  });
  
  // Sort functionality
  const sortSelect = document.getElementById('sort');
  
  sortSelect.addEventListener('change', function() {
    // In a real implementation, this would re-sort the results
    console.log('Sorting by:', this.value);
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