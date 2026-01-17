// PRELOADER & INITIALIZATION
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    
    // Simulate loading time
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = 'auto';
        
        // Initialize animations after preloader
        initializeAnimations();
        initializeButtonEvents();
        initializeGame();
        
        // Show welcome message after loading
        setTimeout(() => {
            showWelcomeMessage();
        }, 500);
    }, 1500);
});

// BERANDA SECTION - BUTTON FUNCTIONALITIES
// Initialize all button events in Beranda
function initializeButtonEvents() {
    // Button "Mulai Belajar"
    const startLearningBtn = document.querySelector('.btn-hero');
    if (startLearningBtn) {
        startLearningBtn.addEventListener('click', function(e) {
            e.preventDefault();
            startLearning();
        });
    }
    
    // Interactive buttons (Halo!, Lompat!, Menari!)
    const interactiveButtons = document.querySelectorAll('.btn-interactive');
    interactiveButtons.forEach(button => {
        button.addEventListener('click', function() {
            const animationType = this.textContent.includes('Halo') ? 'wave' : 
                                 this.textContent.includes('Lompat') ? 'jump' : 'dance';
            playAnimation(animationType);
        });
    });
    
    // Feature items in Beranda
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            const text = this.querySelector('span').textContent;
            const featureMessages = {
                'Materi Edukatif': 'Pelajari tentang paru-paru dengan cara yang menyenangkan! 📚',
                'Game Seru': 'Uji pengetahuanmu dengan game interaktif! 🎮',
                'Sertifikat': 'Dapatkan sertifikat setelah menyelesaikan pembelajaran! 🏆',
                'Asisten AI': 'Tanya apa saja tentang paru-paru pada asisten AI kami! 🤖'
            };
            
            Swal.fire({
                title: text,
                text: featureMessages[text] || 'Fitur menarik untuk belajar!',
                icon: 'info',
                confirmButtonText: 'Mengerti',
                confirmButtonColor: '#36C5F0',
                showCloseButton: true,
                timer: 3000,
                timerProgressBar: true
            });
        });
    });
    
    // Dokter Quro image click
    const doctorImg = document.querySelector('.doctor-img');
    if (doctorImg) {
        doctorImg.style.cursor = 'pointer';
        doctorImg.addEventListener('click', function() {
            showDoctorMessage();
        });
    }
    
    // Speech bubble click
    const speechBubble = document.querySelector('.speech-bubble');
    if (speechBubble) {
        speechBubble.style.cursor = 'pointer';
        speechBubble.addEventListener('click', function() {
            const messages = [
                "Paru-paru sehat, hidup lebih ceria! 😊",
                "Bernapas dalam-dalam itu menyehatkan! 🌬️",
                "Jaga paru-parumu seperti menjaga harta karun! 💎",
                "Setiap napas adalah anugerah! 🙏",
                "Ayo, kita rawat paru-paru bersama! 👫"
            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            
            Swal.fire({
                title: 'Dokter Quro berkata:',
                text: randomMessage,
                icon: 'success',
                confirmButtonText: 'Siap Dok!',
                confirmButtonColor: '#36C5F0',
                timer: 2000,
                timerProgressBar: true
            });
        });
    }
    
    // Initialize download APK button
    initializeDownloadButton();
}

// Dokter Quro Animations with Sound
function playAnimation(type) {
    const doctorImg = document.querySelector('.doctor-img');
    const animationClasses = {
        'wave': 'wave',
        'jump': 'jump', 
        'dance': 'dance'
    };
    
    // Remove existing animation classes
    doctorImg.classList.remove('wave', 'jump', 'dance');
    
    // Add the new animation class
    const animationClass = animationClasses[type];
    if (animationClass) {
        doctorImg.classList.add(animationClass);
    }
    
    // Play sound based on animation type
    playAnimationSound(type);
    
    // Show animation message
    const messages = {
        'wave': {
            title: 'Halo juga! 👋',
            text: 'Senang bertemu denganmu!'
        },
        'jump': {
            title: 'Wah, tinggi sekali! 🦘',
            text: 'Lompatan yang sehat untuk paru-paru!'
        },
        'dance': {
            title: 'Goyang-goyang sehat! 💃',
            text: 'Menari membuat paru-paru lebih kuat!'
        }
    };
    
    const message = messages[type] || { title: 'Hai!', text: 'Ayo bermain!' };
    
    Swal.fire({
        title: message.title,
        text: message.text,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        timerProgressBar: true,
        position: 'top-end'
    });
    
    // Remove the class after animation completes
    setTimeout(() => {
        doctorImg.classList.remove(animationClass);
    }, 1000);
}

// Function to play sounds
function playAnimationSound(type) {
    try {
        // Create audio context if not exists
        if (!window.audioContext) {
            window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const context = window.audioContext;
        
        // Different sound effects for different animations
        let soundType = 'sine';
        let frequency = 440;
        let duration = 0.3;
        
        switch(type) {
            case 'wave':
                // Friendly "hello" sound
                soundType = 'sine';
                frequency = 523.25; // C5
                duration = 0.5;
                break;
            case 'jump':
                // Jump sound with rising pitch
                soundType = 'sawtooth';
                frequency = 261.63; // C4
                duration = 0.4;
                break;
            case 'dance':
                // Fun dance sound
                soundType = 'square';
                frequency = 349.23; // F4
                duration = 0.6;
                break;
        }
        
        // Create oscillator
        const oscillator = context.createOscillator();
        const gainNode = context.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(context.destination);
        
        oscillator.type = soundType;
        oscillator.frequency.setValueAtTime(frequency, context.currentTime);
        
        // Envelope for smooth sound
        gainNode.gain.setValueAtTime(0, context.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, context.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + duration);
        
        oscillator.start(context.currentTime);
        oscillator.stop(context.currentTime + duration);
        
    } catch (error) {
        console.log('Browser tidak mendukung Web Audio API, menggunakan fallback');
        // Fallback: Use simple beep for older browsers
        try {
            const beep = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==');
            beep.volume = 0.3;
            beep.play().catch(e => console.log('Tidak bisa memainkan suara'));
        } catch (e) {
            console.log('Suara tidak tersedia');
        }
    }
}

function showDoctorMessage() {
    const messages = [
        {
            title: "Hai, aku Dokter Quro! 👨‍⚕️",
            text: "Aku di sini untuk membantumu belajar tentang paru-paru!"
        },
        {
            title: "Ingin tahu rahasia paru-paru sehat? 🤫",
            text: "Bernapas dalam-dalam dan olahraga teratur!"
        },
        {
            title: "Paru-paru adalah organ ajaib! ✨",
            text: "Mereka bekerja tanpa henti untuk kita bernapas!"
        }
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    Swal.fire({
        title: randomMessage.title,
        text: randomMessage.text,
        icon: 'info',
        confirmButtonText: 'Keren!',
        confirmButtonColor: '#36C5F0',
        showCloseButton: true
    });
}

function startLearning() {
    // Smooth scroll to materi section
    const materiSection = document.getElementById('materi');
    if (materiSection) {
        materiSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    // Show welcome message
    Swal.fire({
        title: 'Mari Belajar! 📚',
        html: `
            <div class="text-center">
                <p>Yuk, kita mulai petualangan mengenal paru-paru!</p>
                <p><strong>Dokter Quro</strong> akan menemani kamu.</p>
                <div class="mt-3">
                    <i class="bi bi-lungs-fill fs-1 text-primary"></i>
                </div>
            </div>
        `,
        icon: 'success',
        confirmButtonText: 'Ayo Mulai!',
        confirmButtonColor: '#36C5F0',
        showCloseButton: true,
        width: 450,
        timer: 4000,
        timerProgressBar: true
    });
}

function showWelcomeMessage() {
    // Check if this is first visit
    const hasVisited = localStorage.getItem('hasVisitedKenaliParuSehat');
    
    if (!hasVisited) {
        Swal.fire({
            title: 'Selamat Datang di Kenali Paru Sehat! 🎉',
            html: `
                <div class="text-center">
                    <p>Halo, Teman-teman!</p>
                    <p>Aku <strong>Dokter Quro</strong> akan membimbing kalian belajar tentang:</p>
                    <ul class="text-start">
                        <li>Fungsi paru-paru</li>
                        <li>Cara menjaga kesehatan paru-paru</li>
                        <li>Game edukasi seru</li>
                        <li>Tips hidup sehat</li>
                    </ul>
                    <p class="mt-3">Ayo mulai petualangan kita!</p>
                </div>
            `,
            icon: 'info',
            confirmButtonText: 'Mari Belajar!',
            confirmButtonColor: '#36C5F0',
            width: 550,
            allowOutsideClick: false
        });
        
        localStorage.setItem('hasVisitedKenaliParuSehat', 'true');
    }
}

// ANIMATIONS & EFFECTS
function initializeAnimations() {
    // Initialize Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            }
        });
    }, observerOptions);

    // Observe all interactive elements
    document.querySelectorAll('.materi-card, .tip-card, .activity-card, .feature').forEach(element => {
        observer.observe(element);
    });
    
    // Initialize hover effects
    initializeHoverEffects();
}

function initializeHoverEffects() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.materi-card, .tip-card, .activity-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn-materi, .btn-interactive, .btn-hero');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// TOMBOL DOWNLOAD APK BULAT - DENGAN LINK YANG DIPERBAIKI
function initializeDownloadButton() {
    const downloadBtn = document.getElementById('download-apk');
    
    if (downloadBtn) {
        // Show/hide button on scroll
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                downloadBtn.classList.add('show');
            } else {
                downloadBtn.classList.remove('show');
            }
        });

        // Download APK button click
        downloadBtn.addEventListener('click', showDownloadOptions);
        
        // Check if already downloaded
        if (checkIfAPKDownloaded()) {
            downloadBtn.innerHTML = '<i class="bi bi-check-lg"></i>';
            downloadBtn.title = 'APK Sudah Diunduh - Klik untuk unduh ulang';
            downloadBtn.classList.add('downloaded');
        }
    }
}

// Fungsi untuk mengecek apakah APK sudah diunduh sebelumnya
function checkIfAPKDownloaded() {
    return localStorage.getItem('hasDownloadedAPK') === 'true';
}

function showDownloadOptions() {
    const hasDownloaded = checkIfAPKDownloaded();
    
    Swal.fire({
        title: '📱 Unduh Aplikasi Kenali Paru Sehat',
        html: `
            <div class="text-center">
                <p>Pilih versi yang ingin diunduh:</p>
                
                <div class="row mt-4">
                    <div class="col-12 mb-4">
                        <div class="card text-center p-3 border-primary">
                            <i class="bi bi-android2 fs-1" style="color: #FF8C00"></i>
                            <h5 class="mt-2">Android APK</h5>
                            <p class="small">Versi 1.0 (15 MB)</p>
                            ${hasDownloaded ? 
                                '<div class="alert alert-success small py-1 mb-2">✓ Sudah pernah diunduh</div>' : 
                                ''
                            }
                            <button class="btn btn-success w-100" onclick="downloadAPK('android')">
                                <i class="bi bi-download"></i> Unduh APK
                            </button>
                        </div>
                    </div>
                    <div class="col-12">
                        <div class="card text-center p-3">
                            <i class="bi bi-phone fs-1 text-primary"></i>
                            <h5 class="mt-2">Versi iOS</h5>
                            <p class="small">Coming Soon</p>
                            <button class="btn btn-secondary w-100" disabled>
                                <i class="bi bi-clock"></i> Segera Hadir
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="mt-4">
                    <p class="small text-muted mb-2">
                        <i class="bi bi-shield-check"></i>
                        Aplikasi ini aman dan gratis untuk anak-anak
                    </p>
                    <p class="small text-muted">
                        <i class="bi bi-info-circle"></i>
                        Diuji pada Android 8.0+ (Oreo)
                    </p>
                </div>
                
                <div class="mt-3">
                    <button class="btn btn-sm btn-outline-primary" onclick="showInstallationGuide()">
                        <i class="bi bi-question-circle"></i> Panduan Instalasi
                    </button>
                </div>
            </div>
        `,
        showConfirmButton: false,
        showCloseButton: true,
        width: 500
    });
}

function downloadAPK(type) {
    if (type === 'android') {
        // LINK GOOGLE DRIVE YANG DIPERBAIKI - GANTI DENGAN LINK ANDA
        const apkUrl = 'https://drive.google.com/drive/folders/1Nbe1ChU2VXOawAq_M_WzwJVshHneTOLl?usp=sharing';
        
        // Alternatif jika link di atas tidak bekerja:
        // const apkUrl = 'https://drive.google.com/file/d/1Nbe1ChU2VXOawAq_M_WzwJVshHneTOLl/view?usp=sharing';
        
        // Tampilkan konfirmasi download
        Swal.fire({
            title: 'Download APK Android',
            html: `
                <div class="text-center">
                    <p><strong>Kenali Paru Sehat v1.0</strong></p>
                    <p class="small">Ukuran: ~15 MB</p>
                    <div class="mt-3">
                        <i class="bi bi-android2 fs-1" style="color: #FF8C00"></i>
                    </div>
                    <div class="mt-3">
                        <p class="small text-muted">Aplikasi aman untuk anak-anak</p>
                    </div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: 'Download Sekarang',
            cancelButtonText: 'Nanti Saja',
            confirmButtonColor: '#FF8C00',
            width: 400
        }).then((result) => {
            if (result.isConfirmed) {
                // Tampilkan progress
                Swal.fire({
                    title: 'Mengunduh...',
                    html: `
                        <div class="text-center">
                            <div class="spinner-border" style="color: #FF8C00; margin-bottom: 15px;" role="status">
                                <span class="visually-hidden">Loading...</span>
                            </div>
                            <p>Menyiapkan file APK...</p>
                            <div class="progress mt-3" style="height: 20px;">
                                <div class="progress-bar" 
                                     style="width: 100%; background-color: #FF8C00;"
                                     role="progressbar" 
                                     aria-valuenow="100" 
                                     aria-valuemin="0" 
                                     aria-valuemax="100"></div>
                            </div>
                        </div>
                    `,
                    showConfirmButton: false,
                    allowOutsideClick: false,
                    timer: 2000
                }).then(() => {
                    // Simpan status download
                    localStorage.setItem('hasDownloadedAPK', 'true');
                    
                    // Update tombol download
                    const downloadBtn = document.getElementById('download-apk');
                    if (downloadBtn) {
                        downloadBtn.innerHTML = '<i class="bi bi-check-lg"></i>';
                        downloadBtn.title = 'APK Sudah Diunduh - Klik untuk unduh ulang';
                        downloadBtn.classList.add('downloaded');
                    }
                    
                    // Buka link download di tab baru
                    window.open(apkUrl, '_blank');
                    
                    // Tampilkan petunjuk instalasi setelah delay
                    setTimeout(() => {
                        showInstallationGuide();
                    }, 1000);
                });
            }
        });
    }
}

function showInstallationGuide() {
    Swal.fire({
        title: '📖 Panduan Instalasi APK',
        html: `
            <div class="text-start">
                <h6>Langkah-langkah Instalasi:</h6>
                <ol class="small">
                    <li class="mb-2">
                        <strong>Download APK:</strong><br>
                        Klik tombol "Unduh APK" untuk mendapatkan file instalasi
                    </li>
                    <li class="mb-2">
                        <strong>Izinkan Sumber Tidak Dikenal:</strong><br>
                        Buka <strong>Settings → Security/Privacy</strong><br>
                        Aktifkan <strong>"Unknown Sources"</strong> atau <strong>"Install unknown apps"</strong>
                    </li>
                    <li class="mb-2">
                        <strong>Cari File APK:</strong><br>
                        Buka <strong>File Manager → Downloads</strong><br>
                        Cari file <strong>Kenali_Paru_Sehat.apk</strong>
                    </li>
                    <li class="mb-2">
                        <strong>Instal Aplikasi:</strong><br>
                        Ketuk file APK → Pilih <strong>"Install"</strong><br>
                        Tunggu proses instalasi selesai
                    </li>
                    <li class="mb-2">
                        <strong>Buka Aplikasi:</strong><br>
                        Setelah selesai, pilih <strong>"Open"</strong><br>
                        Atau cari ikon aplikasi di homescreen
                    </li>
                </ol>
                
                <div class="alert alert-warning mt-3">
                    <i class="bi bi-exclamation-triangle"></i>
                    <small>Pastikan memilih "Tetap Install" jika ada peringatan keamanan</small>
                </div>
                
                <div class="alert alert-info mt-2">
                    <i class="bi bi-phone"></i>
                    <small>Untuk masalah instalasi, hubungi: 0813-5725-4645</small>
                </div>
            </div>
        `,
        confirmButtonText: 'Mengerti',
        confirmButtonColor: '#36C5F0',
        width: 500,
        showCloseButton: true
    });
}

// TIPS SECTION FUNCTIONS
function showTipsReward() {
    const rewards = [
        "Luar biasa! Paru-parumu pasti sangat sehat! 🏆",
        "Hebat! Kamu sudah menjadi ahli kesehatan paru-paru! 👍",
        "Keren! Kebiasaan sehatmu patut dicontoh! 🌟"
    ];
    
    const randomReward = rewards[Math.floor(Math.random() * rewards.length)];
    
    Swal.fire({
        title: 'Sempurna! 🎊',
        html: `
            <div class="text-center">
                <p>${randomReward}</p>
                <div class="mt-3">
                    <i class="bi bi-trophy-fill fs-1 text-warning"></i>
                </div>
                <p class="mt-3 small">Terus pertahankan kebiasaan baikmu!</p>
            </div>
        `,
        icon: 'success',
        confirmButtonText: 'Terima Kasih!',
        confirmButtonColor: '#4ECDC4',
        showCloseButton: true,
        width: 450
    });
}

function showTipsReminder() {
    const tips = [
        {
            title: 'Ingat Tips Sehat! 📝',
            list: ['Minum 8 gelas air sehari', 'Makan 5 porsi buah/sayur', 'Olahraga 30 menit']
        },
        {
            title: 'Jangan Lupa! ⏰', 
            list: ['Cuci tangan dengan sabun', 'Tidur cukup 8-10 jam', 'Hindari asap rokok']
        }
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    
    Swal.fire({
        title: randomTip.title,
        html: `
            <div class="text-start">
                <p>Yuk lakukan ini hari ini:</p>
                <ul>
                    ${randomTip.list.map(item => `<li>${item}</li>`).join('')}
                </ul>
                <p class="mt-3 text-muted small">Setiap langkah kecil membuat perbedaan besar!</p>
            </div>
        `,
        icon: 'info',
        confirmButtonText: 'Siap Dok!',
        confirmButtonColor: '#36C5F0',
        showCloseButton: true,
        width: 450
    });
}

// Direct WhatsApp opening for Dokter Quro and Perawat Lulu
function openWhatsApp(person, phoneNumber) {
    const defaultMessage = `Halo ${person}, saya ingin berkonsultasi tentang kesehatan paru-paru dari website Kenali Paru Sehat.`;
    
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    
    Swal.fire({
        title: 'Membuka WhatsApp...',
        html: `
            <div class="text-center">
                <p>Mengarahkan ke chat dengan:</p>
                <p class="fw-bold">${person}</p>
                <p class="small">📞 ${formatPhoneNumber(phoneNumber)}</p>
                <div class="mt-3">
                    <i class="bi bi-whatsapp fs-1 text-success"></i>
                </div>
            </div>
        `,
        icon: 'info',
        timer: 2000,
        showConfirmButton: false,
        timerProgressBar: true,
        allowOutsideClick: false
    }).then(() => {
        window.open(url, '_blank');
    });
}

// Helper function to format phone number
function formatPhoneNumber(phone) {
    // Format: 0813-5725-4645
    if (phone.length === 12) {
        return `${phone.substring(0, 4)}-${phone.substring(4, 8)}-${phone.substring(8)}`;
    }
    return phone;
}

// AI CHAT INTERFACE
function chatWithAI() {
    Swal.fire({
        title: '🤖 Robot Bibo - Asisten AI',
        html: `
            <div class="text-start">
                <div class="ai-avatar mb-3 text-center">
                    <i class="bi bi-robot fs-1 text-primary"></i>
                    <p class="mt-2"><strong>Robot Bibo</strong><br><small>Asisten AI Kesehatan Paru-Paru</small></p>
                </div>
                
                <div class="ai-intro mb-4">
                    <div class="ai-bubble p-3 bg-light rounded">
                        <p class="mb-2"><strong>Halo! Aku Robot Bibo 🤖</strong></p>
                        <p class="mb-0">Aku siap membantu menjawab pertanyaanmu tentang paru-paru dan kesehatan pernapasan!</p>
                    </div>
                </div>
                
                <div class="mb-4">
                    <label for="ai-question" class="form-label fw-bold">Tulis pertanyaanmu:</label>
                    <textarea id="ai-question" class="form-control" rows="3" placeholder="Contoh: Bagaimana cara bernapas yang benar? Apa itu bronkopneumonia?"></textarea>
                </div>
                
                <div class="quick-questions mb-4">
                    <p class="small fw-bold mb-2">Pertanyaan cepat:</p>
                    <div class="d-flex flex-wrap gap-2">
                        <button class="btn btn-sm btn-outline-primary" onclick="askAIQuickQuestion('fungsi paru-paru')">
                            Fungsi paru-paru?
                        </button>
                        <button class="btn btn-sm btn-outline-primary" onclick="askAIQuickQuestion('cara menjaga paru-paru')">
                            Cara menjaga?
                        </button>
                        <button class="btn btn-sm btn-outline-primary" onclick="askAIQuickQuestion('makanan sehat')">
                            Makanan sehat?
                        </button>
                    </div>
                </div>
                
                <div class="d-grid gap-2">
                    <button class="btn btn-primary" onclick="submitAIQuestion()">
                        <i class="bi bi-send"></i> Tanyakan pada Bibo
                    </button>
                </div>
            </div>
        `,
        showCloseButton: true,
        showConfirmButton: false,
        width: '450px',
        customClass: {
            popup: 'ai-chat-popup'
        }
    });
}

function askAIQuickQuestion(questionType) {
    const questions = {
        'fungsi paru-paru': 'Apa fungsi utama paru-paru?',
        'cara menjaga paru-paru': 'Bagaimana cara menjaga kesehatan paru-paru?',
        'makanan sehat': 'Makanan apa yang baik untuk paru-paru?'
    };
    
    const question = questions[questionType];
    const textarea = document.getElementById('ai-question');
    if (textarea && question) {
        textarea.value = question;
    }
}

function submitAIQuestion() {
    const question = document.getElementById('ai-question')?.value.trim();
    
    if (!question) {
        Swal.fire({
            title: 'Pertanyaan Kosong',
            text: 'Silakan tulis pertanyaan terlebih dahulu.',
            icon: 'warning',
            confirmButtonText: 'OK'
        });
        return;
    }
    
    // Show loading
    Swal.fire({
        title: 'Bibo sedang berpikir...',
        html: '<div class="text-center"><i class="bi bi-robot fs-1 text-primary"></i><p class="mt-2">Mencari jawaban terbaik...</p></div>',
        showConfirmButton: false,
        allowOutsideClick: false,
        timer: 1500
    });
    
    setTimeout(() => {
        const answer = generateAIResponse(question);
        
        Swal.fire({
            title: '🤖 Jawaban Robot Bibo',
            html: `
                <div class="ai-answer">
                    <div class="mb-3">
                        <p class="fw-bold text-primary">Q: ${question}</p>
                    </div>
                    <div class="ai-response p-3 bg-light rounded">
                        ${answer}
                    </div>
                    <div class="mt-4">
                        <button class="btn btn-sm btn-outline-primary w-100" onclick="chatWithAI()">
                            <i class="bi bi-arrow-left"></i> Tanya Lagi
                        </button>
                    </div>
                </div>
            `,
            showConfirmButton: false,
            width: '500px',
            customClass: {
                popup: 'ai-response-popup'
            }
        });
    }, 1500);
}

// AI Response Generator
function generateAIResponse(question) {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('fungsi') || lowerQuestion.includes('kerja') || lowerQuestion.includes('manfaat')) {
        return `
            <h6>🫁 Fungsi Utama Paru-Paru:</h6>
            <ul>
                <li><strong>Pertukaran Gas:</strong> Menghirup oksigen (O₂), mengeluarkan karbon dioksida (CO₂)</li>
                <li><strong>Penyaringan Udara:</strong> Menyaring debu, kuman, dan partikel berbahaya</li>
                <li><strong>Sistem Imun:</strong> Mengandung sel-sel imun yang melawan infeksi</li>
            </ul>
        `;
    } 
    else if (lowerQuestion.includes('jaga') || lowerQuestion.includes('sehat') || lowerQuestion.includes('rawat')) {
        return `
            <h6>🏃‍♂️ Cara Menjaga Paru-Paru Sehat:</h6>
            <ol>
                <li><strong>Jangan Merokok:</strong> Hindari asap rokok dan vape</li>
                <li><strong>Olahraga Teratur:</strong> 30 menit sehari, 5 kali seminggu</li>
                <li><strong>Makan Bergizi:</strong> Buah, sayur, ikan, kacang-kacangan</li>
                <li><strong>Minum Air Cukup:</strong> 8 gelas per hari</li>
            </ol>
        `;
    } 
    else if (lowerQuestion.includes('makanan') || lowerQuestion.includes('makan') || lowerQuestion.includes('minuman')) {
        return `
            <h6>🍎 Makanan & Minuman untuk Paru-Paru:</h6>
            <ul>
                <li><strong>Apel:</strong> Antioksidan quercetin melindungi paru-paru</li>
                <li><strong>Brokoli:</strong> Sulforaphane mengurangi risiko kanker paru</li>
                <li><strong>Wortel:</strong> Vitamin A memperkuat membran paru</li>
                <li><strong>Air Putih:</strong> Melembabkan saluran pernapasan</li>
            </ul>
        `;
    }
    else if (lowerQuestion.includes('bronkopneumonia') || lowerQuestion.includes('pneumonia')) {
        return `
            <h6>🦠 Bronkopneumonia:</h6>
            <p><strong>Apa itu?</strong> Infeksi pada saluran pernapasan yang menyebabkan peradangan.</p>
            
            <h6 class="mt-3">Gejala:</h6>
            <ul>
                <li>Batuk terus-menerus</li>
                <li>Demam tinggi</li>
                <li>Sesak napas</li>
                <li>Nyeri dada</li>
            </ul>
        `;
    }
    else {
        return `
            <h6>🤔 Pertanyaanmu menarik!</h6>
            <p>Maaf, aku belum bisa menjawab pertanyaan spesifik itu dengan detail.</p>
            <p>Tapi aku bisa bantu dengan topik seperti:</p>
            <ul>
                <li>Fungsi paru-paru</li>
                <li>Cara menjaga kesehatan paru-paru</li>
                <li>Makanan untuk paru-paru sehat</li>
                <li>Penyakit pernapasan</li>
            </ul>
        `;
    }
}

// SOCIAL MEDIA & SHARING
function trackSocialClick(platform) {
    console.log(`Social media clicked: ${platform}`);
    
    Swal.fire({
        title: 'Membuka...',
        text: `Mengarahkan ke ${platform}`,
        icon: 'info',
        timer: 1500,
        showConfirmButton: false,
        timerProgressBar: true
    });
}

// NAVIGATION & SCROLLING
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Navbar active state
    const navLinks = document.querySelectorAll('.nav-link');
    
    function setActiveLink() {
        let fromTop = window.scrollY + 100;
        
        navLinks.forEach(link => {
            let section = document.querySelector(link.hash);
            
            if (section) {
                if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', setActiveLink);
    setActiveLink();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// GAME EDUKASI - GAME LOGIC
let gameData = {
    currentQuestion: 0,
    correctAnswers: 0,
    timer: null,
    timeLeft: 60,
    selectedAnswer: null,
    gameStarted: false
};

// Game Questions Database
const gameQuestions = [
    {
        question: "Apa fungsi utama paru-paru?",
        options: [
            "Mencerna makanan",
            "Memompa darah ke seluruh tubuh", 
            "Bernapas (menukar oksigen dan karbon dioksida)",
            "Mengatur suhu tubuh"
        ],
        answer: 2,
        hint: "Paru-paru membantu kita menghirup udara segar!",
        explanation: "Paru-paru adalah organ pernapasan yang menukar oksigen dari udara dengan karbon dioksida dari darah."
    },
    {
        question: "Berapa kali rata-rata kita bernapas dalam sehari?",
        options: [
            "1.000 kali",
            "5.000 kali",
            "10.000 kali", 
            "20.000 kali"
        ],
        answer: 3,
        hint: "Jumlahnya sangat banyak, sekitar puluhan ribu!",
        explanation: "Orang dewasa bernapas sekitar 20.000 kali sehari."
    },
    {
        question: "Apa yang harus dilakukan untuk menjaga paru-paru sehat?",
        options: [
            "Merokok setiap hari",
            "Tidak pernah berolahraga",
            "Makan banyak buah dan sayur",
            "Tidur terlalu malam"
        ],
        answer: 2,
        hint: "Buah dan sayur mengandung vitamin yang baik!",
        explanation: "Makanan sehat seperti buah dan sayur mengandung antioksidan yang melindungi paru-paru."
    },
    {
        question: "Apa nama penyakit infeksi pada paru-paru?",
        options: [
            "Demam berdarah",
            "Bronkopneumonia",
            "Diabetes melitus",
            "Hipertensi"
        ],
        answer: 1,
        hint: "Dimulai dengan huruf B...",
        explanation: "Bronkopneumonia adalah infeksi pada saluran pernapasan."
    },
    {
        question: "Apa warna paru-paru yang sehat?",
        options: [
            "Hitam karena polusi",
            "Biru seperti langit",
            "Merah muda segar",
            "Kuning pucat"
        ],
        answer: 2,
        hint: "Warna yang cerah dan segar!",
        explanation: "Paru-paru sehat berwarna merah muda karena banyak pembuluh darah."
    },
    {
        question: "Berapa gelas air yang sebaiknya diminum setiap hari?",
        options: [
            "2 gelas saja",
            "4 gelas cukup",
            "8 gelas ideal",
            "12 gelas lebih baik"
        ],
        answer: 2,
        hint: "Jumlahnya genap, lebih dari 5!",
        explanation: "Minum 8 gelas air (2 liter) sehari membantu menjaga kelembaban paru-paru."
    },
    {
        question: "Apa yang harus dihindari untuk kesehatan paru-paru?",
        options: [
            "Olahraga teratur",
            "Asap rokok dan polusi",
            "Buah-buahan segar",
            "Udara segar pagi hari"
        ],
        answer: 1,
        hint: "Asap ini sangat berbahaya!",
        explanation: "Asap rokok mengandung bahan kimia berbahaya untuk paru-paru."
    }
];

// Initialize Game
function initializeGame() {
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const hintBtn = document.getElementById('hint-btn');
    const restartBtn = document.getElementById('restart-btn');
    const certificateBtn = document.getElementById('certificate-btn');
    const shareBtn = document.getElementById('share-btn');
    
    if (startBtn) startBtn.addEventListener('click', startGame);
    if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
    if (hintBtn) hintBtn.addEventListener('click', showHint);
    if (restartBtn) restartBtn.addEventListener('click', restartGame);
    if (certificateBtn) certificateBtn.addEventListener('click', showCertificate);
    if (shareBtn) shareBtn.addEventListener('click', shareScore);
}

function startGame() {
    gameData = {
        currentQuestion: 0,
        correctAnswers: 0,
        timer: null,
        timeLeft: 60,
        selectedAnswer: null,
        gameStarted: true
    };
    
    document.getElementById('game-start').classList.remove('active');
    document.getElementById('game-quiz').classList.add('active');
    
    updateGameStats();
    loadQuestion();
    startTimer();
}

function loadQuestion() {
    const question = gameQuestions[gameData.currentQuestion];
    
    document.getElementById('question-text').textContent = question.question;
    
    const optionsGrid = document.querySelector('.options-grid');
    optionsGrid.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.innerHTML = `
            <div class="option-letter">${String.fromCharCode(65 + index)}</div>
            <span>${option}</span>
        `;
        
        optionBtn.addEventListener('click', () => selectAnswer(index));
        optionsGrid.appendChild(optionBtn);
    });
    
    document.getElementById('current-question').textContent = gameData.currentQuestion + 1;
    document.getElementById('next-btn').disabled = true;
    gameData.selectedAnswer = null;
}

function selectAnswer(selectedIndex) {
    const question = gameQuestions[gameData.currentQuestion];
    const optionButtons = document.querySelectorAll('.option-btn');
    
    optionButtons.forEach(btn => {
        btn.style.pointerEvents = 'none';
        btn.classList.remove('selected');
    });
    
    optionButtons[selectedIndex].classList.add('selected');
    gameData.selectedAnswer = selectedIndex;
    
    if (selectedIndex === question.answer) {
        optionButtons[selectedIndex].classList.add('correct');
        gameData.correctAnswers++;
        
        showAnswerFeedback(true, question.explanation);
    } else {
        optionButtons[selectedIndex].classList.add('incorrect');
        optionButtons[question.answer].classList.add('correct');
        
        showAnswerFeedback(false, question.explanation);
    }
    
    document.getElementById('next-btn').disabled = false;
    
    // Auto-proceed to next question after 3 seconds
    setTimeout(() => {
        if (gameData.currentQuestion < gameQuestions.length - 1) {
            nextQuestion();
        } else {
            endGame();
        }
    }, 3000);
}

function showAnswerFeedback(isCorrect, explanation) {
    const messages = {
        correct: [
            "Hebat! Jawaban benar! 🎉",
            "Tepat sekali! Kamu paham! 👍", 
        ],
        wrong: [
            "Hampir benar! Pelajari lagi ya! 💪",
            "Jawaban yang benar adalah: " + explanation,
        ]
    };
    
    const type = isCorrect ? 'correct' : 'wrong';
    const randomMessage = messages[type][Math.floor(Math.random() * messages[type].length)];
    
    Swal.fire({
        title: isCorrect ? '✅ Benar!' : '❌ Perbaikan',
        html: `
            <div class="text-center">
                <p class="fw-bold">${randomMessage}</p>
                <div class="mt-3 p-3 bg-light rounded">
                    <p class="mb-0"><strong>Penjelasan:</strong> ${explanation}</p>
                </div>
                <p class="mt-3 small text-muted">Jawaban benar: ${gameData.correctAnswers}/7</p>
            </div>
        `,
        icon: isCorrect ? 'success' : 'info',
        timer: 2500,
        showConfirmButton: false,
        timerProgressBar: true
    });
}

function showHint() {
    const question = gameQuestions[gameData.currentQuestion];
    
    Swal.fire({
        title: '💡 Petunjuk',
        text: question.hint,
        icon: 'info',
        confirmButtonText: 'Mengerti',
        confirmButtonColor: '#36C5F0',
        timer: 3000,
        timerProgressBar: true
    });
}

function nextQuestion() {
    gameData.currentQuestion++;
    
    if (gameData.currentQuestion < gameQuestions.length) {
        loadQuestion();
        
        const optionButtons = document.querySelectorAll('.option-btn');
        optionButtons.forEach(btn => {
            btn.style.pointerEvents = 'auto';
            btn.classList.remove('correct', 'incorrect', 'selected');
        });
        
        document.getElementById('next-btn').disabled = true;
    } else {
        endGame();
    }
}

function startTimer() {
    clearInterval(gameData.timer);
    gameData.timeLeft = 60;
    
    const timerElement = document.getElementById('timer');
    if (timerElement) {
        timerElement.textContent = gameData.timeLeft;
        timerElement.style.color = '#36C5F0';
    }
    
    gameData.timer = setInterval(() => {
        gameData.timeLeft--;
        
        if (timerElement) {
            timerElement.textContent = gameData.timeLeft;
            
            if (gameData.timeLeft <= 10) {
                timerElement.style.color = '#FF6B6B';
            } else if (gameData.timeLeft <= 30) {
                timerElement.style.color = '#FFB347';
            }
        }
        
        if (gameData.timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function updateGameStats() {
    document.getElementById('current-question').textContent = gameData.currentQuestion + 1;
    document.getElementById('timer').textContent = gameData.timeLeft;
}

function endGame() {
    clearInterval(gameData.timer);
    gameData.gameStarted = false;
    
    document.getElementById('game-quiz').classList.remove('active');
    document.getElementById('game-result').classList.add('active');
    
    document.getElementById('final-score').textContent = gameData.correctAnswers;
    
    let message = '';
    let messageClass = '';
    let icon = '';
    
    if (gameData.correctAnswers >= 7) {
        message = 'LUAR BIASA! 🏆 Kamu benar-benar ahli paru-paru!';
        messageClass = 'excellent';
        icon = '🥇';
    } else if (gameData.correctAnswers >= 5) {
        message = 'BAGUS SEKALI! 👍 Pengetahuanmu tentang paru-paru sudah baik!';
        messageClass = 'good';
        icon = '🥈';
    } else if (gameData.correctAnswers >= 3) {
        message = 'CUKUP BAIK! 📚 Terus belajar ya, kamu pasti bisa lebih baik!';
        messageClass = 'average';
        icon = '🥉';
    } else {
        message = 'AYO COBA LAGI! 💪 Belajar lagi dan kamu pasti bisa menguasainya!';
        messageClass = 'poor';
        icon = '🎯';
    }
    
    const scoreMessage = document.getElementById('score-message');
    if (scoreMessage) {
        scoreMessage.textContent = `${icon} ${message}`;
        scoreMessage.className = `score-message ${messageClass}`;
    }
}

function restartGame() {
    document.getElementById('game-result').classList.remove('active');
    document.getElementById('game-start').classList.add('active');
}

function showCertificate() {
    Swal.fire({
        title: '🎓 Buat Sertifikat',
        html: `
            <div class="text-center">
                <p>Masukkan namamu untuk sertifikat:</p>
                <input type="text" id="player-name" class="form-control" placeholder="Nama Kamu" value="Anak Sehat">
                <p class="mt-3 small text-muted">Sertifikat akan dibuat dengan nilai: ${gameData.correctAnswers}/7</p>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: 'Buat Sertifikat',
        cancelButtonText: 'Batal',
        confirmButtonColor: '#36C5F0',
        preConfirm: () => {
            const name = document.getElementById('player-name').value.trim();
            if (!name) {
                Swal.showValidationMessage('Silakan masukkan nama');
                return false;
            }
            return name;
        }
    }).then((result) => {
        if (result.isConfirmed) {
            generateCertificate(result.value, gameData.correctAnswers);
        }
    });
}

function generateCertificate(name, score) {
    const date = new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const grade = score >= 7 ? 'Sangat Memuaskan' :
                  score >= 5 ? 'Memuaskan' :
                  score >= 3 ? 'Cukup' : 'Perlu Belajar Lagi';
    
    Swal.fire({
        title: 'SERTIFIKAT PENGETAHUAN PARU SEHAT',
        html: `
            <div class="certificate border border-3 border-primary p-3 text-center bg-white">
                <div class="mb-3">
                    <i class="bi bi-award-fill fs-1 text-warning"></i>
                    <h3 class="text-primary mt-2">SERTIFIKAT PENGETAHUAN</h3>
                    <h4 class="text-success">PARU SEHAT</h4>
                </div>
                
                <div class="my-3">
                    <p class="mb-1">Diberikan kepada:</p>
                    <h4 class="text-success fw-bold">${name}</h4>
                </div>
                
                <div class="my-3">
                    <p>Atas keberhasilan menyelesaikan</p>
                    <p class="fw-bold">"TANTANGAN PARU SEHAT"</p>
                    <p>dengan pencapaian:</p>
                    <h1 class="display-6 text-primary">${score}<span class="fs-5">/7</span></h1>
                    <p class="fw-bold">${grade}</p>
                </div>
                
                <div class="row mt-3">
                    <div class="col-6">
                        <p>Tanggal</p>
                        <p class="fw-bold">${date}</p>
                    </div>
                    <div class="col-6">
                        <p>Dokter Quro</p>
                        <p class="fw-bold">Kenali Paru Sehat</p>
                    </div>
                </div>
            </div>
        `,
        showConfirmButton: false,
        showCloseButton: true,
        width: '500px'
    });
}

function shareScore() {
    const shareText = `Saya baru saja mendapatkan ${gameData.correctAnswers}/7 jawaban benar di Tantangan Paru Sehat! Coba tantangan ini juga di ${window.location.href}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Hasil Tantangan Paru Sehat',
            text: shareText,
            url: window.location.href
        });
    } else {
        Swal.fire({
            title: 'Bagikan Hasilmu',
            html: `
                <div class="text-center">
                    <p>Salin teks di bawah untuk membagikan:</p>
                    <div class="input-group mb-3">
                        <input type="text" id="share-text" class="form-control" value="${shareText}" readonly>
                        <button class="btn btn-primary" onclick="copyShareText()">
                            <i class="bi bi-copy"></i>
                        </button>
                    </div>
                    <p class="small text-muted">Teks telah disalin ke clipboard!</p>
                </div>
            `,
            showConfirmButton: false,
            showCloseButton: true
        });
        
        copyToClipboard(shareText);
    }
}

function copyShareText() {
    const shareText = document.getElementById('share-text').value;
    copyToClipboard(shareText);
    
    Swal.fire({
        title: '✅ Tersalin!',
        text: 'Teks berhasil disalin ke clipboard.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false
    });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        Swal.fire({
            title: '✅ Tersalin!',
            text: 'Teks berhasil disalin ke clipboard.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
        });
    });
}

// INITIALIZE EVERYTHING
document.addEventListener('DOMContentLoaded', function() {
    console.log('Kenali Paru Sehat initialized! 🚀');
    
    // Set current year
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Initialize all components
    initializeButtonEvents();
    initializeAnimations();
    initializeGame();
});

// EXPORT FUNCTIONS FOR GLOBAL USE
window.playAnimation = playAnimation;
window.startLearning = startLearning;
window.showTipsReward = showTipsReward;
window.showTipsReminder = showTipsReminder;
window.openWhatsApp = openWhatsApp;
window.chatWithAI = chatWithAI;
window.askAIQuickQuestion = askAIQuickQuestion;
window.submitAIQuestion = submitAIQuestion;
window.trackSocialClick = trackSocialClick;
window.showDownloadOptions = showDownloadOptions;
window.downloadAPK = downloadAPK;
window.showInstallationGuide = showInstallationGuide;