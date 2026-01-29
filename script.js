// Emergency Alert Bracelet Simulation

document.addEventListener('DOMContentLoaded', function() {
    const emergencyBtn = document.getElementById('emergency-btn');
    const resetBtn = document.getElementById('reset-btn');
    const progressCircle = document.querySelector('.progress-circle circle');
    const homeScreen = document.getElementById('home-screen');
    const alertScreen = document.getElementById('alert-screen');
    const locationDisplay = document.getElementById('location-display');
    const locationCoords = document.getElementById('location-coords');
    const policeStation = document.getElementById('police-station');
    const hospital = document.getElementById('hospital');
    
    let holdTimer = null;
    let holdStart = 0;
    const holdDuration = 3000; // 3 seconds
    
    // Check if device supports geolocation
    if (!navigator.geolocation) {
        alert('Geolocation is not supported by this browser. This app requires GPS functionality.');
    }
    
    // Emergency button touch start
    emergencyBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        startHold();
    });
    
    emergencyBtn.addEventListener('mousedown', function(e) {
        e.preventDefault();
        startHold();
    });
    
    // Emergency button touch end
    emergencyBtn.addEventListener('touchend', function(e) {
        e.preventDefault();
        stopHold();
    });
    
    emergencyBtn.addEventListener('mouseup', function(e) {
        e.preventDefault();
        stopHold();
    });
    
    emergencyBtn.addEventListener('touchmove', function(e) {
        e.preventDefault();
        // Cancel if finger moves away from button
        stopHold();
    });
    
    function startHold() {
        emergencyBtn.classList.add('holding');
        holdStart = Date.now();
        
        // Start progress animation (3 seconds)
        progressCircle.classList.add('filling');
        
        holdTimer = setTimeout(() => {
            activateEmergencyAlert();
        }, holdDuration);
    }
    
    function stopHold() {
        clearTimeout(holdTimer);
        emergencyBtn.classList.remove('holding');
        progressCircle.classList.remove('filling');
    }
    
    function activateEmergencyAlert() {
        // Get user's location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function(position) {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    
                    // Display location
                    locationDisplay.textContent = 'Location acquired';
                    locationCoords.textContent = `Latitude: ${lat.toFixed(6)}, Longitude: ${lon.toFixed(6)}`;
                    
                    // Simulate nearest services (in real app, use reverse geocoding API)
                    policeStation.textContent = 'Main Police Station - 0.5 miles away';
                    hospital.textContent = 'General Hospital - 1.2 miles away';
                    
                    // Switch to alert screen
                    homeScreen.classList.remove('active');
                    alertScreen.classList.add('active');
                    
                    // In real implementation, this would send alerts to emergency services
                    console.log('EMERGENCY ALERT: Location sent to services');
                },
                function(error) {
                    locationDisplay.textContent = 'Location unavailable: ' + error.message;
                    locationCoords.textContent = 'Please enable GPS and try again';
                    
                    switchToAlertScreen();
                },
                { 
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        } else {
            locationDisplay.textContent = 'Geolocation not supported';
            locationCoords.textContent = 'This device does not support GPS';
            switchToAlertScreen();
        }
    }
    
    function switchToAlertScreen() {
        homeScreen.classList.remove('active');
        alertScreen.classList.add('active');
    }
    
    // Reset button
    resetBtn.addEventListener('click', function() {
        alertScreen.classList.remove('active');
        homeScreen.classList.add('active');
        locationDisplay.textContent = 'Getting location...';
        locationCoords.textContent = '';
    });
});