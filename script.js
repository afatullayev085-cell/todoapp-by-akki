import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc, query, orderBy } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Firebase Config (Sənin layihən)
const firebaseConfig = {
  apiKey: "AIzaSyAdy0aVT-W9jCtOuiPQ-DWPIWUG5YZ6Ipk",
  authDomain: "to-do-app-7cae4.firebaseapp.com",
  projectId: "to-do-app-7cae4",
  storageBucket: "to-do-app-7cae4.firebasestorage.app",
  messagingSenderId: "496538602739",
  appId: "1:496538602739:web:ec17be7df08a6004da7b86"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const colRef = collection(db, 'tasks');

// Elementləri seçirik
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 1. Bazaya Yeni Tapşırıq Yazmaq
addBtn.addEventListener('click', async () => {
    const text = taskInput.value.trim();
    if (text !== "") {
        await addDoc(colRef, {
            name: text,
            completed: false,
            createdAt: new Date()
        });
        taskInput.value = "";
    }
});

// 2. Bazadan Məlumatları Oxumaq (Real-time)
// Tapşırıqları yaradılma tarixinə görə sıralayırıq
const q = query(colRef, orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {
    taskList.innerHTML = "";
    snapshot.docs.forEach(docData => {
        const task = docData.data();
        const id = docData.id;
        
        const li = document.createElement('li');
        li.className = `task-card ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="task-info">
                <h4>${task.name}</h4>
                <small>${task.completed ? "Tamamlandı" : "Gözləyir"}</small>
            </div>
            <div class="task-actions">
                <button class="check-btn" data-id="${id}">✔️</button>
                <button class="delete-btn" data-id="${id}">🗑️</button>
            </div>
        `;
        taskList.appendChild(li);

        // TAMAMLAMA (Update)
        li.querySelector('.check-btn').addEventListener('click', async () => {
            const docRef = doc(db, 'tasks', id);
            await updateDoc(docRef, {
                completed: !task.completed
            });
        });

        // SİLMƏ (Delete)
        li.querySelector('.delete-btn').addEventListener('click', async () => {
            const docRef = doc(db, 'tasks', id);
            await deleteDoc(docRef);
        });
    });
});