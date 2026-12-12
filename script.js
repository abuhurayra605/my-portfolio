AOS.init({
    duration: 900,
    once: true
});

new Typed('#typed', {
    strings: [
        'Web Designer.',
        'Frontend Developer.',
        '3D Animation Creator.',
        'UI/UX Specialist.'
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
});

particlesJS("particles-js", {
    "particles": {
        "number": { "value": 75, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#00f3ff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": true },
        "size": { "value": 3, "random": true },
        "line_linked": { "enable": true, "distance": 150, "color": "#00f3ff", "opacity": 0.25, "width": 1 },
        "move": { "enable": true, "speed": 2.5, "direction": "none", "random": false, "out_mode": "out" }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": { "enable": true, "mode": "grab" },
            "onclick": { "enable": true, "mode": "push" }
        },
        "modes": {
            "grab": { "distance": 160, "line_linked": { "opacity": 0.7 } }
        }
    },
    "retina_detect": true
});

function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

function filterProjects(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.project-card').forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function openModal(title, desc) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('projectModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('projectModal').style.display = 'none';
}

window.onclick = function(event) {
    const projectModal = document.getElementById('projectModal');
    const loginModal = document.getElementById('adminLoginModal');
    const dashModal = document.getElementById('adminDashboardModal');
    
    if (event.target === projectModal) closeModal();
    if (event.target === loginModal) closeAdminLogin();
    if (event.target === dashModal) closeAdminDashboard();
};

function submitForm(e) {
    e.preventDefault();
    alert('Thank you! Your message has been sent successfully.');
    e.target.reset();
}

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (current && link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});
const defaultData = {
    password: 'admin123',
    name: 'Alex Rahman',
    role: 'Full-Stack Web & UI/UX Specialist',
    avatar: 'https://unsplash.com',
    bio: 'I craft high-converting, ultra-modern websites with smooth animations, responsive layouts, and clean code that help businesses stand out and impress clients.',
    email: 'contact@yourportfolio.com',
    phone: '+880 1700-000000',
    location: 'Dhaka, Bangladesh (Available Worldwide)',
    projects: [
        {
            title: 'NeonShop Modern Store',
            category: 'ecommerce',
            img: 'https://unsplash.com',
            desc: 'High-speed online shopping platform with dynamic cart, product zoom, and dark mode UI.'
        },
        {
            title: 'CyberTech AI Landing Page',
            category: 'interactive',
            img: 'https://unsplash.com',
            desc: 'Futuristic AI startup website featuring interactive particle physics and 3D tilt cards.'
        },
        {
            title: 'Apex Corporate Agency',
            category: 'business',
            img: 'https://unsplash.com',
            desc: 'Multi-section corporate agency website with client booking system and analytics dashboard.'
        }
    ]
};

let siteData = JSON.parse(localStorage.getItem('portfolioAdminData')) || defaultData;

function renderSiteData() {
    document.querySelector('.hero-3d-box h3').innerText = siteData.name;
    document.querySelector('.hero-3d-box p').innerText = siteData.role;
    document.querySelector('.avatar-ring img').src = siteData.avatar;
    document.querySelector('.hero-content p').innerText = siteData.bio;

    const infoSpans = document.querySelectorAll('.contact-details .info-item span');
    if (infoSpans.length >= 3) {
        infoSpans[0].innerText = siteData.email;
        infoSpans[1].innerText = siteData.phone;
        infoSpans[2].innerText = siteData.location;
    }

    const grid = document.querySelector('.portfolio-grid');
    grid.innerHTML = '';
    siteData.projects.forEach(p => {
        grid.innerHTML += `
            <div class="project-card" data-category="${p.category}">
                <div class="project-img"><img src="${p.img}" alt="${p.title}"></div>
                <div class="project-info">
                    <span class="project-tag">${p.category.toUpperCase()}</span>
                    <h3>${p.title}</h3>
                    <p>${p.desc.substring(0, 85)}...</p>
                    <div class="project-links">
                        <span class="view-btn" onclick="openModal('${p.title.replace(/'/g, "\\'")}', '${p.desc.replace(/'/g, "\\'")}')">Live Details <i class="fas fa-arrow-right"></i></span>
                    </div>
                </div>
            </div>
        `;
    });

    renderAdminProjectList();
}

function renderAdminProjectList() {
    const list = document.getElementById('adminProjectList');
    if (!list) return;
    list.innerHTML = '';
    siteData.projects.forEach((p, index) => {
        list.innerHTML += `
            <div class="admin-proj-item">
                <span><strong>${p.title}</strong> (${p.category})</span>
                <button class="btn-danger" onclick="deleteProject(${index})">Delete</button>
            </div>
        `;
    });
}

function openAdminLogin() {
    document.getElementById('adminLoginModal').style.display = 'flex';
}

function closeAdminLogin() {
    document.getElementById('adminLoginModal').style.display = 'none';
}

function checkAdminLogin() {
    const pass = document.getElementById('adminPassInput').value;
    if (pass === siteData.password) {
        closeAdminLogin();
        document.getElementById('adminPassInput').value = '';
        loadAdminInputs();
        document.getElementById('adminDashboardModal').style.display = 'flex';
    } else {
        alert('Wrong Password! Default is: admin123');
    }
}

function closeAdminDashboard() {
    document.getElementById('adminDashboardModal').style.display = 'none';
}

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        openAdminLogin();
    }
});

function switchAdminTab(tabId, btn) {
    document.querySelectorAll('.admin-tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).style.display = 'block';
    btn.classList.add('active');
}

function loadAdminInputs() {
    document.getElementById('editName').value = siteData.name;
    document.getElementById('editRole').value = siteData.role;
    document.getElementById('editAvatar').value = siteData.avatar;
    document.getElementById('editBio').value = siteData.bio;
    document.getElementById('editEmail').value = siteData.email;
    document.getElementById('editPhone').value = siteData.phone;
    document.getElementById('editLocation').value = siteData.location;
}

function saveData() {
    localStorage.setItem('portfolioAdminData', JSON.stringify(siteData));
    renderSiteData();
}

function saveProfileSettings() {
    siteData.name = document.getElementById('editName').value;
    siteData.role = document.getElementById('editRole').value;
    siteData.avatar = document.getElementById('editAvatar').value;
    siteData.bio = document.getElementById('editBio').value;
    saveData();
    alert('Profile Updated Successfully!');
}

function addNewProject() {
    const title = document.getElementById('newProjTitle').value;
    const category = document.getElementById('newProjCat').value;
    const img = document.getElementById('newProjImg').value || 'https://unsplash.com';
    const desc = document.getElementById('newProjDesc').value;

    if (!title || !desc) return alert('Please fill title and description!');
    siteData.projects.unshift({ title, category, img, desc });
    saveData();
    document.getElementById('newProjTitle').value = '';
    document.getElementById('newProjImg').value = '';
    document.getElementById('newProjDesc').value = '';
    alert('New Project Added!');
}

function deleteProject(index) {
    siteData.projects.splice(index, 1);
    saveData();
}

function saveContactSettings() {
    siteData.email = document.getElementById('editEmail').value;
    siteData.phone = document.getElementById('editPhone').value;
    siteData.location = document.getElementById('editLocation').value;
    const newPass = document.getElementById('editAdminPass').value;
    if (newPass.trim() !== '') siteData.password = newPass.trim();
    saveData();
    alert('Contact & Security Settings Saved!');
}

function resetAllData() {
    if (confirm('Reset everything to default?')) {
        localStorage.removeItem('portfolioAdminData');
        siteData = JSON.parse(JSON.stringify(defaultData));
        renderSiteData();
        loadAdminInputs();
    }
}

renderSiteData();
