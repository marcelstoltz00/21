document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Scroll Progress Bar
    const progressBar = document.getElementById('progress-bar');
    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        const currentProgress = (window.pageYOffset / totalScroll) * 100;
        progressBar.style.width = `${currentProgress}%`;
    });

    // Form logic
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpDetails = document.getElementById('rsvp-details');
    const successMsg = document.getElementById('success-message');
    
    // Toggle RSVP state
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const songInput = document.getElementById('song-input');
    
    let isAttending = 'yes'; // default state

    const updateAttendingState = (status) => {
        isAttending = status;
        
        if (isAttending === 'yes') {
            btnYes.className = 'py-5 rounded-2xl font-black uppercase tracking-widest transition-all bg-white text-black scale-105 shadow-xl w-full';
            btnNo.className = 'py-5 rounded-2xl font-black uppercase tracking-widest transition-all bg-black/40 text-zinc-600 border border-white/5 w-full';
            rsvpDetails.classList.remove('hidden');
            songInput.required = true;
        } else {
            btnYes.className = 'py-5 rounded-2xl font-black uppercase tracking-widest transition-all bg-black/40 text-zinc-600 border border-white/5 w-full';
            btnNo.className = 'py-5 rounded-2xl font-black uppercase tracking-widest transition-all bg-zinc-700 text-zinc-100 scale-105 shadow-xl w-full';
            rsvpDetails.classList.add('hidden');
            songInput.required = false;
        }
    };

    btnYes.addEventListener('click', () => updateAttendingState('yes'));
    btnNo.addEventListener('click', () => updateAttendingState('no'));

    // Handle form submission
    rsvpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = rsvpForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        const formData = {
            name: document.getElementById('name-input').value,
            attending: isAttending,
            song: isAttending === 'yes' ? document.getElementById('song-input').value : 'N/A',
            dietary: isAttending === 'yes' ? document.getElementById('dietary-input').value : 'N/A'
        };

        try {
          
            const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzo5-iROA0r6rvDcsKTuiXH2Fskvy41U8-dgMShiL6CFlI4sROMo5xqo1f86tCNx69C-w/exec';
            
            await fetch(WEBHOOK_URL, {
                method: 'POST',
                // Google Apps script requires text/plain and no-cors for this method to work cleanly without preflight issues
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'text/plain;charset=utf-8',
                },
                body: JSON.stringify(formData)
            });

            // Hide form, show success message
            rsvpForm.classList.add('hidden');
            successMsg.classList.remove('hidden');

            // Update success message text
            const confirmMsg = document.getElementById('confirm-msg');
            if (isAttending === 'yes') {
                confirmMsg.textContent = "You're on the guest list. Get ready to party! 🪩";
            } else {
                confirmMsg.textContent = "We'll miss you on the dance floor! 🎵";
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });

    // Reset RSVP
    document.getElementById('change-rsvp').addEventListener('click', () => {
        rsvpForm.classList.remove('hidden');
        successMsg.classList.add('hidden');
    });
});
