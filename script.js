// Get DOM elements
const noteTitleInput = document.getElementById('noteTitle');
const noteContentInput = document.getElementById('noteContent');
const saveButton = document.getElementById('saveButton');
const cancelButton = document.getElementById('cancelButton');
const notesList = document.getElementById('notesList');

let editingNoteId = null;

// Load notes from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    displayNotes();
});

// Save or update note
saveButton.addEventListener('click', () => {
    const title = noteTitleInput.value.trim();
    const content = noteContentInput.value.trim();
    
    if (title === '' || content === '') {
        alert('Please fill in both title and content');
        return;
    }
    
    // Get existing notes from localStorage
    const notes = getNotesFromStorage();
    
    if (editingNoteId !== null) {
        // Update existing note
        const noteIndex = notes.findIndex(note => note.id === editingNoteId);
        if (noteIndex !== -1) {
            notes[noteIndex].title = title;
            notes[noteIndex].content = content;
            notes[noteIndex].date = new Date().toLocaleString();
        }
        editingNoteId = null;
        saveButton.textContent = 'Save Note';
        cancelButton.style.display = 'none';
    } else {
        // Create new note object
        const newNote = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleString()
        };
        
        // Add new note to array
        notes.push(newNote);
    }
    
    // Save back to localStorage
    localStorage.setItem('notes', JSON.stringify(notes));
    
    // Clear input fields
    noteTitleInput.value = '';
    noteContentInput.value = '';
    
    // Refresh display
    displayNotes();
});

// Cancel edit
cancelButton.addEventListener('click', () => {
    editingNoteId = null;
    noteTitleInput.value = '';
    noteContentInput.value = '';
    saveButton.textContent = 'Save Note';
    cancelButton.style.display = 'none';
});

// Delete note
function deleteNote(noteId) {
    if (confirm('Are you sure you want to delete this note?')) {
        const notes = getNotesFromStorage();
        const filteredNotes = notes.filter(note => note.id !== noteId);
        localStorage.setItem('notes', JSON.stringify(filteredNotes));
        displayNotes();
        
        // If we were editing this note, cancel edit mode
        if (editingNoteId === noteId) {
            editingNoteId = null;
            noteTitleInput.value = '';
            noteContentInput.value = '';
            saveButton.textContent = 'Save Note';
            cancelButton.style.display = 'none';
        }
    }
}

// Edit note
function editNote(noteId) {
    const notes = getNotesFromStorage();
    const note = notes.find(n => n.id === noteId);
    
    if (note) {
        editingNoteId = noteId;
        noteTitleInput.value = note.title;
        noteContentInput.value = note.content;
        saveButton.textContent = 'Update Note';
        cancelButton.style.display = 'block';
        
        // Scroll to form
        document.querySelector('.note-form').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Get notes from localStorage
function getNotesFromStorage() {
    const notesJSON = localStorage.getItem('notes');
    return notesJSON ? JSON.parse(notesJSON) : [];
}

// Display all notes
function displayNotes() {
    const notes = getNotesFromStorage();
    
    if (notes.length === 0) {
        notesList.innerHTML = '<p class="empty-message">No notes yet. Create your first note above!</p>';
        return;
    }
    
    // Reverse to show newest first
    notes.reverse();
    
    notesList.innerHTML = notes.map(note => `
        <div class="note-item">
            <div class="note-header">
                <h3>${escapeHtml(note.title)}</h3>
                <div class="note-actions">
                    <button class="edit-button" onclick="editNote(${note.id})">Edit</button>
                    <button class="delete-button" onclick="deleteNote(${note.id})">Delete</button>
                </div>
            </div>
            <p>${escapeHtml(note.content)}</p>
            <div class="note-date">${note.date}</div>
        </div>
    `).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
