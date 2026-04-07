// ═══════════════════════════════════════
// NeuralAcademy — Supabase Backend
// ═══════════════════════════════════════

// ┌─────────────────────────────────────────────┐
// │  ⚠️ REPLACE THESE WITH YOUR ACTUAL VALUES   │
// │  from Supabase Dashboard → Settings → API   │
// └─────────────────────────────────────────────┘
const SUPABASE_URL = 'https://sqpbcjoluxuhwvqkofkg.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNxcGJjam9sdXh1aHd2cWtvZmtnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwNjIyODIsImV4cCI6MjA5MDYzODI4Mn0.s7PnqZ8mmTR-MQ4lR__RsiyxFzEZVaN0RcjzqVV5GnI';

// ── Initialize Supabase Client ──
const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ── Current User State ──
let currentUser = null;

// ══════════════════════════════════════
// AUTHENTICATION
// ══════════════════════════════════════

async function signUp(email, password, fullName) {
  try {
    const { data, error } = await db.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }
      }
    });
    if (error) throw error;
    showToast('✅ Account created! Check your email to confirm.');
    return data;
  } catch (err) {
    showToast('❌ ' + err.message);
    console.error('Sign up error:', err);
    return null;
  }
}

async function signIn(email, password) {
  try {
    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (error) throw error;
    currentUser = data.user;
    onAuthStateChange(data.user);
    showToast('✅ Welcome back!');
    return data;
  } catch (err) {
    showToast('❌ ' + err.message);
    console.error('Sign in error:', err);
    return null;
  }
}

async function signInWithGoogle() {
  try {
    const { data, error } = await db.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    });
    if (error) throw error;
  } catch (err) {
    showToast('❌ ' + err.message);
    console.error('Google sign in error:', err);
  }
}

async function signOut() {
  try {
    const { error } = await db.auth.signOut();
    if (error) throw error;
    currentUser = null;
    onAuthStateChange(null);
    showToast('👋 Signed out successfully');
  } catch (err) {
    showToast('❌ ' + err.message);
  }
}

function onAuthStateChange(user) {
  const authSection = document.getElementById('auth-section');
  const userSection = document.getElementById('user-section');
  const userName = document.getElementById('user-name');

  if (user) {
    if (authSection) authSection.style.display = 'none';
    if (userSection) userSection.style.display = 'flex';
    if (userName) userName.textContent = user.user_metadata?.full_name || user.email;
    loadUserProgress();
    loadBookmarks();
  } else {
    if (authSection) authSection.style.display = 'flex';
    if (userSection) userSection.style.display = 'none';
  }
}

// Listen for auth state changes (login/logout/token refresh)
db.auth.onAuthStateChange((event, session) => {
  currentUser = session?.user || null;
  onAuthStateChange(currentUser);
});

// ══════════════════════════════════════
// USER PROFILE
// ══════════════════════════════════════

async function getProfile() {
  if (!currentUser) return null;
  const { data, error } = await db
    .from('profiles')
    .select('*')
    .eq('id', currentUser.id)
    .single();
  if (error) console.error('Profile fetch error:', error);
  return data;
}

async function updateProfile(updates) {
  if (!currentUser) return;
  const { error } = await db
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', currentUser.id);
  if (error) {
    showToast('❌ Failed to update profile');
    console.error('Profile update error:', error);
  } else {
    showToast('✅ Profile updated');
  }
}

// ══════════════════════════════════════
// LEARNING PROGRESS
// ══════════════════════════════════════

async function loadUserProgress() {
  if (!currentUser) return;
  const { data, error } = await db
    .from('learning_progress')
    .select('*')
    .eq('user_id', currentUser.id);

  if (error) { console.error('Progress load error:', error); return; }

  // Update progress on each learning path card
  if (data && data.length > 0) {
    learningPaths.forEach(path => {
      const pathProgress = data.filter(p => p.path_id === path.id && p.completed);
      const totalLessons = path.content ? path.content.length : path.lessons;
      path.progress = totalLessons > 0 ? Math.round((pathProgress.length / totalLessons) * 100) : 0;
    });
    renderPaths();
  }
}

async function markLessonComplete(pathId, lessonIndex, quizScore = null) {
  if (!currentUser) {
    showToast('🔒 Sign in to save your progress');
    return;
  }

  const { error } = await db
    .from('learning_progress')
    .upsert({
      user_id: currentUser.id,
      path_id: pathId,
      lesson_index: lessonIndex,
      completed: true,
      quiz_score: quizScore,
      completed_at: new Date().toISOString()
    }, { onConflict: 'user_id,path_id,lesson_index' });

  if (error) {
    console.error('Progress save error:', error);
    showToast('❌ Failed to save progress');
  } else {
    showToast('✅ Lesson marked as complete!');
    await loadUserProgress();
  }
}

async function getLessonProgress(pathId, lessonIndex) {
  if (!currentUser) return null;
  const { data, error } = await db
    .from('learning_progress')
    .select('*')
    .eq('user_id', currentUser.id)
    .eq('path_id', pathId)
    .eq('lesson_index', lessonIndex)
    .single();
  return error ? null : data;
}

// ══════════════════════════════════════
// BOOKMARKS
// ══════════════════════════════════════

let userBookmarks = [];

async function loadBookmarks() {
  if (!currentUser) return;
  const { data, error } = await db
    .from('bookmarks')
    .select('*')
    .eq('user_id', currentUser.id)
    .order('created_at', { ascending: false });

  if (!error && data) userBookmarks = data;
}

async function toggleBookmark(pathId, lessonIndex) {
  if (!currentUser) {
    showToast('🔒 Sign in to bookmark lessons');
    return;
  }

  const existing = userBookmarks.find(
    b => b.path_id === pathId && b.lesson_index === lessonIndex
  );

  if (existing) {
    const { error } = await db
      .from('bookmarks')
      .delete()
      .eq('id', existing.id);
    if (!error) {
      userBookmarks = userBookmarks.filter(b => b.id !== existing.id);
      showToast('🔖 Bookmark removed');
    }
  } else {
    const { data, error } = await db
      .from('bookmarks')
      .insert({ user_id: currentUser.id, path_id: pathId, lesson_index: lessonIndex })
      .select()
      .single();
    if (!error && data) {
      userBookmarks.push(data);
      showToast('🔖 Lesson bookmarked!');
    }
  }

  updateBookmarkUI(pathId, lessonIndex);
}

function isBookmarked(pathId, lessonIndex) {
  return userBookmarks.some(b => b.path_id === pathId && b.lesson_index === lessonIndex);
}

function updateBookmarkUI(pathId, lessonIndex) {
  const btn = document.getElementById(`bookmark-${pathId}-${lessonIndex}`);
  if (btn) {
    btn.textContent = isBookmarked(pathId, lessonIndex) ? '🔖' : '📑';
  }
}

// ══════════════════════════════════════
// CHAT HISTORY
// ══════════════════════════════════════

async function saveChatMessage(message, sender) {
  if (!currentUser) return;
  await db
    .from('chat_history')
    .insert({ user_id: currentUser.id, message, sender });
}

async function loadChatHistory() {
  if (!currentUser) return [];
  const { data, error } = await db
    .from('chat_history')
    .select('*')
    .eq('user_id', currentUser.id)
    .order('created_at', { ascending: true })
    .limit(50);
  return error ? [] : data;
}

// ══════════════════════════════════════
// NOTES
// ══════════════════════════════════════

async function saveNote(pathId, lessonIndex, content) {
  if (!currentUser) {
    showToast('🔒 Sign in to save notes');
    return;
  }

  const { error } = await db
    .from('notes')
    .upsert({
      user_id: currentUser.id,
      path_id: pathId,
      lesson_index: lessonIndex,
      content,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,path_id,lesson_index' });

  if (error) {
    showToast('❌ Failed to save note');
  } else {
    showToast('📝 Note saved!');
  }
}

async function getNote(pathId, lessonIndex) {
  if (!currentUser) return null;
  const { data } = await db
    .from('notes')
    .select('content')
    .eq('user_id', currentUser.id)
    .eq('path_id', pathId)
    .eq('lesson_index', lessonIndex)
    .single();
  return data?.content || '';
}

// ══════════════════════════════════════
// INITIALIZE
// ══════════════════════════════════════

async function initSupabase() {
  // Check if user is already logged in
  const { data: { session } } = await db.auth.getSession();
  if (session) {
    currentUser = session.user;
    onAuthStateChange(currentUser);
  }
}

// Run on page load
initSupabase();
