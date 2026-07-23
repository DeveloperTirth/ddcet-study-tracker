// DDCET Study Tracker App Logic

// Web Audio API Sound Generator for Dopamine Feedback
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playPop() {
    if (!this.enabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  playSuccessFanfare() {
    if (!this.enabled) return;
    this.init();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + index * 0.08);
      gain.gain.setValueAtTime(0.25, this.ctx.currentTime + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + index * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + index * 0.08);
      osc.stop(this.ctx.currentTime + index * 0.08 + 0.25);
    });
  }
}

const soundFX = new SoundFX();

// State Storage Key
const STORAGE_KEY = 'DDCET_TRACKER_STATE_V1';

// Initial App State
let state = {
  completedSubtopics: {}, // id: timestamp
  starredSubtopics: {},   // id: boolean
  notes: {},              // id: string
  xp: 0,
  streak: 0,
  lastCompletedDate: null,
  soundEnabled: true
};

// Load State
function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      state = { ...state, ...JSON.parse(saved) };
    } catch (e) {
      console.error('Error parsing stored state:', e);
    }
  }
}

// Save State
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Calculate Stats & Ranks
function calculateStats() {
  let totalSubtopics = 0;
  let completedCount = 0;

  let sec1Total = 0;
  let sec1Completed = 0;
  let sec1MarksTotal = 0;
  let sec1MarksEarned = 0;

  let sec2Total = 0;
  let sec2Completed = 0;
  let sec2MarksTotal = 0;
  let sec2MarksEarned = 0;

  SYLLABUS_DATA.forEach(section => {
    section.topics.forEach(topic => {
      const topicSubCount = topic.subtopics.length;
      const topicWeightage = topic.weightage; // out of 100 per section
      
      topic.subtopics.forEach(sub => {
        totalSubtopics++;
        const isDone = !!state.completedSubtopics[sub.id];
        
        // Weightage per subtopic
        const subtopicMarks = topicWeightage / topicSubCount;

        if (section.id === 'sec-1') {
          sec1Total++;
          sec1MarksTotal += subtopicMarks;
          if (isDone) {
            sec1Completed++;
            sec1MarksEarned += subtopicMarks;
          }
        } else {
          sec2Total++;
          sec2MarksTotal += subtopicMarks;
          if (isDone) {
            sec2Completed++;
            sec2MarksEarned += subtopicMarks;
          }
        }

        if (isDone) {
          completedCount++;
        }
      });
    });
  });

  const overallPercent = totalSubtopics > 0 ? Math.round((completedCount / totalSubtopics) * 100) : 0;
  const sec1Percent = sec1Total > 0 ? Math.round((sec1Completed / sec1Total) * 100) : 0;
  const sec2Percent = sec2Total > 0 ? Math.round((sec2Completed / sec2Total) * 100) : 0;

  const totalEstimatedMarks = Math.round(sec1MarksEarned + sec2MarksEarned);
  const remainingSubtopics = totalSubtopics - completedCount;

  // Level System (100 XP per subtopic completed)
  const currentXP = completedCount * 100;
  const userLevel = Math.floor(currentXP / 300) + 1;

  // Level Titles
  const titles = [
    "DDCET Novice",
    "Formula Apprentice",
    "Science Explorer",
    "Aptitude Scholar",
    "Concept Specialist",
    "DDCET Master",
    "Engineering Elite",
    "AIR 1 Contender"
  ];
  const levelTitle = titles[Math.min(userLevel - 1, titles.length - 1)];

  return {
    totalSubtopics,
    completedCount,
    remainingSubtopics,
    overallPercent,
    sec1Percent,
    sec2Percent,
    totalEstimatedMarks,
    currentXP,
    userLevel,
    levelTitle
  };
}

// Find Next Incomplete Subtopic (Today's Mission)
function getTodaysMission() {
  for (const section of SYLLABUS_DATA) {
    for (const topic of section.topics) {
      for (const sub of topic.subtopics) {
        if (!state.completedSubtopics[sub.id]) {
          return {
            subtopic: sub,
            topic: topic,
            section: section
          };
        }
      }
    }
  }
  return null; // All completed!
}

// Trigger Dopamine Confetti Animation
function triggerConfetti() {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
}

// Display Toast Notification
function showToast(title, message, icon = '🎉') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-body">
      <h4>${title}</h4>
      <p>${message}</p>
    </div>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Render Header & Dashboard Metrics
function renderDashboard() {
  const stats = calculateStats();

  // Streak Update logic
  document.getElementById('streakVal').textContent = `${state.streak} Days`;
  document.getElementById('xpVal').textContent = `${stats.currentXP} XP`;
  document.getElementById('levelVal').textContent = `Lvl ${stats.userLevel} • ${stats.levelTitle}`;

  // Donut rings & Progress
  document.getElementById('overallPercentText').textContent = `${stats.overallPercent}%`;
  const mainOffset = 251.2 - (251.2 * stats.overallPercent) / 100;
  document.getElementById('sec1ProgressCircle').style.strokeDashoffset = mainOffset;

  document.getElementById('sec2PercentText').textContent = `${stats.sec2Percent}%`;
  const sec2Offset = 251.2 - (251.2 * stats.sec2Percent) / 100;
  document.getElementById('sec2ProgressCircle').style.strokeDashoffset = sec2Offset;

  // Estimated Marks out of 200
  document.getElementById('marksVal').textContent = `${stats.totalEstimatedMarks} / 200`;

  // Pacing Timeline
  document.getElementById('completedCountText').textContent = `${stats.completedCount} / ${stats.totalSubtopics}`;
  document.getElementById('remainingDaysText').textContent = `${stats.remainingSubtopics} Days`;
  
  // Calculate completion date based on 1 topic per day starting today
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + stats.remainingSubtopics);
  const options = { month: 'short', day: 'numeric', year: 'numeric' };
  document.getElementById('targetFinishDate').textContent = stats.remainingSubtopics === 0 ? "🎉 Completed!" : targetDate.toLocaleDateString(undefined, options);

  // Render Today's Mission Banner
  const mission = getTodaysMission();
  const missionContainer = document.getElementById('missionContainer');

  if (mission) {
    missionContainer.innerHTML = `
      <div class="mission-badge">🔥 Today's Goal</div>
      <div class="mission-title">${mission.subtopic.name}</div>
      <div class="mission-meta">Chapter: ${mission.topic.name} (${mission.section.code})</div>
      <button class="btn-primary-glow" id="btnCompleteMission">
        <span>⚡ Mark Today's Topic Complete</span>
      </button>
    `;
    document.getElementById('btnCompleteMission').addEventListener('click', () => {
      toggleSubtopic(mission.subtopic.id);
    });
  } else {
    missionContainer.innerHTML = `
      <div class="mission-badge">🏆 CHAMPION!</div>
      <div class="mission-title">You Completed Entire DDCET Syllabus!</div>
      <div class="mission-meta">All ${stats.totalSubtopics} topics conquered. Ready to ace the exam!</div>
    `;
  }
}

// Render Accordions & Subtopic Checklist
function renderSyllabusTree(filterKeyword = '', currentTab = 'all') {
  const container = document.getElementById('sectionsContainer');
  container.innerHTML = '';

  SYLLABUS_DATA.forEach((section, secIdx) => {
    let sectionHasMatch = false;

    // Build Section Card HTML
    const secCard = document.createElement('div');
    secCard.className = `section-card ${secIdx === 0 ? 'open' : ''}`;

    let secCompletedCount = 0;
    let secTotalCount = 0;

    let topicsHtml = '';

    section.topics.forEach(topic => {
      let subtopicsHtml = '';
      let topicMatches = false;

      topic.subtopics.forEach(sub => {
        secTotalCount++;
        const isDone = !!state.completedSubtopics[sub.id];
        const isStarred = !!state.starredSubtopics[sub.id];
        const hasNotes = !!state.notes[sub.id] && state.notes[sub.id].trim().length > 0;

        if (isDone) secCompletedCount++;

        // Filter tab criteria
        let tabMatch = true;
        if (currentTab === 'sec1' && section.id !== 'sec-1') tabMatch = false;
        if (currentTab === 'sec2' && section.id !== 'sec-2') tabMatch = false;
        if (currentTab === 'starred' && !isStarred) tabMatch = false;
        if (currentTab === 'pending' && isDone) tabMatch = false;

        // Search query criteria
        const searchMatch = filterKeyword === '' || 
          sub.name.toLowerCase().includes(filterKeyword.toLowerCase()) ||
          topic.name.toLowerCase().includes(filterKeyword.toLowerCase());

        if (tabMatch && searchMatch) {
          topicMatches = true;
          sectionHasMatch = true;

          subtopicsHtml += `
            <div class="subtopic-item ${isDone ? 'completed' : ''}" data-id="${sub.id}">
              <div class="subtopic-left">
                <div class="custom-checkbox" onclick="toggleSubtopic('${sub.id}')">
                  <span class="check-icon">✓</span>
                </div>
                <span class="subtopic-name" onclick="toggleSubtopic('${sub.id}')">${sub.name}</span>
              </div>
              <div class="subtopic-actions">
                <button class="action-icon-btn ${isStarred ? 'starred' : ''}" onclick="toggleStar('${sub.id}')" title="Star/Bookmark">
                  ${isStarred ? '★' : '☆'}
                </button>
                <button class="action-icon-btn ${hasNotes ? 'has-notes' : ''}" onclick="openNotesModal('${sub.id}', '${sub.name.replace(/'/g, "\\'")}')" title="Notes & Key Formulas">
                  📝
                </button>
              </div>
            </div>
          `;
        }
      });

      if (topicMatches) {
        topicsHtml += `
          <div class="topic-group">
            <div class="topic-header">
              <div class="topic-title">${topic.name}</div>
              <span class="weightage-tag">${topic.weightage}% Weightage</span>
            </div>
            <div class="subtopic-list">
              ${subtopicsHtml}
            </div>
          </div>
        `;
      }
    });

    if (sectionHasMatch) {
      secCard.innerHTML = `
        <div class="section-header" onclick="this.parentElement.classList.toggle('open')">
          <div class="sec-title-group">
            <span class="sec-badge ${section.id === 'sec-2' ? 'sec-badge-s2' : ''}">${section.code}</span>
            <div class="sec-heading">${section.title}</div>
          </div>
          <div class="sec-meta-info">
            <span class="sec-count">${secCompletedCount} / ${secTotalCount} Done</span>
            <span class="chevron-icon">▼</span>
          </div>
        </div>
        <div class="section-body">
          ${topicsHtml}
        </div>
      `;
      container.appendChild(secCard);
    }
  });

  if (container.children.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--text-muted);">
        🔍 No subtopics found matching your search filter.
      </div>
    `;
  }
}

// Toggle Subtopic Completion (The Main Dopamine Action!)
function toggleSubtopic(id) {
  soundFX.playPop();

  const todayStr = new Date().toISOString().split('T')[0];

  if (state.completedSubtopics[id]) {
    // Uncheck
    delete state.completedSubtopics[id];
  } else {
    // Check - Completed!
    state.completedSubtopics[id] = new Date().toISOString();
    
    // Update streak if done today
    if (state.lastCompletedDate !== todayStr) {
      state.streak = (state.streak || 0) + 1;
      state.lastCompletedDate = todayStr;
    }

    // Trigger celebratory sound & confetti
    soundFX.playSuccessFanfare();
    triggerConfetti();
    showToast("Goal Accomplished! 🎉", "+100 XP Earned! 1 step closer to DDCET Success!", "⚡");
  }

  saveState();
  renderDashboard();
  renderSyllabusTree(
    document.getElementById('searchInput').value,
    document.querySelector('.tab-btn.active').dataset.tab
  );
}

// Toggle Starred Subtopic
function toggleStar(id) {
  soundFX.playPop();
  state.starredSubtopics[id] = !state.starredSubtopics[id];
  saveState();
  renderSyllabusTree(
    document.getElementById('searchInput').value,
    document.querySelector('.tab-btn.active').dataset.tab
  );
}

// Notes Modal Management
let currentNoteId = null;

function openNotesModal(id, title) {
  currentNoteId = id;
  document.getElementById('notesModalTitle').textContent = `Notes: ${title}`;
  document.getElementById('notesTextarea').value = state.notes[id] || '';
  document.getElementById('notesModal').classList.add('active');
}

function closeNotesModal() {
  document.getElementById('notesModal').classList.remove('active');
}

function saveCurrentNotes() {
  if (currentNoteId) {
    state.notes[currentNoteId] = document.getElementById('notesTextarea').value;
    saveState();
    showToast("Notes Saved 📝", "Your key formulas and notes have been updated.", "💾");
    closeNotesModal();
    renderSyllabusTree(
      document.getElementById('searchInput').value,
      document.querySelector('.tab-btn.active').dataset.tab
    );
  }
}

// Data Export & Import
function exportData() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `DDCET_Study_Backup_${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (imported && imported.completedSubtopics) {
        state = { ...state, ...imported };
        saveState();
        renderDashboard();
        renderSyllabusTree();
        showToast("Backup Restored! 🔄", "Your progress was successfully loaded.", "✅");
      }
    } catch (err) {
      alert("Invalid JSON backup file!");
    }
  };
  reader.readAsText(file);
}

function resetProgress() {
  if (confirm("Are you sure you want to reset all your progress? This cannot be undone.")) {
    state.completedSubtopics = {};
    state.starredSubtopics = {};
    state.notes = {};
    state.streak = 0;
    state.xp = 0;
    saveState();
    renderDashboard();
    renderSyllabusTree();
    showToast("Progress Reset", "All topic checklists have been cleared.", "🧹");
  }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderDashboard();
  renderSyllabusTree();

  // Search input handler
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
    renderSyllabusTree(e.target.value, activeTab);
  });

  // Filter Tabs handler
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSyllabusTree(searchInput.value, btn.dataset.tab);
    });
  });

  // Sound toggle button
  const soundBtn = document.getElementById('soundToggleBtn');
  soundBtn.addEventListener('click', () => {
    soundFX.enabled = !soundFX.enabled;
    soundBtn.textContent = soundFX.enabled ? '🔊' : '🔇';
    showToast("Audio Effects", soundFX.enabled ? "Sound effects enabled" : "Sound effects muted", "🔊");
  });

  // Notes Modal save/close listeners
  document.getElementById('closeModalBtn').addEventListener('click', closeNotesModal);
  document.getElementById('saveNotesBtn').addEventListener('click', saveCurrentNotes);

  // Backup / Import / Reset buttons
  document.getElementById('exportBtn').addEventListener('click', exportData);
  document.getElementById('importFile').addEventListener('change', importData);
  document.getElementById('resetBtn').addEventListener('click', resetProgress);
});
