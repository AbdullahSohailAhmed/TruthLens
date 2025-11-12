// Page Navigation
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) targetPage.classList.add('active');
}

// Password Toggle
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    if (input.type === 'password') {
        input.type = 'text';
        button.textContent = '🙈';
    } else {
        input.type = 'password';
        button.textContent = '👁️';
    }
}

// Form Handlers
function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    if (email && password) showPage('dashboard');
}

function handleRegister(event) {
    event.preventDefault();
    const inputs = event.target.querySelectorAll('input');
    const name = inputs[0].value;
    const email = inputs[1].value;
    const password = inputs[2].value;
    const confirmPassword = inputs[3].value;
    const agreeToTerms = inputs[4].checked;

    if (name && email && password && confirmPassword && agreeToTerms) {
        if (password === confirmPassword) {
            showPage('dashboard');
        } else {
            alert('Passwords do not match!');
        }
    }
}

function extractYouTubeId(url) {
    const match = url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w\-]+)/);
    return match ? match[1] : null;
}

function handleAnalyze(event) {
    event.preventDefault();
    const url = document.getElementById('youtube-url').value;

    if (url) {
        document.getElementById('welcome-screen').classList.add('hidden');
        document.querySelector('.search-bar').style.display = 'none';
        document.getElementById('analyzing-screen').classList.remove('hidden');

        fetch('http://localhost:5001/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `user_message=${encodeURIComponent(url)}`
        })
        .then(res => res.json())
        .then(data => {
            document.getElementById('analyzing-screen').classList.add('hidden');
            document.getElementById('results-screen').classList.remove('hidden');
            document.getElementById('youtube-url').value = '';

            // Set video
            const iframe = document.querySelector('#results-screen iframe');
            const videoId = extractYouTubeId(url);
            if (iframe && videoId) iframe.src = `https://www.youtube.com/embed/${videoId}`;

            // Prepare fact checks
            const factCheckList = document.querySelector('.fact-check-list');
            factCheckList.innerHTML = '';

            let verified = 0, disputed = 0, falseCount = 0;
            let summaryText = '';

            const cleanFacts = data.fact_checks.filter(item => item.claim !== "Full Gemini Summary");

            data.fact_checks.forEach(item => {
                if (item.claim === "Full Gemini Summary") {
                    summaryText = item.explanation;
                }
            });

            cleanFacts.forEach(item => {
                let badgeClass = '', icon = '';
                if (item.status === 'verified') {
                    badgeClass = 'verified'; icon = '✅'; verified++;
                } else if (item.status === 'false') {
                    badgeClass = 'false'; icon = '❌'; falseCount++;
                } else if (item.status === 'disputed') {
                    badgeClass = 'disputed'; icon = '⚠️'; disputed++;
                } else {
                    return;
                }

                const div = document.createElement('div');
                div.className = 'fact-check-item';
                div.innerHTML = `
                    <div class="fact-check-status">${icon}</div>
                    <div class="fact-check-content">
                        <span class="fact-check-badge ${badgeClass}">${item.status.toUpperCase()}</span>
                        <blockquote>${item.claim}</blockquote>
                        <p>${item.explanation}</p>
                        <div class="sources">
                            ${item.sources.map(src => `<a href="${src}" class="source-btn" target="_blank">Source</a>`).join('')}
                        </div>
                    </div>
                `;
                factCheckList.appendChild(div);
            });

            // Update stats
            document.querySelector('.stat-number.verified').textContent = verified;
            document.querySelector('.stat-number.false').textContent = falseCount;
            document.querySelector('.stat-number.disputed').textContent = disputed;

            // Set summary in assessment
            const summaryBox = document.querySelector('.assessment p');
            if (summaryBox) {
                summaryBox.textContent = summaryText || "No summary available.";
            }
        })
        .catch(() => {
            document.getElementById('analyzing-screen').classList.add('hidden');
            alert('Analysis failed. Please try again.');
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    showPage('home');

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            const requiredInputs = form.querySelectorAll('input[required]');
            let isValid = true;
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                } else {
                    input.style.borderColor = '#d1d5db';
                }
            });
            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields.');
            }
        });
    });

    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        input.addEventListener('blur', function () {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });

    const buttons = document.querySelectorAll('button, .btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
        });
        button.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
});
