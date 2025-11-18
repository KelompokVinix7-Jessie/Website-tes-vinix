// Data structure untuk aplikasi
const appData = {
    // Status login
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    rememberMe: localStorage.getItem('rememberMe') === 'true',
    
    // Data user
    user: JSON.parse(localStorage.getItem('app_user')) || {
        username: "user",
        name: "Alex Thompson",
        email: "alex.thompson@example.com",
        phone: "+62 812-3456-7890",
        cvLink: "https://example.com/cv",
        isVIP: localStorage.getItem('isVIP') === 'true',
        avatar: "AT"
    },
    
    // Data tugas
    tasks: JSON.parse(localStorage.getItem('app_tasks')) || {
        // Statistik
        completed: 0,
        logbookCompleted: 2,
        pending: 1,
        overdue: 0,
        
        // Tugas mendatang
        upcoming: [
            {
                id: 1,
                type: "Logbook",
                title: "Week 2 - Team Formation and Roles",
                deadline: "2025-11-27",
                status: "open"
            },
            {
                id: 2,
                type: "Weekly Task",
                title: "Week 2 - Team Formation and Roles",
                deadline: "2025-11-27",
                status: "open"
            },
            {
                id: 3,
                type: "Logbook",
                title: "Week 1 - Project Planning and Timeline",
                deadline: "2025-11-20",
                status: "overdue"
            }
        ],
        
        // Logbook
        logbooks: Array.from({length: 10}, (_, i) => ({
            id: i+1,
            type: "Logbook",
            week: i+1,
            title: `Logbook Week ${i+1}`,
            deadline: `2025-${11 + Math.floor(i/4)}-${15 + (i%4)*7}`,
            status: i < 2 ? "completed" : i === 2 ? "overdue" : "open",
            description: `Description for Logbook Week ${i+1}`,
            score: i < 2 ? "A" : null,
            comments: i < 2 ? "Great work! Well documented and thorough analysis." : null,
            submittedFiles: i < 2 ? [`logbook_week_${i+1}.pdf`] : [],
            submittedDate: i < 2 ? new Date().toISOString() : null,
            locked: false
        })),
        
        // Weekly tasks
        weeklyTasks: Array.from({length: 10}, (_, i) => ({
            id: i+1,
            type: "Weekly Task",
            week: i+1,
            title: `Week ${i+1} - ${['Project Planning', 'Team Formation', 'Requirements Analysis', 'Design Phase', 'Implementation', 'Testing', 'Deployment', 'Documentation', 'Final Review', 'Presentation'][i]}`,
            deadline: `2025-${11 + Math.floor(i/4)}-${10 + (i%4)*7}`,
            status: i < 1 ? "completed" : i === 1 ? "overdue" : "open",
            description: `Description for Weekly Task Week ${i+1}`,
            score: i < 1 ? "A" : null,
            comments: i < 1 ? "Excellent work! Very thorough analysis and implementation." : null,
            submittedFiles: i < 1 ? [`task_week_${i+1}.pdf`] : [],
            submittedDate: i < 1 ? new Date().toISOString() : null,
            locked: false
        }))
    },
    
    // Data tim
    team: [
        {
            id: 1,
            name: "Alex Thompson",
            role: "Project Manager",
            phone: "+62 812-3456-7890",
            email: "alex.thompson@example.com",
            cvLink: "https://example.com/cv/alex"
        },
        {
            id: 2,
            name: "Sarah Johnson",
            role: "Frontend Developer",
            phone: "+62 813-4567-8901",
            email: "sarah.johnson@example.com",
            cvLink: "https://example.com/cv/sarah"
        },
        {
            id: 3,
            name: "Michael Chen",
            role: "Backend Developer",
            phone: "+62 814-5678-9012",
            email: "michael.chen@example.com",
            cvLink: "https://example.com/cv/michael"
        },
        {
            id: 4,
            name: "Emily Davis",
            role: "UI/UX Designer",
            phone: "+62 815-6789-0123",
            email: "emily.davis@example.com",
            cvLink: "https://example.com/cv/emily"
        }
    ],
    
    // Data template (VIP)
    templates: [
        {
            id: 1,
            title: "Logbook Template",
            description: "Standard template for weekly logbook entries"
        },
        {
            id: 2,
            title: "Daily Activity Log",
            description: "Track your daily activities and progress"
        },
        {
            id: 3,
            title: "Meeting Notes",
            description: "Structured template for meeting minutes"
        },
        {
            id: 4,
            title: "Task Report Template",
            description: "Comprehensive task reporting format"
        },
        {
            id: 5,
            title: "Project Plan Template",
            description: "Detailed project planning document"
        },
        {
            id: 6,
            title: "Final Project Template",
            description: "Template for final project documentation"
        }
    ],
    
    // Data transaksi
    transactions: JSON.parse(localStorage.getItem('app_transactions')) || []
};

// Fungsi untuk menghitung statistik tugas
function calculateTaskStats() {
    const tasks = appData.tasks;
    
    // Hitung logbook completed
    tasks.logbookCompleted = tasks.logbooks.filter(logbook => 
        logbook.status === "completed" && !logbook.locked
    ).length;
    
    // Hitung weekly tasks completed
    const weeklyCompleted = tasks.weeklyTasks.filter(task => 
        task.status === "completed" && !task.locked
    ).length;
    
    // Total tasks completed
    tasks.completed = tasks.logbookCompleted + weeklyCompleted;
    
    // Hitung pending tasks (open dan belum terkunci)
    tasks.pending = tasks.logbooks.filter(logbook => 
        logbook.status === "open" && !logbook.locked
    ).length + tasks.weeklyTasks.filter(task => 
        task.status === "open" && !task.locked
    ).length;
    
    // Hitung overdue tasks
    tasks.overdue = tasks.logbooks.filter(logbook => 
        logbook.status === "overdue" && !logbook.locked
    ).length + tasks.weeklyTasks.filter(task => 
        task.status === "overdue" && !task.locked
    ).length;
    
    // Update upcoming tasks
    tasks.upcoming = [
        ...tasks.logbooks.filter(logbook => 
            (logbook.status === "open" || logbook.status === "overdue") && !logbook.locked
        ).slice(0, 3),
        ...tasks.weeklyTasks.filter(task => 
            (task.status === "open" || task.status === "overdue") && !task.locked
        ).slice(0, 3)
    ].slice(0, 5); // Batasi hingga 5 item
    
    // Simpan ke localStorage
    localStorage.setItem('app_tasks', JSON.stringify(tasks));
}

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    // Hitung statistik awal
    calculateTaskStats();
    
    // Cek status login
    if (appData.isLoggedIn) {
        showApp();
    } else {
        showLogin();
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup hash routing
    setupHashRouting();
    
    // Load halaman berdasarkan hash
    loadPageFromHash();
});

// Setup hash routing
function setupHashRouting() {
    window.addEventListener('hashchange', loadPageFromHash);
}

// Load halaman berdasarkan hash
function loadPageFromHash() {
    if (!appData.isLoggedIn) return;
    
    const hash = window.location.hash.substring(1) || 'home';
    const parts = hash.split('/');
    const mainPage = parts[0];
    
    // Update menu aktif
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeMenuItem = document.querySelector(`.menu-item[data-page="${mainPage}"]`);
    if (activeMenuItem) {
        activeMenuItem.classList.add('active');
    }
    
    // Load halaman
    loadPage(mainPage, parts[1]);
}

// Tampilkan halaman login
function showLogin() {
    document.getElementById('login-page').style.display = 'flex';
    document.getElementById('app').style.display = 'none';
    
    // Isi data login jika remember me aktif
    if (appData.rememberMe) {
        document.getElementById('email').value = localStorage.getItem('savedEmail') || '';
        document.getElementById('password').value = localStorage.getItem('savedPassword') || '';
        document.getElementById('remember').checked = true;
    }
}

// Tampilkan aplikasi utama
function showApp() {
    document.getElementById('login-page').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    
    // Update informasi user di sidebar
    document.getElementById('sidebar-user-name').textContent = appData.user.name;
    document.getElementById('sidebar-avatar').textContent = appData.user.avatar;
}

// Setup semua event listeners
function setupEventListeners() {
    // Tasks menu dropdown
    document.getElementById('tasks-menu').addEventListener('click', function() {
        const dropdown = document.getElementById('tasks-dropdown');
        dropdown.classList.toggle('active');
        
        const arrow = this.querySelector('.dropdown-arrow');
        arrow.classList.toggle('ri-arrow-down-s-line');
        arrow.classList.toggle('ri-arrow-up-s-line');
    });
    
    // Navigasi menu
    document.querySelectorAll('.menu-item').forEach(item => {
        if (item.id !== 'logout-btn' && item.id !== 'tasks-menu') {
            item.addEventListener('click', function() {
                const page = this.getAttribute('data-page');
                if (page) {
                    window.location.hash = page;
                }
            });
        }
    });
    
    // Navigasi dropdown
    document.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            if (page) {
                window.location.hash = page;
            }
        });
    });
    
    // Tombol upgrade di sidebar
    document.querySelector('.btn-pro').addEventListener('click', function() {
        window.location.hash = 'upgrade';
    });
}

// Handle logout
function handleLogout() {
    appData.isLoggedIn = false;
    localStorage.setItem('isLoggedIn', 'false');
    showLogin();
    
    // Reset form login
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
}

// Load halaman berdasarkan nama
function loadPage(pageName, subPage = null) {
    // Update judul halaman
    const pageTitle = document.getElementById('page-title');
    const pageContent = document.getElementById('page-content');
    
    // Render konten berdasarkan halaman
    switch(pageName) {
        case 'home':
            pageTitle.textContent = 'Dashboard';
            renderHomePage(pageContent);
            break;
        case 'tasks':
            pageTitle.textContent = 'Tasks';
            renderTasksPage(pageContent);
            break;
        case 'logbook':
            pageTitle.textContent = 'Tasks - Logbook';
            renderLogbookPage(pageContent);
            break;
        case 'weekly-tasks':
            pageTitle.textContent = 'Tasks - Weekly Tasks';
            renderWeeklyTasksPage(pageContent);
            break;
        case 'task-detail':
            pageTitle.textContent = 'Task Details';
            renderTaskDetailPage(pageContent, subPage);
            break;
        case 'task-view':
            pageTitle.textContent = 'View Task';
            renderTaskViewPage(pageContent, subPage);
            break;
        case 'templates':
            pageTitle.textContent = 'Task Templates';
            renderTemplatesPage(pageContent);
            break;
        case 'team':
            pageTitle.textContent = 'Team Space';
            renderTeamPage(pageContent);
            break;
        case 'profile':
            pageTitle.textContent = 'Profile';
            renderProfilePage(pageContent);
            break;
        case 'edit-profile':
            pageTitle.textContent = 'Edit Profile';
            renderEditProfilePage(pageContent);
            break;
        case 'upgrade':
            pageTitle.textContent = 'Upgrade to PRO';
            renderUpgradePage(pageContent);
            break;
    }
}