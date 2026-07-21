(function() {
  // adding couses
  const courses = [
    {
      name: 'HTML & CSS Foundations',
      status: 'Open',
      launchDate: '2026-07-25'
    },
    {
      name: 'AI & machine learning',
      status: 'Open',
      launchDate: '2026-07-23'
    },
    {
      name: 'Python basics',
      status: 'Open',
      launchDate: '2026-07-21'
    },
    {
      name: 'Cyber Security',
      status: 'Open Soon',
      launchDate: '2026-07-29'
    },
    {
      name: 'React Intro',
      status: 'Open Soon',
      launchDate: '2026-07-30'
    },
    {
      name: 'C++ basics',
      status: 'Coming Soon',
      launchDate: '2026-08-19'
    },
    {
      name: 'JavaScript Core',
      status: 'Coming Soon',
      launchDate: '2026-08-15'
    },
    {
      name: 'Full‑stack Bootcamp',
      status: 'Closed',
      launchDate: '2026-09-01'
    }
  ];

  // constants
  const TODAY = new Date('2026-07-20');
  const MS_PER_DAY = 86400000;

  // helper functions
  function daysUntil(dateStr) {
    const launch = new Date(dateStr + 'T00:00:00');
    const diff = launch.getTime() - TODAY.getTime();
    return Math.ceil(diff / MS_PER_DAY);
  }

  function getStatusLabel(status) {
    const labels = {
      'Open': '🟢 Open',
      'Coming Soon': '🔵 Coming Soon',
      'Open Soon': '🟡 Open Soon',
      'Closed': '🔴 Closed'
    };
    return labels[status] || status;
  }

  function getStatusBadgeClass(status) {
    const classes = {
      'Open': 'badge-open',
      'Coming Soon': 'badge-coming',
      'Open Soon': 'badge-soon',
      'Closed': 'badge-closed'
    };
    return classes[status] || 'badge-closed';
  }

  function filterCoursesByStatus(status) {
    return courses
      .map((course, index) => course.status === status ? index : -1)
      .filter(index => index !== -1);
  }

  // render courses
  function renderCourses() {
    const container = document.getElementById('courseContainer');
    if (!container) return;

    const html = courses.map(course => {
      const days = daysUntil(course.launchDate);
      const statusLabel = getStatusLabel(course.status);
      const badgeClass = getStatusBadgeClass(course.status);

      return `
        <div class="col-md-6 col-lg-3">
          <div class="course-card">
            <div class="d-flex justify-content-between align-items-start">
              <span class="badge-status ${badgeClass}">${statusLabel}</span>
              <i class="bi bi-clock-history text-secondary"></i>
            </div>
            <h5 class="fw-bold mt-2">${course.name}</h5>
            <p class="text-secondary small">${days > 0 ? days + ' days left' : 'Launching soon'}</p>
            <p class="small text-secondary"><i class="bi bi-calendar3 me-1"></i> ${course.launchDate}</p>
            <button class="btn btn-outline-primary btn-sm rounded-pill w-100 mt-2">Learn more</button>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  // log course info
  function logCourseInfo() {
    console.log('===== LaunchPad Live — Course Data =====');
    
    courses.forEach((course, index) => {
      const days = daysUntil(course.launchDate);
      console.log(`${index + 1}. ${course.name} | status: ${course.status} | launch: ${course.launchDate} | ${days} days until launch`);
    });

    const openCourses = filterCoursesByStatus('Open');
    console.log('▶ Open courses:', openCourses.map(idx => courses[idx].name).join(', ') || 'none');

    const comingCourses = filterCoursesByStatus('Coming Soon');
    console.log('▶ Coming Soon:', comingCourses.map(idx => courses[idx].name).join(', ') || 'none');
  }

  // mobile drawer control
  function closeMobileDrawer() {
    const toggle = document.getElementById('menuToggle');
    if (toggle) toggle.checked = false;
  }

  function setupMobileDrawer() {
    // Close drawer when clicking a link
    document.querySelectorAll('.mobile-drawer a').forEach(link => {
      link.addEventListener('click', closeMobileDrawer);
    });

    // Close drawer on resize to desktop
    window.addEventListener('resize', function() {
      if (window.innerWidth >= 768) {
        closeMobileDrawer();
      }
    });
  }

  // signup form
  function setupSignupForm() {
    const form = document.getElementById('signupForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('🎉 Thanks! You\'re on the list. We\'ll be in touch.');
      this.reset();
    });
  }

  // init
  function init() {
    renderCourses();
    logCourseInfo();
    setupSignupForm();
    setupMobileDrawer();
  }

  // Run everything when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();