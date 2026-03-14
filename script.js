document.addEventListener('DOMContentLoaded', () => {
    // Make sure we have the elements
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const loginBtn = document.getElementById('login-btn');
    const loginPage = document.getElementById('login-page');
    const dashboardPage = document.getElementById('dashboard-page');
    const dialogOverlay = document.getElementById('dialog-overlay');
    const dialogMessage = document.getElementById('dialog-message');
    const dialogBtnRed = document.getElementById('dialog-btn-red');
    const dialogBtnGreen = document.getElementById('dialog-btn-green');
    const logoutBtn = document.getElementById('logout-btn');
    const loginEmail = document.getElementById('login-email');
    const loginPassword = document.getElementById('login-password');

    // ==========================================
    // FEATURE: Broken Dark/Light Mode Toggle
    // UX violated: Predictability
    // ==========================================
    themeToggle.addEventListener('click', () => {
        // Reversed behavior:
        // Clicking 'Dark Mode' switches to Light Mode (removes dark-mode).
        // Clicking 'Light Mode' switches to Dark Mode (adds dark-mode).
        if (themeToggle.textContent === 'Dark Mode') {
            body.classList.remove('dark-mode');
            themeToggle.textContent = 'Light Mode';
        } else {
            body.classList.add('dark-mode');
            themeToggle.textContent = 'Dark Mode';
        }
    });

    // ==========================================
    // FEATURE: Troll Login Screen
    // UX violated: Predictability, User Control, Color Semantics
    // ==========================================
    let loginAttempts = 0;

    loginBtn.addEventListener('mouseenter', () => {
        // CORRECTION 1: Only move if both fields contain text
        if (loginEmail.value.trim() !== '' && loginPassword.value.trim() !== '') {
            if (loginAttempts < 4) {
                // Button escapes cursor (Longer distance: 400px x 200px span)
                const randX = (Math.random() - 0.5) * 400;
                const randY = (Math.random() - 0.5) * 200;
                loginBtn.style.transform = `translate(${randX}px, ${randY}px)`;
                loginAttempts++;
            }
        }
    });

    loginBtn.addEventListener('click', () => {
        // CORRECTION 1: Check attempts and empty fields before login
        if (loginEmail.value.trim() !== '' && loginPassword.value.trim() !== '') {
            if (loginAttempts >= 4) {
                showDialog(
                    "Do you seriously need a trip?",
                    "OK",      // OK button (Red)
                    "Cancel",  // Cancel button (Green)
                    () => {    // OK callback (Red button) -> Success!
                        dialogOverlay.classList.add('hidden');
                        loginPage.classList.add('hidden');
                        dashboardPage.classList.remove('hidden');
                    },
                    () => {    // Cancel callback (Green button) -> Rejected!
                        alert("Trip cancelled successfully.");
                        dialogOverlay.classList.add('hidden');
                    }
                );
            }
        }
    });

    function showDialog(message, redText, greenText, redCallback, greenCallback) {
        dialogMessage.textContent = message;

        dialogBtnRed.textContent = redText;
        dialogBtnGreen.textContent = greenText;

        // Strip previous event listeners by cloning
        const newRed = dialogBtnRed.cloneNode(true);
        const newGreen = dialogBtnGreen.cloneNode(true);
        dialogBtnRed.parentNode.replaceChild(newRed, dialogBtnRed);
        dialogBtnGreen.parentNode.replaceChild(newGreen, dialogBtnGreen);

        newRed.addEventListener('click', redCallback);
        newGreen.addEventListener('click', greenCallback);

        dialogOverlay.classList.remove('hidden');
    }

    // ==========================================
    // FEATURE: Reversed Scroll
    // UX violated: Natural mapping
    // ==========================================
    window.addEventListener('wheel', (e) => {
        if (!dashboardPage.classList.contains('hidden')) {
            e.preventDefault();
            window.scrollBy({
                top: -e.deltaY, // Reversed direction
                behavior: 'auto'
            });
        }
    }, { passive: false });

    // ==========================================
    // FEATURE: Navigation That Lies
    // UX violated: Consistency and mapping
    // ==========================================
    const lies = {
        'nav-flights': 'hotels-section',
        'nav-hotels': 'packages-section',
        'nav-packages': 'flights-section',
        'nav-destinations': 'destinations-section' // CORRECTION 4: Destination actually goes to map now
    };

    Object.keys(lies).forEach(id => {
        const lnk = document.getElementById(id);
        if (lnk) {
            lnk.addEventListener('click', (e) => {
                e.preventDefault();
                let targetId = lies[id];
                if (Array.isArray(targetId)) {
                    targetId = targetId[Math.floor(Math.random() * targetId.length)];
                }
                document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
            });
        }
    });

    // Destination search jumps to map
    const destSuggestions = document.querySelectorAll('.dest-suggestion');
    destSuggestions.forEach(span => {
        span.addEventListener('click', () => {
            const input = document.getElementById('destination-search');
            input.value = span.textContent;
            document.getElementById('destinations-section').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // CORRECTION 2: Search button functionality
    const heroSearchBtn = document.getElementById('hero-search-btn');
    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', () => {
            document.getElementById('flights-section').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ==========================================
    // FEATURE: Hotel to Flight Connection (Phase 3)
    // UX violated: Misdirection (sort of)
    // ==========================================
    const bookHotelBtns = document.querySelectorAll('.book-hotel-btn');
    const hotelFlightMessage = document.getElementById('hotel-flight-message');

    bookHotelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Unhide message
            hotelFlightMessage.classList.remove('hidden');
            // Scroll to flights
            document.getElementById('flights-section').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // ==========================================
    // FEATURE: Map That Moves
    // UX violated: Interaction stability
    // ==========================================
    const markers = document.querySelectorAll('.map-marker');
    markers.forEach(marker => {
        marker.addEventListener('mouseenter', () => {
            const shiftX = (Math.random() < 0.5 ? -1 : 1) * (Math.random() * 40 + 20);
            const shiftY = (Math.random() < 0.5 ? -1 : 1) * (Math.random() * 40 + 20);
            marker.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
        });
    });

    // ==========================================
    // FEATURE: Flight Prices That Change on Hover & Troll Buttons
    // UX violated: Trust and consistency
    // ==========================================
    const flightPrices = document.querySelectorAll('.flight-price');
    flightPrices.forEach(priceEl => {
        const basePrice = parseInt(priceEl.dataset.base);
        priceEl.addEventListener('mouseenter', () => {
            const multi = Math.random() * 2 + 0.5; // multiplier 0.5x to 2.5x
            const newPrice = Math.floor(basePrice * multi / 1000) * 1000;
            priceEl.innerHTML = `&#8377;${newPrice.toLocaleString('en-IN')}`;
        });
    });

    // CORRECTION 3: Reversed button meaning
    const confirmBtns = document.querySelectorAll('.flight-btn-confirm');
    confirmBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            alert("Booking cancelled successfully.");
        });
    });

    const cancelBtns = document.querySelectorAll('.flight-btn-cancel');
    cancelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            alert("Flight successfully booked.");
        });
    });

    // ==========================================
    // FEATURE: Confusing Seat Selection
    // UX violated: Predictability and Feedback
    // ==========================================
    const seatGrid = document.getElementById('seat-grid');
    const seatMessage = document.getElementById('seat-message');
    const seatMap = [];
    const rows = ['1', '2', '3', '4', '5'];
    const cols = ['A', 'B', 'C', 'D', 'E', 'F'];

    rows.forEach(r => {
        cols.forEach(c => {
            const seat = document.createElement('div');
            seat.className = 'seat';
            seat.textContent = `${r}${c}`;
            seatGrid.appendChild(seat);
            seatMap.push(seat);
        });
    });

    let seatsClicked = 0;
    seatGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('seat')) {
            seatsClicked++;
            if (seatsClicked >= 5) {
                seatMessage.textContent = "No more seats available. Please logout and try again.";
                seatMessage.classList.remove('hidden');
                return;
            }

            // Remove all selected
            seatMap.forEach(s => s.classList.remove('selected'));

            // Highlight a random seat that is NOT the one clicked
            let randomSeat;
            do {
                randomSeat = seatMap[Math.floor(Math.random() * seatMap.length)];
            } while (randomSeat === e.target);

            randomSeat.classList.add('selected');
        }
    });

    // ==========================================
    // FEATURE: Flying Logout Button
    // UX violated: User Control
    // ==========================================
    let logoutAttempts = 0;

    logoutBtn.addEventListener('mouseenter', () => {
        // CORRECTION Phase 4: Escape into escape-zone below the hero search
        // Horizontal: +/- 150px
        // Vertical: Downward only up to 200px
        if (logoutAttempts < 3) {

            // Random horizontal shift +/- 150px
            let shiftX = (Math.random() - 0.5) * 300;

            // Random vertical shift ONLY DOWNWARDS between 50px and 200px
            let shiftY = Math.random() * 150 + 50;

            // Clamp vertical to never go above original position:
            if (shiftY < 0) shiftY = 0;

            logoutBtn.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
            logoutAttempts++;
        }
    });

    logoutBtn.addEventListener('click', () => {
        if (logoutAttempts >= 3) {
            showDialog(
                "Do you really don't need a trip?",
                "Yes", // red
                "No",  // green
                () => { // Yes callback -> Logs out!
                    dialogOverlay.classList.add('hidden');
                    dashboardPage.classList.add('hidden');
                    loginPage.classList.remove('hidden');

                    // CORRECTION 6: Reset counters and states for a full loop
                    loginAttempts = 0;
                    loginBtn.style.transform = 'translate(0,0)';
                    loginEmail.value = '';
                    loginPassword.value = '';
                    logoutAttempts = 0;
                    logoutBtn.style.transform = 'translate(0,0)';
                    seatMessage.classList.add('hidden');
                    seatsClicked = 0;
                    seatMap.forEach(s => s.classList.remove('selected'));

                    // Reset scroll position
                    window.scrollTo(0, 0);

                    // Alert message for successful logout
                    setTimeout(() => {
                        alert("You escaped LostTrip.");
                    }, 100);
                },
                () => { // No callback -> Return to dashboard
                    dialogOverlay.classList.add('hidden');
                    // Reset logout attempts so behavior loops
                    logoutAttempts = 0;
                    logoutBtn.style.transform = 'translate(0,0)';
                }
            );
        }
    });
});
