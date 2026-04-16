// ==========================================
// APPOINTMENT PAGE - BOOKING SYSTEM
// ==========================================

let bookingData = {
    service: null,
    serviceName: '',
    date: null,
    time: null,
    duration: 60
};

let currentStep = 1;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDateElement = null;

// === STEP NAVIGATION ===
function goToStep(stepNumber) {
    // Nascondi tutti gli step
    document.querySelectorAll('.booking-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Mostra lo step richiesto
    const targetStep = document.getElementById('step' + stepNumber);
    if (targetStep) {
        targetStep.classList.add('active');
        currentStep = stepNumber;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// === STEP 1: SERVICE SELECTION ===
document.addEventListener('DOMContentLoaded', function() {
    
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        const selectBtn = card.querySelector('.btn-select');
        
        selectBtn.addEventListener('click', function() {
            const serviceType = card.dataset.service;
            const serviceName = card.querySelector('h3').textContent;
            
            // Salva dati servizio
            bookingData.service = serviceType;
            bookingData.serviceName = serviceName;
            
            // Imposta durata in base al servizio
            switch(serviceType) {
                case 'sacco':
                    bookingData.duration = 60;
                    break;
                case 'lezione':
                    bookingData.duration = 90;
                    break;
                case 'sparring':
                    bookingData.duration = 60;
                    break;
                case 'personal':
                    bookingData.duration = 60;
                    break;
            }
            
            // Mostra servizio selezionato nello step 2
            document.getElementById('selectedServiceName').textContent = serviceName;
            
            // Vai allo step 2
            goToStep(2);
            
            // Genera calendario
            generateCalendar();
        });
    });

    // === STEP 2: CALENDAR & TIMESLOTS ===
    
    // Navigation calendario
    document.getElementById('prevMonth')?.addEventListener('click', function() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        generateCalendar();
    });
    
    document.getElementById('nextMonth')?.addEventListener('click', function() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        generateCalendar();
    });

    // Confirm date & time button
    document.getElementById('confirmDateTimeBtn')?.addEventListener('click', function() {
        if (bookingData.date && bookingData.time) {
            // Popola dati conferma
            document.getElementById('confirmService').textContent = bookingData.serviceName;
            document.getElementById('confirmDate').textContent = formatDate(bookingData.date);
            document.getElementById('confirmTime').textContent = bookingData.time;
            document.getElementById('confirmDuration').textContent = bookingData.duration + ' minuti';
            
            // Vai allo step 3
            goToStep(3);
        }
    });

    // === STEP 3: FINAL CONFIRMATION ===
    
    document.getElementById('finalConfirmBtn')?.addEventListener('click', function() {
        const userName = document.getElementById('userName').value;
        const userSurname = document.getElementById('userSurname').value;
        const userEmail = document.getElementById('userEmail').value;
        const userPhone = document.getElementById('userPhone').value;
        
        if (userName && userSurname && userEmail && userPhone) {
            // Simulazione invio dati
            console.log('Prenotazione confermata:', {
                ...bookingData,
                user: { userName, userSurname, userEmail, userPhone }
            });
            
            // Mostra success
            goToStep('Success');
        } else {
            alert('Compila tutti i campi obbligatori');
        }
    });

});

// === CALENDAR FUNCTIONS ===

function generateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const monthNames = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
                       'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
    
    // Update month display
    document.getElementById('currentMonth').textContent = monthNames[currentMonth] + ' ' + currentYear;
    
    // Clear grid
    calendarGrid.innerHTML = '';
    
    // Get first day of month
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today = new Date();
    
    // Days of week header
    const daysOfWeek = ['D', 'L', 'M', 'M', 'G', 'V', 'S'];
    daysOfWeek.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day-header';
        dayHeader.textContent = day;
        dayHeader.style.fontWeight = '700';
        dayHeader.style.color = 'var(--color-accent)';
        dayHeader.style.padding = '10px';
        calendarGrid.appendChild(dayHeader);
    });
    
    // Empty cells before first day
    const startDay = firstDay === 0 ? 6 : firstDay - 1; // Adjust for Monday start
    for (let i = 0; i < startDay; i++) {
        const emptyCell = document.createElement('div');
        calendarGrid.appendChild(emptyCell);
    }
    
    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day';
        dayCell.textContent = day;
        
        const cellDate = new Date(currentYear, currentMonth, day);
        
        // Disable past dates
        if (cellDate < today.setHours(0, 0, 0, 0)) {
            dayCell.classList.add('disabled');
        } else {
            // Today highlight
            if (cellDate.toDateString() === new Date().toDateString()) {
                dayCell.classList.add('today');
            }
            
            // Click handler
            dayCell.addEventListener('click', function() {
                if (!this.classList.contains('disabled')) {
                    selectDate(cellDate, this);
                }
            });
        }
        
        calendarGrid.appendChild(dayCell);
    }
}

function selectDate(date, element) {
    // Remove previous selection
    if (selectedDateElement) {
        selectedDateElement.classList.remove('selected');
    }
    
    // Add new selection
    element.classList.add('selected');
    selectedDateElement = element;
    
    // Save date
    bookingData.date = date;
    
    // Update display
    document.getElementById('selectedDate').textContent = formatDate(date);
    
    // Generate timeslots
    generateTimeslots(date);
    
    // Reset time selection
    bookingData.time = null;
    document.getElementById('confirmDateTimeBtn').disabled = true;
}

function generateTimeslots(date) {
    const timeslotsGrid = document.getElementById('timeslotsGrid');
    timeslotsGrid.innerHTML = '';
    
    // Generate slots from 8:00 to 20:00
    const slots = [];
    for (let hour = 8; hour <= 20; hour++) {
        slots.push(`${hour.toString().padStart(2, '0')}:00`);
        if (hour < 20) {
            slots.push(`${hour.toString().padStart(2, '0')}:30`);
        }
    }
    
    // Some random booked slots for demo
    const bookedSlots = ['14:00', '15:30', '18:00'];
    
    slots.forEach(slot => {
        const timeslotBtn = document.createElement('div');
        timeslotBtn.className = 'timeslot';
        timeslotBtn.textContent = slot;
        
        if (bookedSlots.includes(slot)) {
            timeslotBtn.classList.add('booked');
        } else {
            timeslotBtn.addEventListener('click', function() {
                selectTime(slot, this);
            });
        }
        
        timeslotsGrid.appendChild(timeslotBtn);
    });
}

function selectTime(time, element) {
    // Remove previous selection
    document.querySelectorAll('.timeslot.selected').forEach(slot => {
        slot.classList.remove('selected');
    });
    
    // Add new selection
    element.classList.add('selected');
    
    // Save time
    bookingData.time = time;
    
    // Enable confirm button
    document.getElementById('confirmDateTimeBtn').disabled = false;
}

// === UTILITY FUNCTIONS ===

function formatDate(date) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('it-IT', options);
}

function resetBooking() {
    bookingData = {
        service: null,
        serviceName: '',
        date: null,
        time: null,
        duration: 60
    };
    
    // Reset form
    document.querySelectorAll('input').forEach(input => input.value = '');
    
    // Go to step 1
    goToStep(1);
}