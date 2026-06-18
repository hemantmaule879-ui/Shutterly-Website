/* ==========================================================================
   SHUTTERLY WEBSITE - Interactive JavaScript Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ── 1. Header Scroll Effect ──
  const navbar = document.getElementById('navbar');
  const scrollThreshold = 50;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check immediately on load


  // ── 2. Mobile Menu Toggler ──
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      navToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Close mobile menu when clicking any nav link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.textContent = '☰';
      });
    });
  }


  // ── 3. Interactive Category Browser ──
  const categoryTabContainer = document.getElementById('category-tabs');
  const categoryPanelContainer = document.getElementById('category-panel-container');

  if (categoryTabContainer && categoryPanelContainer) {
    const tabs = categoryTabContainer.querySelectorAll('.category-tab-btn');
    const panels = categoryPanelContainer.querySelectorAll('.category-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.dataset.target;

        // Remove active class from all tabs
        tabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');

        // Hide all panels
        panels.forEach(panel => {
          panel.classList.remove('active');
        });

        // Show target panel
        const targetPanel = document.getElementById(`panel-${targetId}`);
        if (targetPanel) {
          targetPanel.classList.add('active');
        }
      });
    });
  }


  // ── 4. Interactive Phone App Simulator ──
  const simControls = document.querySelectorAll('.sim-control-card');
  const simScreens = document.querySelectorAll('.sim-screen');

  if (simControls.length > 0 && simScreens.length > 0) {
    simControls.forEach(control => {
      control.addEventListener('click', () => {
        const screenId = control.dataset.screen;

        // Deactivate all controls
        simControls.forEach(c => c.classList.remove('active'));
        // Activate clicked control
        control.classList.add('active');

        // Transition screens: Hide active and show new target
        simScreens.forEach(screen => {
          screen.classList.remove('active');
          
          // Custom reset: Scroll screens back to top when switching
          screen.scrollTop = 0;
        });

        // Activate matching screen
        const targetScreen = document.getElementById(`screen-${screenId}`);
        if (targetScreen) {
          targetScreen.classList.add('active');
        }
      });
    });

    // Option: Auto-advance simulator screens on a timer unless user clicks
    let simulatorTimer;
    const autoAdvanceDuration = 6000; // 6 seconds per screen

    const startSimulatorAutoPlay = () => {
      simulatorTimer = setInterval(() => {
        // Find current active control index
        const currentActive = Array.from(simControls).findIndex(c => c.classList.contains('active'));
        const nextActive = (currentActive + 1) % simControls.length;
        
        simControls[nextActive].click();
      }, autoAdvanceDuration);
    };

    const stopSimulatorAutoPlay = () => {
      if (simulatorTimer) {
        clearInterval(simulatorTimer);
      }
    };

    // Start auto advance
    startSimulatorAutoPlay();

    // Stop auto advance if user interacts with controls manually
    simControls.forEach(card => {
      card.addEventListener('mousedown', () => {
        stopSimulatorAutoPlay();
      });
    });
  }


  // ── 5. FAQ Accordion Dropdowns ──
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all other FAQ items for a cleaner, unified accordion effect
      const allFaqItems = document.querySelectorAll('.faq-item');
      allFaqItems.forEach(item => item.classList.remove('active'));

      // If the clicked one wasn't active, open it
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });


  // ── 6. Smooth Scrolling for Navigation Links ──
  const allNavAnchors = document.querySelectorAll('a[href^="#"]');
  allNavAnchors.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // Skip empty or top links
      if (href === '#') return;

      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight + 10;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
