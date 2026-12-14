// ==========================================
// 1. SUPABASE DATABASE CONFIGURATION
// ==========================================
const SUPABASE_URL = 'https://tsjxtqsaevcwhjnnaune.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_0njlWi7sachPRyWGARiYeQ_trlEDPxx';

// Initialize Supabase client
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
// 3. FORM SUBMISSION TO DATABASE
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

    // 3. Gather all form data (matching German SQL column names)
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        telefon: document.getElementById('phone').value,
        dienstleistungen: selectedServices,
        nachricht: document.getElementById('message').value
    };

    console.log('Submitting formData to:', SUPABASE_URL, formData);

    try {
        // 4. Insert data into Supabase table 'anfragen'
        const { data, error } = await supabaseClient
            .from('anfragen')
            .insert([formData]);

        console.log('Supabase response:', { data, error });

        if (error) throw error;

        // Success state
        this.style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';

    } catch (error) {
        console.error('Error saving to database:', error);
        alert("Datenbank-Fehler: " + error.message);

        btn.innerText = "Kostenlos anfragen";
        btn.disabled = false;
    }
});