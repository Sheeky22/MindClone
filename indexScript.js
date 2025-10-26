const journalForm = document.getElementById("journalForm")
const entry = document.getElementById("entry")
const journalEntries = document.getElementById("journalEntries")
const clearBtn = document.getElementById("clear")
const entryTime = document.getElementById("entryTime")

function getEntries() {
    const savedEntries = localStorage.getItem("savedEntries")
    return savedEntries ? JSON.parse(savedEntries) : [];
}

function saveEntries(entries) {
    localStorage.setItem("savedEntries", JSON.stringify(entries))
}

function renderEntries() {
    const entries = getEntries();
    journalEntries.innerHTML = "";
    entryTime.innerHTML = "";
    entries.reverse().forEach(element => {
        const entryContent = document.createElement("h3");
        entryContent.textContent = element.content;
        const entryDate = document.createElement("h4")
        const date = new Date(element.date);
        entryDate.textContent = date.toLocaleString();
        journalEntries.appendChild(entryContent);
        console.log(element.content);
        entryTime.appendChild(entryDate)

    });
}

function clearEntries() {
    localStorage.removeItem("savedEntries");
}



journalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (entry.value && entry.value.trim() !== "") {
        console.log("Hey")
        const content = entry.value;
        const newEntry = { content: content, date: new Date().toISOString() }
        const currentEntry = getEntries();
        currentEntry.push(newEntry)
        saveEntries(currentEntry)
        renderEntries()
        entry.value = "";
    }

})

clearBtn.addEventListener('click', () => {
    console.log("Removed!")
    clearEntries();
    renderEntries();
})
renderEntries()