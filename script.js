// ==========================================
// 1. SUPABASE DATABASE CONFIGURATION
// ==========================================
// REPLACE these with your actual Supabase credentials from Step 1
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
// FORM SUBMISSION TO DATABASE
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

    // 3. Gather all form data (matching the German SQL column names)
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        telefon: document.getElementById('phone').value,
        dienstleistungen: selectedServices, // The array of selected services
        nachricht: document.getElementById('message').value
    };

    try {
        // 4. Insert data into Supabase (matching the German table name 'anfragen')
        const { data, error } = await supabaseClient
            .from('anfragen')
            .insert([formData]);

        if (error) throw error;

        // Success state
        this.style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';

    } catch (error) {
        console.error('Error saving to database:', error);
        // THIS IS THE NEW LINE:
        alert("Datenbank-Fehler: " + error.message); 
        
        btn.innerText = "Kostenlos anfragen";
        btn.disabled = false;
    }

    // ... inside your form submit event listener ...

const formData = {
    name: document.getElementById('name').value,
    // ... other fields
};

console.log('Supabase URL:', SUPABASE_URL);
console.log('Submitting formData:', formData);

try {
    const { data, error } = await supabaseClient
        .from('anfragen')
        .insert([formData]);

    console.log('Supabase response data:', data);
    console.log('Supabase response error:', error);

    if (error) throw error;
    // ... success handling
} catch (error) {
    console.error('Full error object:', error);
    // ... your current error handling
}
});
