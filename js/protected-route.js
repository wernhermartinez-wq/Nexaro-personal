import { supabase } from './supabase-client.js';

const protectedContent = document.querySelector('[data-protected-content]');
const loading = document.querySelector('[data-auth-loading]');
const userEmail = document.querySelector('[data-user-email]');
const signOutButton = document.querySelector('[data-signout]');

function loginUrl() {
  const currentPath = `${window.location.pathname}${window.location.search}`;
  return `/auth/?next=${encodeURIComponent(currentPath)}`;
}

async function requireUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    window.location.replace(loginUrl());
    return;
  }

  userEmail.textContent = user.email || 'Usuario';
  loading.hidden = true;
  protectedContent.hidden = false;
  document.body.classList.add('auth-ready');
}

signOutButton.addEventListener('click', async () => {
  signOutButton.disabled = true;
  signOutButton.textContent = 'Saliendo…';
  await supabase.auth.signOut();
  window.location.replace('/auth/');
});

supabase.auth.onAuthStateChange((event) => {
  if (event === 'SIGNED_OUT') window.location.replace('/auth/');
});

await requireUser();

