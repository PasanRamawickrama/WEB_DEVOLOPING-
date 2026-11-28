// 1. DARK MODE TOGGLE (ඩාර්ක් මෝඩ් වැඩසටහන)
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        themeToggle.textContent = '☀️ Light Mode';
    } else {
        themeToggle.textContent = '🌙 Dark Mode';
    }
});


// 2. FORM SUBMISSION & PARTICIPANT LIST WITH LOCALSTORAGE
const regForm = document.getElementById('reg-form');
const participantsList = document.getElementById('participants-list');

// පද්ධතිය මුලින්ම වැඩ කරන කොට පෙන්වන්න ඕන Sample දත්ත දෙක (WhatsApp Image 2026-06-19 at 12.34.57.jpeg එකේ තියෙන විදිහට)


// බ්‍රවුසර් එකේ මතකයෙන් (LocalStorage) කලින් සේව් කරපු දත්ත ලබා ගැනීම. 
// කිසිම දත්තයක් නැත්නම් විතරක් උඩ තියෙන sample දත්ත දෙක ලබා ගනී.
let participants = JSON.parse(localStorage.getItem('event_participants')) || defaultParticipants;

// එකතු කරන හැම දත්තයක්ම ලස්සනට HTML ලැයිස්තුවක් (List Item) විදිහට පිටුවට දාන Function එක
function displayParticipant(user) {
    const li = document.createElement('li');
    li.innerHTML = `
        <strong>${user.name}</strong><br>
        ID: ${user.id}<br>
        Email: ${user.email}<br>
        Event: ${user.event}
    `;
    participantsList.appendChild(li);
}

// වෙබ් පිටුව Load වන විට මතකයේ ඇති සියලුම දත්ත (කලින් දාපුවා සහ අලුත් ඒවා ඔක්කොම) එක පෙළට පෙන්වීම
function renderAllParticipants() {
    participantsList.innerHTML = ""; // කලින් තිබ්බ ලැයිස්තුව සුද්ධ කරයි
    participants.forEach(displayParticipant); // ඔක්කොම දත්ත පේළියෙන් පේළියට දමයි
}

// මුලින්ම තියෙන දත්ත ටික screen එකේ පෙන්වමු
renderAllParticipants();


// "Register" බටන් එක click කරලා Form එක Submit කරන විට ක්‍රියාත්මක වන කොටස
regForm.addEventListener('submit', (e) => {
    e.preventDefault(); // බටන් එක එබූ විට පිටුව refresh වීම වලක්වයි

    // Form එකේ input field වලින් ඔයා ඇතුළත් කරපු අලුත් දත්ත ටික ලබා ගැනීම
    const newUser = {
        name: document.getElementById('name').value,
        id: document.getElementById('student-id').value,
        email: document.getElementById('email').value,
        event: document.getElementById('event-select').value
    };

    // [ප්‍රධාන කොටස]: අලුත් දත්ත ටික පරණ දත්ත ලැයිස්තුව අගට එකතු කිරීම (Push)
    participants.push(newUser);

    // අලුත් ලැයිස්තුව බ්‍රවුසර් එකේ මතකයට (LocalStorage) සේව් කිරීම. 
    // මේ නිසා page එක refresh කරත් දත්ත මැකෙන්නේ නැත!
    localStorage.setItem('event_participants', JSON.stringify(participants));

    // අලුතින් එකතු වුණු කෙනාත් එක්කම මුළු ලැයිස්තුවම නැවත screen එකේ පෙන්වීම
    renderAllParticipants();

    // ඊළඟ කෙනාගේ දත්ත දාන්න ලේසි වෙන්න Form එක හිස් කිරීම (Clear)
    regForm.reset();
});