export const legacyMarkup = `
<header class="nextgen-topbar" id="topbar">
<div class="brand-block">
<span class="brand-location">Karachi / Pakistan · They Deserve Forever Love</span>
<a aria-label="FurEver Care Home" class="brand" href="#home" onclick="navigateToHome();return false;">
<span class="brand-mark"><i class="bi bi-heart-pulse-fill"></i></span>
<span>FurEver <b>Care</b></span>
</a>
</div>
<!-- Floating Frosted Glass Capsule Bar -->
<div class="nav-capsule-island">
<nav aria-label="Primary Navigation" class="capsule-nav d-none d-lg-flex">
<a class="capsule-link" href="#homeAboutSection" onclick="scrollToSection('homeAboutSection')"><i class="bi bi-info-circle me-1 text-primary"></i>About</a>
<a class="capsule-link" href="#homeDoctorsSection" onclick="scrollToSection('homeDoctorsSection')"><i class="bi bi-heart-pulse me-1 text-primary"></i>Doctors</a>
<a class="capsule-link" href="#homeLocationsSection" onclick="scrollToSection('homeLocationsSection')"><i class="bi bi-geo-alt me-1 text-primary"></i>Directory</a>
<a class="capsule-link" href="#homeVideosSection" onclick="scrollToSection('homeVideosSection')"><i class="bi bi-play-circle me-1 text-primary"></i>Guides</a>
<a class="capsule-link" href="#homeFeedbackSection" onclick="scrollToSection('homeFeedbackSection')"><i class="bi bi-chat-heart me-1 text-primary"></i>Feedback</a>
</nav>
<div class="capsule-divider d-none d-lg-block"></div>
<!-- Action Tools inside Capsule -->
<div class="capsule-actions">
<span class="user-greeting d-none" id="userGreeting"></span>
<button aria-label="Demo Cart" class="capsule-btn" id="cartBtn" onclick="viewCartToast()" title="Demo Cart">
<i class="bi bi-bag-heart"></i>
<span class="capsule-badge" id="cartCountBadge">0</span>
</button>
<button class="capsule-btn d-none d-md-inline-flex" id="clockBtn" title="Karachi Local Time" aria-label="Karachi Local Time">
<i class="bi bi-clock"></i>
<span id="clock">--:--:--</span>
</button>
<button class="capsule-btn capsule-btn-accent d-none" id="portalBtn" onclick="openPortalDirectly()" title="Go to My Portal" aria-label="Go to My Portal">
<i class="bi bi-grid-fill"></i>
</button>
<button class="capsule-btn capsule-btn-primary" id="logoutBtn" title="Personalize / Switch User" aria-label="Personalize / Switch User">
<i class="bi bi-person-gear" id="logoutBtnIcon"></i>
</button>
<!-- Mobile Toggle Button -->
<button aria-label="Toggle navigation menu" class="capsule-btn d-lg-none" id="capsuleMenuToggle" onclick="toggleMobileCapsule()" title="Menu">
<i class="bi bi-list fs-5"></i>
</button>
</div>
</div>
<!-- Mobile Dropdown Drawer -->
<div class="mobile-capsule-dropdown" id="mobileCapsuleDropdown">
<a class="mobile-capsule-link" href="#homeAboutSection" onclick="scrollToSection('homeAboutSection');closeMobileCapsule();"><i class="bi bi-info-circle me-2 text-primary"></i>About Us</a>
<a class="mobile-capsule-link" href="#homeDoctorsSection" onclick="scrollToSection('homeDoctorsSection');closeMobileCapsule();"><i class="bi bi-calendar-heart me-2 text-primary"></i>Doctors &amp; Booking</a>
<a class="mobile-capsule-link" href="#homeLocationsSection" onclick="scrollToSection('homeLocationsSection');closeMobileCapsule();"><i class="bi bi-geo-alt me-2 text-primary"></i>Local Care Finder</a>
<a class="mobile-capsule-link" href="#homeVideosSection" onclick="scrollToSection('homeVideosSection');closeMobileCapsule();"><i class="bi bi-play-circle me-2 text-primary"></i>Video Guides</a>
<a class="mobile-capsule-link" href="#homeFeedbackSection" onclick="scrollToSection('homeFeedbackSection');closeMobileCapsule();"><i class="bi bi-chat-heart me-2 text-primary"></i>Feedback &amp; Reviews</a>
<div class="mobile-capsule-footer pt-3 mt-2 border-top d-flex justify-content-between align-items-center">
<span class="small text-muted"><i class="bi bi-heart-fill text-primary me-1"></i> FurEver Care · They Deserve Forever Love</span>
<button class="btn btn-sm btn-primary" onclick="openPortalDirectly();closeMobileCapsule();">Open Portal</button>
</div>
</div>
</header>
<main>
<!-- HOME / PUBLIC LANDING PAGE -->
<section class="app-page active-page" id="home">
<!-- HERO (Pure White Rabbit Mascot with Smooth Animation) -->
<div class="hero" id="heroSection">
<div aria-hidden="true" class="hero-aurora"></div>
<div class="floating icon-float p1"><i class="bi bi-heart-fill"></i></div>
<div class="floating icon-float p2"><i class="bi bi-suit-heart-fill"></i></div>
<div class="floating icon-float p3"><i class="bi bi-stars"></i></div>
<div class="container">
<div class="row align-items-center g-4 min-vh-75">
<div class="col-lg-7">
<span class="eyebrow hero-in" style="--d:0s"><i class="bi bi-stars me-1 text-primary"></i>YOUR COMPLETE PET CARE COMPANION</span>
<h1 class="hero-in" style="--d:.08s">They deserve <span>forever love.</span></h1>
<p class="hero-text hero-in" style="--d:.16s">Care, guidance, products, adoption and veterinary resources—all in one warm and friendly place.</p>
<div class="hero-points hero-in" style="--d:.24s">
<span><i class="bi bi-check2-circle text-primary"></i> Pet wellness</span>
<span><i class="bi bi-check2-circle text-primary"></i> Trusted resources</span>
<span><i class="bi bi-check2-circle text-primary"></i> Made with love</span>
</div>
<div class="hero-cta-row hero-in" style="--d:.32s">
<a class="btn btn-primary btn-lg" href="#homeProductsSection" onclick="scrollToSection('homeProductsSection');return false;">Explore Products <i class="bi bi-bag-heart-fill ms-1"></i></a>
<a class="btn btn-outline-primary btn-lg" href="#homeAdoptionSection" onclick="scrollToSection('homeAdoptionSection');return false;">Meet Pets <i class="bi bi-heart-fill ms-1"></i></a>
<a class="btn btn-primary-soft btn-lg" href="#getStarted" onclick="scrollToSection('getStarted');return false;">Personalize Portal <i class="bi bi-arrow-right ms-1"></i></a>
</div>
</div>
<div class="col-lg-5">
<div class="hero-stage" id="heroStage">
<div aria-hidden="true" class="hero-glow-blob"></div>
<div aria-hidden="true" class="hero-ring"></div>
<div class="hero-character-wrap" id="heroCharacterWrap">
<picture>
<source srcset="assets/hero-character.webp" type="image/webp"/>
<img alt="FurEver Care mascot — a stylish pure white rabbit in a hoodie and sneakers, ready to help pet parents" class="hero-character-img" fetchpriority="high" height="1100" loading="eager" src="assets/hero-character.png" width="338"/>
</picture>
</div>
<div class="mini-card card-one hero-in" style="--d:.4s"><i class="bi bi-heart-fill text-danger me-1"></i> <b>Healthy &amp; Happy</b><small>Care made simple</small></div>
<div class="mini-card card-two hero-in" style="--d:.48s"><i class="bi bi-star-fill text-warning me-1"></i> <b>4.9 Care Score</b><small>Pet parents love us</small></div>
<div aria-hidden="true" class="hero-shadow"></div>
</div>
</div>
</div>
</div>
</div>
<!-- 1. PERSONALIZE / ONBOARDING (Directly after Hero) -->
<div class="container py-4" id="getStarted">
<div class="selection-panel">
<div class="section-heading text-center">
<span class="eyebrow"><i class="bi bi-person-gear me-1"></i>LET'S PERSONALIZE YOUR EXPERIENCE</span>
<h2>Welcome to FurEver Care Portal</h2>
<p>Tell us your name and choose how you would like to explore the personalized portal.</p>
</div>
<form class="welcome-form" id="welcomeForm" novalidate="">
<div class="row g-4 mb-1">
<div class="col-md-6">
<label class="form-label" for="firstName">Your first name</label>
<input class="form-control form-control-lg" id="firstName" maxlength="30" placeholder="e.g. Rizwan" required=""/>
<small class="field-error" id="firstNameError"></small>
</div>
<div class="col-md-6">
<label class="form-label" for="userEmail">Email address</label>
<input class="form-control form-control-lg" id="userEmail" maxlength="80" placeholder="e.g. you@example.com" required="" type="email"/>
<small class="field-error" id="userEmailError"></small>
</div>
<div class="col-12">
<label class="form-label d-block mb-3">Choose Your Portal Role</label>
<div class="role-grid">
<label class="role-card">
<input checked="" name="role" type="radio" value="owner"/>
<span class="role-icon"><i class="bi bi-person-heart text-primary"></i></span>
<b>Pet Parent</b>
<small>Personal pet records, products &amp; bookings</small>
</label>
<label class="role-card">
<input name="role" type="radio" value="vet"/>
<span class="role-icon"><i class="bi bi-heart-pulse-fill text-primary"></i></span>
<b>Veterinarian</b>
<small>Appointment slots &amp; patient clinical cases</small>
</label>
<label class="role-card">
<input name="role" type="radio" value="shelter"/>
<span class="role-icon"><i class="bi bi-house-heart-fill text-primary"></i></span>
<b>Animal Shelter</b>
<small>Rescue profiles, stories &amp; adoptions</small>
</label>
</div>
</div>
<div class="col-12 mt-4">
<button class="btn btn-primary btn-lg w-100 mt-2" type="submit">Enter Personalized Portal <i class="bi bi-arrow-right ms-1"></i></button>
</div>
</div>
</form>
</div>
</div>
<!-- QUICK SHORTCUT BAR -->
<div class="container py-3">
<div class="quick-nav-strip p-3 content-card d-flex flex-wrap justify-content-around align-items-center gap-3">
<a class="quick-nav-item text-decoration-none" href="#homeProductsSection" onclick="scrollToSection('homeProductsSection');return false;">
<div class="quick-icon-box"><i class="bi bi-bag-heart-fill"></i></div>
<div><b>Pet Products Shop</b><small class="d-block text-muted">24+ beds, food &amp; grooming tools</small></div>
</a>
<a class="quick-nav-item text-decoration-none" href="#homeAdoptionSection" onclick="scrollToSection('homeAdoptionSection');return false;">
<div class="quick-icon-box"><i class="bi bi-suit-heart-fill"></i></div>
<div><b>Adoptable Pets</b><small class="d-block text-muted">10 rescued dogs, cats &amp; bunnies</small></div>
</a>
<a class="quick-nav-item text-decoration-none" href="#homeDoctorsSection" onclick="scrollToSection('homeDoctorsSection');return false;">
<div class="quick-icon-box"><i class="bi bi-heart-pulse-fill"></i></div>
<div><b>Veterinary Doctors</b><small class="d-block text-muted">Book consultations with top vets</small></div>
</a>
<a class="quick-nav-item text-decoration-none" href="#homeLocationsSection" onclick="scrollToSection('homeLocationsSection');return false;">
<div class="quick-icon-box"><i class="bi bi-geo-alt-fill"></i></div>
<div><b>Care Near You</b><small class="d-block text-muted">Clinics, hospitals &amp; groomers</small></div>
</a>
<a class="quick-nav-item text-decoration-none" href="#homeFeedbackSection" onclick="scrollToSection('homeFeedbackSection');return false;">
<div class="quick-icon-box"><i class="bi bi-chat-quote-fill"></i></div>
<div><b>Pet Feedback</b><small class="d-block text-muted">Share your care experience</small></div>
</a>
</div>
</div>
<!-- ABOUT US (HOME SECTION) -->
<section class="container py-5" id="homeAboutSection">
<div class="selection-panel p-4 p-md-5">
<div class="row g-4 align-items-center mb-5">
<div class="col-lg-7">
<span class="eyebrow">ABOUT FUREVER CARE</span>
<h2 class="fw-bold display-6 mb-3">A Kinder, Healthier World for Every Pet</h2>
<p class="lead text-muted">
<b>FurEver Care</b> is an all-in-one digital pet-care platform dedicated to empowering pets, pet parents, veterinary clinics, and rescue shelters with compassionate, modern care solutions.
</p>
<p class="text-muted">
We bridge the gap between everyday pet parenting and professional care — resolving complex pet medical cases, connecting owners with verified doctors and healthy nutrition, and giving lost or abandoned animals a second chance at life in loving forever homes.
</p>
<div class="d-flex flex-wrap gap-3 mt-4">
<button class="btn btn-primary btn-lg" onclick="scrollToSection('homeAdoptionSection')">
<i class="bi bi-heart-fill me-1"></i> Meet Adoptable Pets
</button>
<button class="btn btn-outline-primary btn-lg" onclick="scrollToSection('homeDoctorsSection')">
<i class="bi bi-calendar-check me-1"></i> Book a Doctor
</button>
</div>
</div>
<div class="col-lg-5">
<div class="about-hero-box p-4 rounded-4 text-center bg-white shadow-sm border">
<div class="about-icon-pill mb-3">
<i class="bi bi-shield-heart fs-1 text-primary"></i>
</div>
<h4 class="fw-bold text-dark mb-2">They Deserve Forever Love</h4>
<p class="text-muted small mb-4">
Every pet rescued is given medical attention, nourishing food, and a warm shelter until they find their perfect family match.
</p>
<div class="p-3 rounded-3 bg-light-tint text-start">
<div class="d-flex align-items-center gap-2 mb-2">
<i class="bi bi-check-circle-fill text-primary fs-5"></i>
<span class="small fw-bold">100% Verified Pet Clinic Network</span>
</div>
<div class="d-flex align-items-center gap-2 mb-2">
<i class="bi bi-check-circle-fill text-primary fs-5"></i>
<span class="small fw-bold">Compassionate Rescue &amp; Foster System</span>
</div>
<div class="d-flex align-items-center gap-2">
<i class="bi bi-check-circle-fill text-primary fs-5"></i>
<span class="small fw-bold">Live Medical &amp; Vaccination Tracking</span>
</div>
</div>
</div>
</div>
</div>
<!-- 3 Impact Highlight Cards -->
<div class="row g-4 pt-2">
<div class="col-md-4">
<div class="impact-card p-4 rounded-4 h-100 bg-white border shadow-sm text-center">
<div class="impact-icon mb-3">
<i class="bi bi-shield-heart text-primary fs-1"></i>
</div>
<h3 class="fw-bold text-primary mb-1">1,450+</h3>
<h6 class="fw-bold text-dark mb-2">Pets Rescued</h6>
<p class="text-muted small mb-0">Providing emergency rescue aid, warm shelter, and loving foster rehabilitation to lost or abandoned animals.</p>
</div>
</div>
<div class="col-md-4">
<div class="impact-card p-4 rounded-4 h-100 bg-white border shadow-sm text-center">
<div class="impact-icon mb-3">
<i class="bi bi-house-heart text-primary fs-1"></i>
</div>
<h3 class="fw-bold text-primary mb-1">1,120+</h3>
<h6 class="fw-bold text-dark mb-2">Forever Homes Found</h6>
<p class="text-muted small mb-0">Connecting rescued dogs, cats, and bunnies with loving, verified families for life-long companionship.</p>
</div>
</div>
<div class="col-md-4">
<div class="impact-card p-4 rounded-4 h-100 bg-white border shadow-sm text-center">
<div class="impact-icon mb-3">
<i class="bi bi-clipboard2-pulse text-primary fs-1"></i>
</div>
<h3 class="fw-bold text-primary mb-1">3,800+</h3>
<h6 class="fw-bold text-dark mb-2">Pet Cases Solved</h6>
<p class="text-muted small mb-0">Delivering expert veterinary consultations, clinical diagnosis records, and customized recovery health plans.</p>
</div>
</div>
</div>
</div>
</section>
<!-- 2. PET PRODUCTS SHOWCASE (HOME SECTION) -->
<section class="container py-5" id="homeProductsSection">
<div class="section-heading text-center mb-4">
<span class="eyebrow">PET PRODUCT SHOWCASE</span>
<h2>Quality Care Products for Your Pet</h2>
<p>Browse realistic, premium products loaded dynamically from JSON.</p>
</div>
<div class="filters-bar content-card mb-4">
<input class="form-control" id="homeProductSearch" placeholder="Search products (e.g. bed, shampoo, food)..."/>
<select class="form-select" id="homeProductCategory">
<option value="All">All Categories</option>
<option value="Beds">Beds</option>
<option value="Grooming">Grooming</option>
<option value="Food">Food</option>
<option value="Accessories">Accessories</option>
</select>
<select class="form-select" id="homeProductSort">
<option value="default">Sort: Recommended</option>
<option value="low">Price: Low to High</option>
<option value="high">Price: High to Low</option>
<option value="name">Name: A-Z</option>
<option value="rating">Rating: Highest</option>
</select>
</div>
<div class="row g-4" id="homeProductsGrid"></div>
</section>
<!-- 3. PET ADOPTION (HOME SECTION) -->
<section class="container py-5 bg-light-tint rounded-4 my-4" id="homeAdoptionSection">
<div class="section-heading text-center mb-4">
<span class="eyebrow">FIND A FOREVER HOME</span>
<h2>Meet Our Adoptable Companions</h2>
<p>Every pet deserves a loving family. Explore heartwarming rescue stories and apply for adoption.</p>
</div>
<div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
<div class="filter-pills" id="homePetFilters">
<button class="active" data-filter="All">All Pets</button>
<button data-filter="Dog"><i class="bi bi-tag-fill me-1"></i>Dogs</button>
<button data-filter="Cat"><i class="bi bi-tag-fill me-1"></i>Cats</button>
<button data-filter="Rabbit"><i class="bi bi-tag-fill me-1"></i>Rabbits</button>
</div>
<div class="d-flex gap-2">
<select class="form-select form-select-sm" id="homePetStatusFilter" style="min-width: 170px;">
<option value="All">All Statuses</option>
<option value="Available">Available</option>
<option value="Looking for Home">Looking for Home</option>
<option value="Adopted">Adopted</option>
</select>
</div>
</div>
<div class="row g-4" id="homeAdoptionGrid"></div>
</section>
<!-- 4. VETERINARY DOCTORS & APPOINTMENTS (HOME SECTION) -->
<section class="container py-5" id="homeDoctorsSection">
<div class="section-heading text-center mb-4">
<span class="eyebrow">VETERINARY APPOINTMENTS</span>
<h2>Consult Our Caring Veterinarians</h2>
<p>Book a consultation demo with experienced pet doctors across Karachi.</p>
</div>
<div class="row g-4" id="homeDoctorsGrid"></div>
<div class="content-card appointment-booker mt-5" id="homeBookerCard">
<div class="d-flex align-items-center gap-3 mb-3">
<div class="avatar"><i class="bi bi-calendar2-check text-primary"></i></div>
<div>
<h4 class="mb-0 fw-bold">Book an Appointment</h4>
<small class="text-muted">Choose your doctor, select a date and pick an available time slot.</small>
</div>
</div>
<form class="row g-3" id="homeAppointmentForm">
<div class="col-md-5">
<label class="form-label" for="homeDoctorSelect">Select Veterinarian</label>
<select class="form-select" id="homeDoctorSelect" required=""></select>
</div>
<div class="col-md-3">
<label class="form-label" for="homeAppointmentDate">Appointment Date</label>
<input class="form-control" id="homeAppointmentDate" required="" type="date"/>
</div>
<div class="col-md-4">
<label class="form-label" for="homeSlotSelect">Available Time Slot</label>
<select class="form-select" id="homeSlotSelect" required=""></select>
</div>
<div class="col-12 mt-4 d-flex align-items-center flex-wrap gap-3">
<button class="btn btn-primary" type="submit">Book Appointment <i class="bi bi-calendar-check ms-1"></i></button>
<span class="booking-confirmation d-none" id="homeBookingConfirmation"></span>
</div>
</form>
</div>
</section>
<!-- 5. LOCAL CARE LOCATIONS (HOME SECTION) -->
<section class="container py-5" id="homeLocationsSection">
<div class="section-heading text-center mb-4">
<span class="eyebrow">CARE NEAR YOU</span>
<h2>Find Trusted Local Care Locations</h2>
<p>Search clinics, pet hospitals, grooming centers, pet pharmacies and rescue shelters.</p>
</div>
<div class="filters-bar content-card mb-4">
<input class="form-control" id="homeLocationSearch" placeholder="Search by name, category, or Karachi neighbourhood (e.g. Clifton, DHA, PECHS)..."/>
<select class="form-select" id="homeLocationCategory">
<option value="All">All Care Types</option>
<option value="Veterinary Clinic">Veterinary Clinic</option>
<option value="Pet Hospital">Pet Hospital</option>
<option value="Pet Shop">Pet Shop</option>
<option value="Grooming Center">Grooming Center</option>
<option value="Pet Pharmacy">Pet Pharmacy</option>
<option value="Adoption Center">Adoption Center</option>
</select>
</div>
<div class="row g-4" id="homeLocationsGrid"></div>
</section>
<!-- 6. PET CARE VIDEOS (HOME SECTION) -->
<section class="container py-5 bg-light-tint rounded-4 my-4" id="homeVideosSection">
<div class="section-heading text-center mb-4">
<span class="eyebrow">LEARN TOGETHER</span>
<h2>Pet Care Video Guides</h2>
<p>Helpful video tutorials covering grooming, nutrition, positive training, and pet health.</p>
</div>
<div class="filters-bar content-card mb-4">
<input class="form-control" id="homeVideoSearch" placeholder="Search videos (e.g. grooming, training, health)..."/>
<select class="form-select" id="homeVideoCategory">
<option value="All">All Video Topics</option>
<option value="Dog care">Dog care</option>
<option value="Cat care">Cat care</option>
<option value="Grooming">Grooming</option>
<option value="Nutrition">Nutrition</option>
<option value="Training">Training</option>
<option value="Pet health">Pet health</option>
<option value="General pet-care tips">General pet-care tips</option>
</select>
</div>
<div class="row g-4" id="homeVideosGrid"></div>
</section>
<!-- 7. PET OWNER FEEDBACK & EXPERIENCES (HOME SECTION) -->
<section class="container py-5" id="homeFeedbackSection">
<div class="section-heading text-center mb-4">
<span class="eyebrow">WE VALUE YOUR VOICE</span>
<h2>Pet Owner &amp; Community Feedback</h2>
<p>Personalized feedback from pet parents, veterinary clients, and animal rescue supporters across Karachi.</p>
</div>
<div class="row g-4">
<!-- Feedback Form Column -->
<div class="col-lg-7">
<div class="feedback-card-wrap h-100">
<div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
<span class="feedback-header-badge">
<i class="bi bi-chat-square-heart-fill"></i> Pet Owner Voice
</span>
<button type="button" class="btn btn-outline-primary btn-sm rounded-pill" onclick="autofillHomeFeedback()">
<i class="bi bi-magic me-1"></i> Autofill My Pet Info
</button>
</div>
<div class="feedback-personalize-pill" id="homeFeedbackPersonalizeBanner">
<div class="d-flex align-items-center gap-2">
<div class="feedback-user-avatar" id="homeFeedbackAvatar"><i class="bi bi-heart-pulse-fill text-primary"></i></div>
<div>
<b class="d-block" id="homeFeedbackUserTitle">Pet Parent Personalization</b>
<small class="text-muted" id="homeFeedbackUserSub">Personalize your session to auto-link your pet's profile.</small>
</div>
</div>
<a href="#getStarted" class="btn btn-sm btn-primary-soft" onclick="scrollToSection('getStarted')">Personalize</a>
</div>
<form id="homeFeedbackForm" novalidate="">
<div class="row g-3 mb-3">
<div class="col-md-6">
<label class="form-label" for="homeFeedbackName">Your Name <span class="text-danger">*</span></label>
<input class="form-control" id="homeFeedbackName" placeholder="e.g. Rizwan Ahmed" required=""/>
<small class="field-error" id="homeFeedbackNameError"></small>
</div>
<div class="col-md-6">
<label class="form-label" for="homeFeedbackEmail">Email Address <span class="text-danger">*</span></label>
<input class="form-control" id="homeFeedbackEmail" type="email" placeholder="e.g. rizwan@example.com" required=""/>
<small class="field-error" id="homeFeedbackEmailError"></small>
</div>
<div class="col-md-6">
<label class="form-label" for="homeFeedbackRole">I am a... <span class="text-danger">*</span></label>
<select class="form-select" id="homeFeedbackRole" required="">
<option value="Dog Parent">Dog Parent / Owner</option>
<option value="Cat Parent">Cat Parent / Owner</option>
<option value="Rabbit / Small Pet Parent">Rabbit / Small Pet Parent</option>
<option value="Multi-Pet Parent">Multi-Pet Parent</option>
<option value="Adoptive Pet Parent">Adoptive Pet Parent</option>
<option value="Veterinary Client">Veterinary Clinic Client</option>
<option value="Shelter Supporter">Shelter Supporter</option>
</select>
</div>
<div class="col-md-6">
<label class="form-label" for="homeFeedbackPetName">Pet's Name &amp; Breed</label>
<input class="form-control" id="homeFeedbackPetName" placeholder="e.g. Bella (Golden Retriever)"/>
</div>
</div>
<div class="mb-3">
<label class="form-label d-block">Overall Care &amp; Experience Rating <span class="text-danger">*</span></label>
<div class="star-rating-widget" id="homeStarRatingGroup">
<button type="button" class="star-btn active" data-rating="1" title="1 Star - Poor"><i class="bi bi-star-fill"></i></button>
<button type="button" class="star-btn active" data-rating="2" title="2 Stars - Fair"><i class="bi bi-star-fill"></i></button>
<button type="button" class="star-btn active" data-rating="3" title="3 Stars - Good"><i class="bi bi-star-fill"></i></button>
<button type="button" class="star-btn active" data-rating="4" title="4 Stars - Great"><i class="bi bi-star-fill"></i></button>
<button type="button" class="star-btn active" data-rating="5" title="5 Stars - Outstanding"><i class="bi bi-star-fill"></i></button>
<span class="rating-score-label" id="homeRatingScoreLabel"><i class="bi bi-star-fill text-warning me-1"></i>5.0 · Outstanding Care!</span>
</div>
<input type="hidden" id="homeFeedbackRating" value="5"/>
</div>
<div class="mb-3">
<label class="form-label" for="homeFeedbackCategory">Feedback Topic / Experience Area</label>
<select class="form-select" id="homeFeedbackCategory">
<option value="General Pet Care &amp; Portal Experience">General Pet Care &amp; Portal Experience</option>
<option value="Veterinary Consultations &amp; Doctors">Veterinary Consultations &amp; Doctors</option>
<option value="Pet Products &amp; Essentials Shop">Pet Products &amp; Essentials Shop</option>
<option value="Rescue Pet Adoption Process">Rescue Pet Adoption Process</option>
<option value="Medical Tracking &amp; Health Records">Medical Tracking &amp; Health Records</option>
<option value="Feeding &amp; Grooming Guides">Feeding &amp; Grooming Guides</option>
<option value="Feature Suggestion">Suggestion / Idea</option>
</select>
</div>
<div class="mb-3">
<label class="form-label" for="homeFeedbackMessage">Your Feedback &amp; Suggestions <span class="text-danger">*</span></label>
<textarea class="form-control" id="homeFeedbackMessage" rows="4" placeholder="Tell us how FurEver Care has helped you and your pet, or how we can make your pet care experience even better..." required=""></textarea>
<small class="field-error" id="homeFeedbackMessageError"></small>
</div>
<div class="mb-4">
<label class="form-label d-block">Would you recommend FurEver Care to fellow pet parents?</label>
<div class="recommend-radios">
<label class="recommend-radio-label">
<input type="radio" name="homeRecommend" value="Definitely!" checked=""/>
<span class="recommend-radio-box"><i class="bi bi-star-fill text-warning me-1"></i> Definitely!</span>
</label>
<label class="recommend-radio-label">
<input type="radio" name="homeRecommend" value="Highly Likely"/>
<span class="recommend-radio-box"><i class="bi bi-hand-thumbs-up-fill text-primary me-1"></i> Highly Likely</span>
</label>
<label class="recommend-radio-label">
<input type="radio" name="homeRecommend" value="Maybe"/>
<span class="recommend-radio-box"><i class="bi bi-chat-dots-fill text-muted me-1"></i> Maybe</span>
</label>
</div>
</div>
<div class="d-flex align-items-center gap-3">
<button class="btn btn-primary btn-lg flex-grow-1" type="submit">
Submit Pet Feedback <i class="bi bi-send-fill ms-1"></i>
</button>
<button class="btn btn-outline-primary btn-lg" type="reset" onclick="resetHomeStarRating()">
Reset
</button>
</div>
</form>
</div>
</div>
<!-- Community Feedback Sidebar Column -->
<div class="col-lg-5">
<div class="content-card h-100 d-flex flex-column">
<div class="d-flex justify-content-between align-items-center mb-3">
<h5 class="fw-bold mb-0"><i class="bi bi-stars text-primary me-2"></i>Community Pet Voices</h5>
<span class="badge bg-light-tint text-primary" id="communityReviewCount">4 Reviews</span>
</div>
<p class="text-muted small mb-3">Recent experiences shared by passionate pet parents in Karachi.</p>
<div class="community-reviews-list d-flex flex-column gap-3 overflow-auto" id="homeCommunityReviewsList" style="max-height: 540px; padding-right: 4px;">
<!-- Dynamically populated -->
</div>
</div>
</div>
</div>
</section>
<!-- POLISHED NEXT-GEN FOOTER -->
<footer class="site-footer" id="siteFooter">
<div class="container py-5">
<div class="row g-4 justify-content-between">
<!-- Col 1: Brand & Mission -->
<div class="col-lg-4 col-md-6">
<div class="footer-brand mb-3">
<span class="brand-mark"><i class="bi bi-heart-pulse-fill"></i></span>
<span class="brand-name">FurEver <b>Care</b></span>
</div>
<p class="footer-desc mb-4">
FurEver Care is Pakistan's premier digital pet-care platform dedicated to connecting loving families with adoptable pets, top-rated veterinary specialists, and trusted care resources.
</p>
<div class="footer-tagline">
<i class="bi bi-heart-fill text-danger me-1"></i> They Deserve Forever Love
</div>
</div>
<!-- Col 2: Quick Links -->
<div class="col-lg-2 col-md-3 col-6">
<h6 class="footer-heading">Platform</h6>
<ul class="footer-links list-unstyled mb-0">
<li><a href="#homeProductsSection" onclick="scrollToSection('homeProductsSection');return false;">Pet Products</a></li>
<li><a href="#homeAdoptionSection" onclick="scrollToSection('homeAdoptionSection');return false;">Adoptable Pets</a></li>
<li><a href="#homeDoctorsSection" onclick="scrollToSection('homeDoctorsSection');return false;">Find Doctors</a></li>
<li><a href="#homeAboutSection" onclick="scrollToSection('homeAboutSection');return false;">About FurEver</a></li>
<li><a href="#homeLocationsSection" onclick="scrollToSection('homeLocationsSection');return false;">Care Directory</a></li>
<li><a href="#homeVideosSection" onclick="scrollToSection('homeVideosSection');return false;">Video Guides</a></li>
<li><a href="#homeFeedbackSection" onclick="scrollToSection('homeFeedbackSection');return false;">Pet Feedback</a></li>
</ul>
</div>
<!-- Col 3: Care & Support -->
<div class="col-lg-3 col-md-3 col-6">
<h6 class="footer-heading">Care &amp; Support</h6>
<ul class="footer-links list-unstyled mb-0">
<li><a href="#getStarted" onclick="scrollToSection('getStarted');return false;">Personalize Portal</a></li>
<li><a href="#home" onclick="openPortalDirectly();showView('feeding');return false;">Feeding Regimens</a></li>
<li><a href="#home" onclick="openPortalDirectly();showView('grooming');return false;">Grooming Guides</a></li>
<li><a href="#home" onclick="openPortalDirectly();showView('emergency');return false;">24/7 Emergency Help</a></li>
<li><a href="#home" onclick="openPortalDirectly();showView('stories');return false;">Success Stories</a></li>
<li><a href="#home" onclick="openPortalDirectly();showView('feedback');return false;">Portal Feedback</a></li>
</ul>
</div>
<!-- Col 4: Rescue Center Contact -->
<div class="col-lg-3 col-md-6">
<h6 class="footer-heading">Rescue Sanctuary</h6>
<div class="footer-contact-info">
<p class="mb-2"><i class="bi bi-geo-alt-fill me-2"></i> Clifton &amp; PECHS, Karachi, Pakistan</p>
<p class="mb-2"><i class="bi bi-telephone-fill me-2"></i> +92 300 000 0000</p>
<p class="mb-2"><i class="bi bi-envelope-fill me-2"></i> hello@furevercare.example</p>
<p class="mb-0 small footer-hours"><i class="bi bi-clock-fill me-2"></i> Shelter Hours: 10:00 AM – 7:00 PM Daily</p>
</div>
</div>
</div>
<!-- Bottom Bar -->
<div class="footer-bottom pt-4 mt-5 border-top d-flex flex-wrap justify-content-between align-items-center gap-3">
<p class="mb-0 small footer-copyright">© 2026 FurEver Care. All rights reserved. Built with love for pets &amp; their families.</p>
<div class="d-flex align-items-center gap-3">
<span class="badge bg-light-tint text-primary border px-3 py-2 rounded-pill"><i class="bi bi-shield-check me-1"></i> Verified Pet Care Network</span>
<button class="btn btn-sm btn-primary-soft rounded-pill" onclick="window.scrollTo({top:0, behavior:'smooth'})" title="Back to top" aria-label="Back to top">
<i class="bi bi-arrow-up"></i> Top
</button>
</div>
</div>
</div>
</footer>
</section>
<!-- PORTAL SHELL -->
<section class="app-page" id="portal">
<div class="portal-layout">
<aside class="sidebar" id="sidebar">
<div class="sidebar-profile">
<div class="avatar" id="sidebarAvatar"><i class="bi bi-person-fill text-primary"></i></div>
<div><small>WELCOME BACK</small><h6 id="sidebarName">Friend</h6></div>
</div>
<nav id="sideNav"></nav>
<div class="sidebar-footer">
<div class="visitor-box"><i class="bi bi-people"></i><div><small>Visitors today</small><b id="visitorCount">12,487</b></div></div>
</div>
</aside>
<div class="sidebar-backdrop" id="sidebarBackdrop" onclick="document.getElementById('sidebar')?.classList.remove('open');document.getElementById('sidebarBackdrop')?.classList.remove('show');"></div>
<div class="portal-content">
<div class="mobile-nav">
<button class="btn" id="menuToggle" aria-label="Toggle Navigation Menu"><i class="bi bi-list"></i></button>
<span id="mobilePageTitle">Dashboard</span>
<button class="btn btn-sm btn-primary-soft ms-auto d-flex align-items-center gap-1" onclick="navigateToHome()" title="Back to Website Home">
<i class="bi bi-house-door-fill"></i>
<span class="d-none d-sm-inline">Home</span>
</button>
</div>
<div class="ticker"><span id="tickerText"><i class="bi bi-stars text-primary me-2"></i>Loading your pet care updates...</span></div>
<!-- DASHBOARD -->
<section class="portal-view active-view" id="dashboardView">
<div class="page-intro">
<div><span class="eyebrow">YOUR PERSONAL SPACE</span><h2 id="dashboardTitle">Hello!</h2><p id="dashboardSubtitle">Everything you need is right here.</p></div>
<div class="location-pill"><i class="bi bi-geo-alt"></i><span id="locationText">Karachi, Pakistan</span></div>
</div>
<div id="dashboardContent"></div>
</section>
<!-- PET FORM -->
<section class="portal-view" id="petFormView">
<div class="page-intro"><div><span class="eyebrow">PET INFORMATION</span><h2>Tell us about your pet</h2><p>Complete the form to personalize your pet profile.</p></div></div>
<div class="content-card form-card">
<form class="row g-3" id="petForm">
<div class="col-md-6"><label class="form-label">Pet Name</label><input class="form-control" id="petName" placeholder="e.g. Bella" required=""/></div>
<div class="col-md-6"><label class="form-label">Species</label><select class="form-select" id="petSpecies" required=""><option value="">Choose...</option><option>Dog</option><option>Cat</option><option>Rabbit</option><option>Bird</option><option>Other</option></select></div>
<div class="col-md-6"><label class="form-label">Breed</label><input class="form-control" id="petBreed" placeholder="e.g. Golden Retriever"/></div>
<div class="col-md-3"><label class="form-label">Age</label><input class="form-control" id="petAge" max="40" min="0" placeholder="2" type="number"/></div>
<div class="col-md-3"><label class="form-label">Gender</label><select class="form-select" id="petGender"><option>Female</option><option>Male</option><option>Prefer not to say</option></select></div>
<div class="col-12"><label class="form-label">Vaccination Notes</label><textarea class="form-control" id="petVaccines" placeholder="Optional vaccination information" rows="3"></textarea></div>
<div class="col-12">
<label class="form-label">Pet Photo</label>
<div class="pet-photo-upload">
<div class="pet-photo-preview" id="petPhotoPreview"><i class="bi bi-image"></i></div>
<div class="pet-photo-controls">
<input accept="image/png, image/jpeg, image/webp" class="form-control" id="petPhotoInput" type="file"/>
<small class="text-muted d-block mt-1">Optional. JPG, PNG or WebP — stored on this device only.</small>
<small class="field-error" id="petPhotoError"></small>
</div>
</div>
</div>
<div class="col-12"><button class="btn btn-primary" type="submit">Save &amp; View Profile <i class="bi bi-arrow-right ms-1"></i></button></div>
</form>
</div>
</section>
<!-- PET CARE -->
<section class="portal-view" id="petProfileView"><div id="petProfileContent"></div></section>
<section class="portal-view" id="feedingView">
<div class="page-intro"><div><span class="eyebrow">PET CARE</span><h2>Feeding Guide</h2><p>General feeding guidance by life stage.</p></div></div>
<div class="row g-4" id="feedingCards"></div>
</section>
<section class="portal-view" id="groomingView">
<div class="page-intro"><div><span class="eyebrow">PET CARE</span><h2>Grooming Videos</h2><p>Watch brushing, bathing and trimming guides.</p></div></div>
<div class="row g-4">
<div class="col-lg-4"><div class="media-card"><div class="video-placeholder"><i class="bi bi-play-circle-fill"></i></div><h5>Brushing Basics</h5><p class="text-muted">Gentle brushing techniques for everyday coat care.</p><button class="btn btn-outline-primary btn-sm mt-2" onclick="showView('videos')">Explore All Videos <i class="bi bi-arrow-right ms-1"></i></button></div></div>
<div class="col-lg-4"><div class="media-card"><div class="video-placeholder"><i class="bi bi-play-circle-fill"></i></div><h5>Safe Bath Time</h5><p class="text-muted">Simple steps for a calm and comfortable bath.</p><button class="btn btn-outline-primary btn-sm mt-2" onclick="showView('videos')">Explore All Videos <i class="bi bi-arrow-right ms-1"></i></button></div></div>
<div class="col-lg-4"><div class="media-card"><div class="video-placeholder"><i class="bi bi-play-circle-fill"></i></div><h5>Trimming Tips</h5><p class="text-muted">Basic grooming and trimming awareness.</p><button class="btn btn-outline-primary btn-sm mt-2" onclick="showView('videos')">Explore All Videos <i class="bi bi-arrow-right ms-1"></i></button></div></div>
</div>
</section>
<section class="portal-view" id="healthView">
<div class="page-intro"><div><span class="eyebrow">PET WELLNESS</span><h2>Health Tips</h2><p>Useful reminders for everyday pet wellness.</p></div></div>
<div class="row g-4">
<div class="col-md-4"><div class="tip-card"><div class="tip-icon-box"><i class="bi bi-shield-plus"></i></div><h5>Oral Care</h5><p class="text-muted">Maintain regular oral hygiene and observe changes.</p><button class="btn btn-outline-primary btn-sm mt-2" onclick="showToast('Tip: Introduce enzymatic dental treats and soft brushing weekly.')">Learn Tip <i class="bi bi-info-circle"></i></button></div></div>
<div class="col-md-4"><div class="tip-card"><div class="tip-icon-box"><i class="bi bi-activity"></i></div><h5>Healthy Weight</h5><p class="text-muted">Balanced portions and regular activity support wellness.</p><button class="btn btn-outline-primary btn-sm mt-2" onclick="showToast('Tip: Use measured food cups and ensure 30+ mins of daily activity.')">Learn Tip <i class="bi bi-info-circle"></i></button></div></div>
<div class="col-md-4"><div class="tip-card"><div class="tip-icon-box"><i class="bi bi-heart-pulse"></i></div><h5>Observe Changes</h5><p class="text-muted">Consult a qualified veterinarian for concerning symptoms.</p><button class="btn btn-outline-primary btn-sm mt-2" onclick="showView('doctors')">Book a Vet <i class="bi bi-calendar-heart ms-1"></i></button></div></div>
</div>
</section>
<section class="portal-view" id="trainingView">
<div class="page-intro"><div><span class="eyebrow">PET CARE</span><h2>Training Tips</h2><p>Positive, consistent and patient training guidance.</p></div></div>
<div class="content-card"><div class="training-list">
<div><b>01</b><span><h5>Use Positive Reinforcement</h5><p>Reward desired behavior consistently with treats and praise.</p></span></div>
<div><b>02</b><span><h5>Keep Sessions Short</h5><p>Short 5 to 10 minute sessions help maintain maximum focus.</p></span></div>
<div><b>03</b><span><h5>Be Consistent</h5><p>Use clear cues and repeat daily routines patiently.</p></span></div>
</div></div>
</section>
<!-- PRODUCTS / SHOP -->
<section class="portal-view" id="productsView">
<div class="page-intro">
<div>
<span class="eyebrow">PET PRODUCT SHOWCASE</span>
<h2>Find Something They’ll Love</h2>
<p>Browse beds, grooming kits, nutritious food, and accessories loaded from JSON data.</p>
</div>
</div>
<div class="filters-bar content-card">
<input class="form-control" id="productSearch" placeholder="Search products (e.g. bed, shampoo, food)..."/>
<select class="form-select" id="productCategory">
<option value="All">All Categories</option>
<option value="Beds">Beds</option>
<option value="Grooming">Grooming</option>
<option value="Food">Food</option>
<option value="Accessories">Accessories</option>
</select>
<select class="form-select" id="productSort">
<option value="default">Sort: Recommended</option>
<option value="low">Price: Low to High</option>
<option value="high">Price: High to Low</option>
<option value="name">Name: A-Z</option>
<option value="rating">Rating: Highest</option>
</select>
</div>
<div class="row g-4 mt-1" id="productsGrid"></div>
</section>
<!-- LOCAL SEARCH / LOCATIONS -->
<section class="portal-view" id="locationsView">
<div class="page-intro">
<div>
<span class="eyebrow">CARE NEAR YOU</span>
<h2>Find Trusted Local Care</h2>
<p>Search clinics, pet hospitals, groomers, pet pharmacies and shelters.</p>
</div>
</div>
<div class="filters-bar content-card">
<input class="form-control" id="locationSearch" placeholder="Search by name, service or Karachi neighbourhood (e.g. Clifton, DHA, PECHS)..."/>
<select class="form-select" id="locationCategory">
<option value="All">All Care Types</option>
<option value="Veterinary Clinic">Veterinary Clinic</option>
<option value="Pet Hospital">Pet Hospital</option>
<option value="Pet Shop">Pet Shop</option>
<option value="Grooming Center">Grooming Center</option>
<option value="Pet Pharmacy">Pet Pharmacy</option>
<option value="Adoption Center">Adoption Center</option>
</select>
</div>
<div class="row g-4 mt-1" id="locationsGrid"></div>
</section>
<!-- PET CARE VIDEOS -->
<section class="portal-view" id="videosView">
<div class="page-intro">
<div>
<span class="eyebrow">LEARN TOGETHER</span>
<h2>Pet Care Videos</h2>
<p>Educational video guides covering grooming, nutrition, training, dog &amp; cat care.</p>
</div>
</div>
<div class="filters-bar content-card">
<input class="form-control" id="videoSearch" placeholder="Search videos (e.g. grooming, training, first aid)..."/>
<select class="form-select" id="videoCategory">
<option value="All">All Video Topics</option>
<option value="Dog care">Dog care</option>
<option value="Cat care">Cat care</option>
<option value="Grooming">Grooming</option>
<option value="Nutrition">Nutrition</option>
<option value="Training">Training</option>
<option value="Pet health">Pet health</option>
<option value="General pet-care tips">General pet-care tips</option>
</select>
</div>
<div class="row g-4 mt-1" id="videosGrid"></div>
</section>
<!-- VETERINARY DOCTORS + APPOINTMENTS -->
<section class="portal-view" id="doctorsView">
<div class="page-intro">
<div>
<span class="eyebrow">VETERINARY APPOINTMENTS</span>
<h2>Book a Caring Professional</h2>
<p>Select a veterinarian, date, and available time slot to book your appointment demo.</p>
</div>
</div>
<div class="row g-4" id="doctorsGrid"></div>
<div class="content-card appointment-booker mt-5" id="bookerCard">
<div class="d-flex align-items-center gap-3 mb-3">
<div class="avatar"><i class="bi bi-calendar2-check text-primary"></i></div>
<div>
<h4 class="mb-0 fw-bold">Book an Appointment</h4>
<small class="text-muted">Fill out the details below to secure your consultation slot.</small>
</div>
</div>
<form class="row g-3" id="appointmentForm">
<div class="col-md-5">
<label class="form-label" for="doctorSelect">Select Veterinarian</label>
<select class="form-select" id="doctorSelect" required=""></select>
</div>
<div class="col-md-3">
<label class="form-label" for="appointmentDate">Appointment Date</label>
<input class="form-control" id="appointmentDate" required="" type="date"/>
</div>
<div class="col-md-4">
<label class="form-label" for="slotSelect">Available Time Slot</label>
<select class="form-select" id="slotSelect" required=""></select>
</div>
<div class="col-12 mt-4 d-flex align-items-center flex-wrap gap-3">
<button class="btn btn-primary" type="submit">Book Appointment <i class="bi bi-calendar-check ms-1"></i></button>
<span class="booking-confirmation d-none" id="bookingConfirmation"></span>
</div>
</form>
</div>
</section>
<!-- EMERGENCY -->
<section class="portal-view" id="emergencyView">
<div class="page-intro"><div><span class="eyebrow">IMPORTANT CONTACTS</span><h2>Emergency &amp; Vet Help</h2><p>Static demonstration contact information.</p></div></div>
<div class="alert alert-warning border-0 rounded-4 shadow-sm mb-4"><i class="bi bi-exclamation-triangle-fill me-2 text-danger"></i> <b>Immediate Assistance:</b> In a critical emergency, contact an appropriate 24/7 veterinary clinic immediately.</div>
<div class="row g-4" id="emergencyGrid"></div>
</section>
<!-- FEEDBACK -->
<section class="portal-view" id="feedbackView">
<div class="page-intro">
<div>
<span class="eyebrow">PET PARENT VOICE &amp; REVIEWS</span>
<h2>Share Your Experience</h2>
<p>Personalized feedback to help us continuously elevate care for your furry family member.</p>
</div>
</div>
<div class="row g-4">
<div class="col-xl-7">
<div class="feedback-card-wrap">
<div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
<span class="feedback-header-badge">
<i class="bi bi-chat-square-heart-fill"></i> Personalized Pet Parent Feedback
</span>
<button type="button" class="btn btn-outline-primary btn-sm rounded-pill" onclick="prefillFeedbackForm()">
<i class="bi bi-magic me-1"></i> Sync from Pet Profile
</button>
</div>
<div class="feedback-personalize-pill" id="portalFeedbackPersonalizeBanner">
<div class="d-flex align-items-center gap-2">
<div class="feedback-user-avatar" id="portalFeedbackAvatar"><i class="bi bi-heart-pulse-fill text-primary"></i></div>
<div>
<b class="d-block" id="portalFeedbackUserTitle">Pet Parent Profile</b>
<small class="text-muted" id="portalFeedbackUserSub">Your feedback is tailored to your registered pet profile.</small>
</div>
</div>
<button type="button" class="btn btn-sm btn-primary-soft" onclick="showView('petForm')">Update Pet Info</button>
</div>
<form id="feedbackForm" novalidate="">
<div class="row g-3 mb-3">
<div class="col-md-6">
<label class="form-label" for="feedbackName">Your Name <span class="text-danger">*</span></label>
<input class="form-control" id="feedbackName" placeholder="e.g. Rizwan Ahmed" required=""/>
<small class="field-error" id="feedbackNameError"></small>
</div>
<div class="col-md-6">
<label class="form-label" for="feedbackEmail">Email Address <span class="text-danger">*</span></label>
<input class="form-control" id="feedbackEmail" type="email" placeholder="e.g. rizwan@example.com" required=""/>
<small class="field-error" id="feedbackEmailError"></small>
</div>
<div class="col-md-6">
<label class="form-label" for="feedbackRoleType">Companion / Identity <span class="text-danger">*</span></label>
<select class="form-select" id="feedbackRoleType" required="">
<option value="Dog Parent">Dog Parent / Owner</option>
<option value="Cat Parent">Cat Parent / Owner</option>
<option value="Rabbit / Small Pet Parent">Rabbit / Small Pet Parent</option>
<option value="Multi-Pet Parent">Multi-Pet Parent</option>
<option value="Adoptive Pet Parent">Adoptive Pet Parent</option>
<option value="Veterinary Client">Veterinary Clinic Client</option>
<option value="Shelter Supporter">Shelter Supporter</option>
</select>
</div>
<div class="col-md-6">
<label class="form-label" for="feedbackPetName">Pet's Name &amp; Breed</label>
<input class="form-control" id="feedbackPetName" placeholder="e.g. Bella (Golden Retriever)"/>
</div>
</div>
<div class="mb-3">
<label class="form-label d-block">Overall Care &amp; Service Rating <span class="text-danger">*</span></label>
<div class="star-rating-widget" id="portalStarRatingGroup">
<button type="button" class="star-btn active" data-rating="1" title="1 Star - Poor"><i class="bi bi-star-fill"></i></button>
<button type="button" class="star-btn active" data-rating="2" title="2 Stars - Fair"><i class="bi bi-star-fill"></i></button>
<button type="button" class="star-btn active" data-rating="3" title="3 Stars - Good"><i class="bi bi-star-fill"></i></button>
<button type="button" class="star-btn active" data-rating="4" title="4 Stars - Great"><i class="bi bi-star-fill"></i></button>
<button type="button" class="star-btn active" data-rating="5" title="5 Stars - Outstanding"><i class="bi bi-star-fill"></i></button>
<span class="rating-score-label" id="portalRatingScoreLabel"><i class="bi bi-star-fill text-warning me-1"></i>5.0 · Outstanding Care!</span>
</div>
<input type="hidden" id="feedbackRating" value="5"/>
</div>
<div class="mb-3">
<label class="form-label" for="feedbackCategory">Feedback Topic / Experience Area</label>
<select class="form-select" id="feedbackCategory">
<option value="General Pet Care &amp; Portal Experience">General Pet Care &amp; Portal Experience</option>
<option value="Veterinary Consultations &amp; Doctors">Veterinary Consultations &amp; Doctors</option>
<option value="Pet Products &amp; Essentials Shop">Pet Products &amp; Essentials Shop</option>
<option value="Rescue Pet Adoption Process">Rescue Pet Adoption Process</option>
<option value="Medical Tracking &amp; Health Records">Medical Tracking &amp; Health Records</option>
<option value="Feeding &amp; Grooming Guides">Feeding &amp; Grooming Guides</option>
<option value="Feature Suggestion">Suggestion / Idea</option>
</select>
</div>
<div class="mb-3">
<label class="form-label" for="feedbackMessage">Your Feedback &amp; Suggestions <span class="text-danger">*</span></label>
<textarea class="form-control" id="feedbackMessage" rows="4" placeholder="Share your experience, what your pet loved most, clinic consultation review, or ideas to make FurEver Care even better..." required=""></textarea>
<small class="field-error" id="feedbackMessageError"></small>
</div>
<div class="mb-4">
<label class="form-label d-block">Would you recommend FurEver Care to fellow pet parents?</label>
<div class="recommend-radios">
<label class="recommend-radio-label">
<input type="radio" name="portalRecommend" value="Definitely!" checked=""/>
<span class="recommend-radio-box"><i class="bi bi-star-fill text-warning me-1"></i> Definitely!</span>
</label>
<label class="recommend-radio-label">
<input type="radio" name="portalRecommend" value="Highly Likely"/>
<span class="recommend-radio-box"><i class="bi bi-hand-thumbs-up-fill text-primary me-1"></i> Highly Likely</span>
</label>
<label class="recommend-radio-label">
<input type="radio" name="portalRecommend" value="Maybe"/>
<span class="recommend-radio-box"><i class="bi bi-chat-dots-fill text-muted me-1"></i> Maybe</span>
</label>
</div>
</div>
<div class="d-flex align-items-center gap-3">
<button class="btn btn-primary btn-lg flex-grow-1" type="submit">
Submit Pet Feedback <i class="bi bi-send-fill ms-1"></i>
</button>
<button class="btn btn-outline-primary btn-lg" type="reset" onclick="resetPortalStarRating()">
Reset
</button>
</div>
</form>
</div>
</div>
<div class="col-xl-5">
<div class="content-card h-100 d-flex flex-column">
<div class="d-flex justify-content-between align-items-center mb-3">
<h5 class="fw-bold mb-0"><i class="bi bi-stars text-primary me-2"></i>Community Pet Parent Reviews</h5>
<span class="badge bg-light-tint text-primary" id="portalReviewCount">4 Reviews</span>
</div>
<p class="text-muted small mb-3">Real experiences shared by passionate pet owners across Karachi.</p>
<div class="community-reviews-list d-flex flex-column gap-3 overflow-auto" id="portalCommunityReviewsList" style="max-height: 540px; padding-right: 4px;">
<!-- Dynamically populated -->
</div>
</div>
</div>
</div>
</section>
<!-- CONTACT -->
<section class="portal-view" id="contactView">
<div class="page-intro"><div><span class="eyebrow">GET IN TOUCH</span><h2>Contact Us</h2><p>Project demo contact details and support channels.</p></div></div>
<div class="row g-4"><div class="col-lg-5"><div class="content-card h-100 contact-list"><div><i class="bi bi-envelope-fill text-primary"></i><span><b>Email Support</b><small>hello@furevercare.example</small></span></div><div><i class="bi bi-telephone-fill text-primary"></i><span><b>Helpline</b><small>+92 300 0000000</small></span></div><div><i class="bi bi-geo-alt-fill text-primary"></i><span><b>Headquarters</b><small>Clifton, Karachi, Pakistan (Demo)</small></span></div></div></div><div class="col-lg-7"><div class="map-placeholder"><i class="bi bi-geo-alt-fill"></i><h4 class="mt-3">FurEver Care Location</h4><p class="text-muted">Interactive map placeholder for project demonstration.</p><button class="btn btn-outline-primary" onclick="showToast('Location coordinates: 24.814, 67.030 (Clifton, Karachi)')">View Location Details</button></div></div></div>
</section>
<!-- ABOUT FUREVER CARE PLATFORM -->
<section class="portal-view" id="aboutView">
<div class="page-intro">
<div>
<span class="eyebrow">ABOUT THE PLATFORM</span>
<h2>FurEver Care · Unconditional Love &amp; Trusted Pet Care</h2>
<p>An all-in-one digital ecosystem built to bring pet parents, veterinary clinics, and rescue shelters together.</p>
</div>
</div>
<!-- Platform Overview -->
<div class="content-card mb-4">
<div class="row g-4 align-items-center">
<div class="col-lg-8">
<span class="category-badge mb-2"><i class="bi bi-shield-heart me-1"></i> Dedicated Pet Care Platform</span>
<h3 class="fw-bold text-dark mt-2">Connecting Compassionate Care, Nutrition &amp; Medical Support</h3>
<p class="lead text-muted">
<b>FurEver Care</b> is an interactive, responsive pet care and adoption platform created to simplify every aspect of pet parenthood. From discovering veterinarian-approved essentials to scheduling clinic consultations, tracking medical histories, and finding forever homes for rescued animals, our platform provides a single trusted hub for all pet lovers.
</p>
<p class="text-muted mb-0">
Based in Karachi, Pakistan, FurEver Care bridges the gap between pet owners seeking reliable guidance, verified clinics offering compassionate treatments, and rescue shelters dedicated to rehabilitating abandoned animals.
</p>
</div>
<div class="col-lg-4 text-center">
<div class="p-4 rounded-4 bg-light border shadow-sm">
<div class="display-3 mb-2 text-primary"><i class="bi bi-shield-heart"></i></div>
<h5 class="fw-bold text-primary mb-1">They Deserve Forever Love</h5>
<p class="small text-muted mb-3">Empowering 12,000+ pet parents with trusted guidance and rescue adoption services.</p>
<button class="btn btn-primary btn-sm w-100" onclick="showView('adoption')">Explore Adoptable Pets</button>
</div>
</div>
</div>
</div>
<!-- Core Pillars Grid -->
<div class="row g-4 mb-4">
<div class="col-md-6 col-xl-3">
<div class="content-card h-100 p-4 text-center">
<div class="pillar-icon mb-3"><i class="bi bi-house-heart fs-1 text-primary"></i></div>
<h5 class="fw-bold">Shelter &amp; Adoption</h5>
<p class="text-muted small mb-0">Transparent profiles of rescued dogs, cats, and rabbits with backstories, vaccination records, and instant adoption inquiries.</p>
</div>
</div>
<div class="col-md-6 col-xl-3">
<div class="content-card h-100 p-4 text-center">
<div class="pillar-icon mb-3"><i class="bi bi-heart-pulse fs-1 text-primary"></i></div>
<h5 class="fw-bold">Veterinary Hub</h5>
<p class="text-muted small mb-0">Online appointment booking with verified veterinarians, real-time slot selection, and clinic directory with direct calling.</p>
</div>
</div>
<div class="col-md-6 col-xl-3">
<div class="content-card h-100 p-4 text-center">
<div class="pillar-icon mb-3"><i class="bi bi-journal-medical fs-1 text-primary"></i></div>
<h5 class="fw-bold">Medical History</h5>
<p class="text-muted small mb-0">Structured clinical records, diagnosis logs, treatment histories, and vaccination trackers accessible anytime.</p>
</div>
</div>
<div class="col-md-6 col-xl-3">
<div class="content-card h-100 p-4 text-center">
<div class="pillar-icon mb-3"><i class="bi bi-bag-check fs-1 text-primary"></i></div>
<h5 class="fw-bold">Curated Essentials</h5>
<p class="text-muted small mb-0">Over 24 verified pet products spanning orthopedic beds, grooming tools, balanced nutrition, and training accessories.</p>
</div>
</div>
</div>
<!-- Welfare Commitment Banner -->
<div class="content-card bg-primary text-white p-4">
<div class="row g-3 align-items-center">
<div class="col-md-8">
<h4 class="fw-bold text-white mb-2">Our Animal Welfare Commitment</h4>
<p class="mb-0 text-white-50">Every rescued animal deserves dignity, medical care, and a loving home. FurEver Care actively partners with local animal shelters and foster volunteers to advocate against animal cruelty and promote responsible adoption.</p>
</div>
<div class="col-md-4 text-md-end">
<button class="btn btn-primary-soft fw-bold px-4 py-2" onclick="showView('stories')">
View Success Stories <i class="bi bi-arrow-right ms-1"></i>
</button>
</div>
</div>
</div>
</section>
<!-- VET FORM & PROFILE -->
<section class="portal-view" id="vetFormView">
<div class="page-intro"><div><span class="eyebrow">VETERINARIAN SETUP</span><h2>Your Professional Profile</h2><p>Enter your display information for this session.</p></div></div>
<div class="content-card form-card"><form class="row g-3" id="vetForm"><div class="col-md-6"><label class="form-label">Doctor Name</label><input class="form-control" id="vetName" placeholder="e.g. Dr. Ayesha Khan" required=""/></div><div class="col-md-6"><label class="form-label">Specialization</label><input class="form-control" id="vetSpecialization" placeholder="e.g. Small Animal Medicine &amp; Surgery" required=""/></div><div class="col-12"><label class="form-label">Contact Information</label><input class="form-control" id="vetContact" placeholder="e.g. +92 300 1234567 or vet@example.com" required=""/></div><div class="col-12"><label class="form-label">Display Image URL (optional)</label><input class="form-control" id="vetImage" placeholder="https://example.com/doctor-photo.jpg"/></div><div class="col-12"><button class="btn btn-primary" type="submit">Save Profile <i class="bi bi-check2"></i></button></div></form></div>
</section>
<section class="portal-view" id="vetProfileView"><div id="vetProfileContent"></div></section>
<!-- APPOINTMENT SLOTS -->
<section class="portal-view" id="appointmentsView">
<div class="page-intro"><div><span class="eyebrow">SCHEDULE OVERVIEW</span><h2>Appointment Slots</h2><p>Overview of booked appointments and open slots.</p></div></div>
<div class="row g-4" id="appointmentsContent"></div>
</section>
<!-- MEDICAL HISTORY & TREATMENTS -->
<section class="portal-view" id="medicalView">
<div class="page-intro">
<div>
<span class="eyebrow">CASE STUDIES &amp; CLINICAL RECORDS</span>
<h2>Medical History Records</h2>
<p>Complete pet patient medical records loaded dynamically from medical-history.json.</p>
</div>
</div>
<div class="filters-bar content-card mb-4">
<input class="form-control" id="medicalSearch" placeholder="Search by pet name, owner, doctor, or diagnosis..."/>
</div>
<div class="row g-4" id="medicalGrid"></div>
<div class="page-intro mt-5">
<div>
<span class="eyebrow">CARE JOURNAL</span>
<h2>Treatment Records</h2>
<p>Tracked treatments, vaccinations, checkups and recovery status from treatments.json.</p>
</div>
</div>
<div class="row g-4" id="treatmentsGrid"></div>
</section>
<!-- PET ADOPTION -->
<section class="portal-view" id="adoptionView">
<div class="page-intro">
<div>
<span class="eyebrow">FIND A FOREVER HOME</span>
<h2>Adoptable Pets</h2>
<p>Browse dogs, cats, and rabbits waiting for loving families. Loaded from pets.json.</p>
</div>
</div>
<div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
<div class="filter-pills" id="petFilters">
<button class="active" data-filter="All">All Pets</button>
<button data-filter="Dog"><i class="bi bi-tag-fill me-1"></i>Dogs</button>
<button data-filter="Cat"><i class="bi bi-tag-fill me-1"></i>Cats</button>
<button data-filter="Rabbit"><i class="bi bi-tag-fill me-1"></i>Rabbits</button>
</div>
<div class="d-flex gap-2">
<select class="form-select form-select-sm" id="petStatusFilter" style="min-width: 170px;">
<option value="All">All Statuses</option>
<option value="Available">Available</option>
<option value="Looking for Home">Looking for Home</option>
<option value="Adopted">Adopted</option>
</select>
</div>
</div>
<div class="row g-4" id="adoptionGrid"></div>
</section>
<!-- SUCCESS STORIES & EVENTS -->
<section class="portal-view" id="storiesView">
<div class="page-intro">
<div>
<span class="eyebrow">HAPPY ENDINGS</span>
<h2>Success Stories</h2>
<p>Celebrating warm adoption journeys and forever families.</p>
</div>
</div>
<div class="row g-4" id="storiesGrid"></div>
</section>
<section class="portal-view" id="eventsView">
<div class="page-intro">
<div>
<span class="eyebrow">COMMUNITY EVENTS</span>
<h2>Upcoming Announcements</h2>
<p>Community pet events, adoption fairs, and free vaccination drives in Karachi.</p>
</div>
</div>
<div class="row g-4" id="eventsGrid"></div>
</section>
<!-- ANIMAL SHELTER CONTACT -->
<section class="portal-view" id="shelterContactView">
<div class="page-intro">
<div>
<span class="eyebrow">SHELTER &amp; ADOPTION SANCTUARY</span>
<h2>FurEver Rescue Sanctuary</h2>
<p>Official sanctuary helpline, visiting hours, volunteer coordinators and rescue intake desk.</p>
</div>
</div>
<div class="row g-4 mb-4">
<div class="col-lg-6">
<div class="content-card h-100">
<h5 class="fw-bold mb-3"><i class="bi bi-building-fill-check text-primary me-2"></i>Sanctuary Contact Details</h5>
<div class="contact-list">
<div>
<i class="bi bi-geo-alt-fill text-primary"></i>
<span><b>Sanctuary Campus</b><small>Plot 18-C, Korangi Creek Road, Karachi, Pakistan</small></span>
</div>
<div>
<i class="bi bi-telephone-fill text-primary"></i>
<span><b>Adoption &amp; Foster Desk</b><small><a href="tel:+923017004412">+92 301 700 4412</a> (11:00 AM – 6:00 PM Daily)</small></span>
</div>
<div>
<i class="bi bi-envelope-fill text-primary"></i>
<span><b>Official Email</b><small><a href="mailto:sanctuary@furevercare.example">sanctuary@furevercare.example</a></small></span>
</div>
<div>
<i class="bi bi-clock-fill text-primary"></i>
<span><b>Visiting &amp; Meetup Hours</b><small>Monday to Sunday · 11:00 AM – 6:00 PM</small></span>
</div>
<div>
<i class="bi bi-truck-front-fill text-primary"></i>
<span><b>24/7 Rescue Dispatch Ambulance</b><small><a href="tel:+923000000003">+92 300 000 0003</a></small></span>
</div>
</div>
</div>
</div>
<div class="col-lg-6">
<div class="content-card h-100">
<h5 class="fw-bold mb-3"><i class="bi bi-send-fill text-primary me-2"></i>Send Direct Message to Sanctuary</h5>
<form id="shelterInquiryForm" class="row g-3" onsubmit="event.preventDefault();showToast('Thank you! Your shelter inquiry has been sent to our rescue team.');this.reset();">
<div class="col-md-6">
<label class="form-label">Your Name</label>
<input class="form-control" id="shelterInquiryName" placeholder="e.g. Ayesha Khan" required=""/>
</div>
<div class="col-md-6">
<label class="form-label">Phone / Email</label>
<input class="form-control" id="shelterInquiryContact" placeholder="e.g. 0300-1234567" required=""/>
</div>
<div class="col-12">
<label class="form-label">Inquiry Subject</label>
<select class="form-select" id="shelterInquiryType">
<option value="Pet Adoption Meetup">Pet Adoption Meetup</option>
<option value="Foster Program Volunteer">Foster Program Volunteer</option>
<option value="Report Injured Animal">Report Injured / Stray Animal</option>
<option value="Donation &amp; Supplies">Donation &amp; Supplies</option>
<option value="General Question">General Question</option>
</select>
</div>
<div class="col-12">
<label class="form-label">Message Details</label>
<textarea class="form-control" rows="3" placeholder="Tell us about the pet you'd like to meet, adoption questions, or how you want to support..." required=""></textarea>
</div>
<div class="col-12">
<button class="btn btn-primary w-100" type="submit">Send Message to Sanctuary <i class="bi bi-send-fill ms-1"></i></button>
</div>
</form>
</div>
</div>
</div>
</section>
</div>
</div>
</section>
<!-- PET DETAILS BOOTSTRAP MODAL -->
<div class="modal fade" id="petModal" tabindex="-1" aria-labelledby="petModalTitle" aria-hidden="true">
  <div class="modal-dialog modal-lg modal-dialog-centered">
    <div class="modal-content border-0 rounded-4 shadow">
      <div class="modal-header border-0 pb-0">
        <h5 class="modal-title fw-bold" id="petModalTitle">Pet Details</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" title="Close" id="petModalCloseBtn" onclick="closePetModal()"></button>
      </div>
      <div class="modal-body p-4" id="petModalBody"></div>
    </div>
  </div>
</div>
<!-- LIVE NOTIFICATION TOAST -->
<div id="toast" class="app-toast" role="alert" aria-live="polite"></div>
</main>
`;
