// ==========================================
// 1. SUPABASE DATABASE CONFIGURATION
// ==========================================
// ⚠️ REPLACE these with the values from your existing script.js
const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-public-key-here';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ==========================================
// 2. INTERACTIVE UI (TABS)
// ==========================================
function openTab(tabName, btn) {
    let tabs = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    let buttons = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    document.getElementById(tabName).classList.add("active");
    btn.classList.add("active");
}

// ==========================================
// 3. LEGAL OVERLAY (IMPRESSUM / DATENSCHUTZ)
// ==========================================
function openLegal(type) {
    document.getElementById('impressumContent').style.display =
        (type === 'impressum') ? 'block' : 'none';
    document.getElementById('datenschutzContent').style.display =
        (type === 'datenschutz') ? 'block' : 'none';

    const overlay = document.getElementById('legalOverlay');
    overlay.classList.add('open');
    overlay.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    // Deep-link: so the user can share/bookmark #impressum or #datenschutz
    history.replaceState(null, '', '#' + type);
}

function closeLegal() {
    document.getElementById('legalOverlay').classList.remove('open');
    document.body.style.overflow = '';
    history.replaceState(null, '', location.pathname + location.search);
}

// Close overlay with Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLegal();
});

// Open overlay if the URL already contains #impressum or #datenschutz
window.addEventListener('load', function () {
    if (location.hash === '#impressum') openLegal('impressum');
    if (location.hash === '#datenschutz') openLegal('datenschutz');
});

// ==========================================
// 4. FORM SUBMISSION
// ==========================================
document.getElementById('enquiryForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const btn = document.getElementById('submitBtn');

    // Collect all checked services into an array
    const checkboxes = document.querySelectorAll('input[name="dienstleistungen"]:checked');
    const selectedServices = Array.from(checkboxes).map(cb => cb.value);

    // Validation: at least one service
    if (selectedServices.length === 0) {
        alert("Bitte wählen Sie mindestens eine Dienstleistung aus.");
        return;
    }

    btn.innerText = "Wird gesendet...";
    btn.disabled = true;

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        telefon: document.getElementById('phone').value,
        dienstleistungen: selectedServices,
        nachricht: document.getElementById('message').value
    };

    try {
        const { data, error } = await supabaseClient
            .from('anfragen')
            .insert([formData]);

        if (error) throw error;

        console.log("Daten erfolgreich gesendet!", data);

        document.getElementById('enquiryForm').style.display = 'none';
        const successDiv = document.getElementById('formSuccess');
        successDiv.style.display = 'block';
        successDiv.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Error saving to database:', error);
        alert("Datenbank-Fehler: " + error.message);
        btn.innerText = "Kostenlos anfragen";
        btn.disabled = false;
    }
});