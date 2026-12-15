// ==========================================
// 1. SUPABASE DATABASE CONFIGURATION
// ==========================================
const SUPABASE_URL = 'https://znsyddhfqdiejkqukekf.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_yEIOgwKiFZ9cHk2LcGJWVg_W7frEwqM';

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
// 3. LEGAL MODALS (Impressum & Datenschutz)
// ==========================================
function openLegal(type) {
    const modal = document.getElementById('legalModal');
    const body = document.getElementById('legalModalBody');
    const template = document.getElementById('tpl-' + type);

    if (!modal || !body || !template) return;

    body.innerHTML = '';
    body.appendChild(template.content.cloneNode(true));
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLegal() {
    const modal = document.getElementById('legalModal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
}

// Modal schließen bei Klick auf den Hintergrund
document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('legalModal');
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeLegal();
        });
    }

    // ESC-Taste schließt das Modal
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeLegal();
    });
});

// ==========================================
// 4. FORM SUBMISSION TO DATABASE
// ==========================================
document.getElementById('enquiryForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const btn = document.getElementById('submitBtn');

    // 1. Collect all checked services into an array
    const checkboxes = document.querySelectorAll('input[name="dienstleistungen"]:checked');
    const selectedServices = Array.from(checkboxes).map(cb => cb.value);

    // 2. Validation: Ensure at least one service is selected
    if (selectedServices.length === 0) {
        alert("Bitte wählen Sie mindestens eine Dienstleistung aus.");
        return;
    }

    btn.innerText = "Wird gesendet...";
    btn.disabled = true;

    // 3. Gather all form data
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefon: document.getElementById('phone').value.trim(),
        dienstleistungen: selectedServices,
        nachricht: document.getElementById('message').value.trim()
    };

    try {
        // 4. Insert data into Supabase
        const { data, error } = await supabaseClient
            .from('anfragen')
            .insert([formData]);

        if (error) throw error;

        // Success state
        this.style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';

    } catch (error) {
        console.error('Error saving to database:', error);

        // Freundlichere Fehlermeldung mit konkretem Hinweis
        let userMessage = "Es gab ein technisches Problem beim Speichern Ihrer Anfrage. " +
            "Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt per Telefon/E-Mail.";

        if (error.code === '42501' || (error.message && error.message.includes('row-level security'))) {
            userMessage = "Die Anfrage konnte nicht gespeichert werden, weil die Datenbankberechtigungen " +
                "noch nicht vollständig eingerichtet sind. Bitte kontaktieren Sie uns vorübergehend " +
                "direkt per Telefon oder E-Mail.";
        }

        alert(userMessage);
        btn.innerText = "Kostenlos anfragen";
        btn.disabled = false;
    }
});
