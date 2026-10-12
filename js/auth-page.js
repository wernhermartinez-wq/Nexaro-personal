import { supabase } from './supabase-client.js';

const form = document.querySelector('[data-auth-form]');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const submitButton = document.querySelector('[data-submit]');
const signupButton = document.querySelector('[data-signup]');
const resetButton = document.querySelector('[data-reset]');
const message = document.querySelector('[data-auth-message]');

function safeNextPath() {
  const next = new URLSearchParams(window.location.search).get('next');
  if (!next) return '/app/';
  try {
    const url = new URL(next, window.location.origin);
    if (url.origin !== window.location.origin) return '/app/';
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return '/app/';
  }
}

function showMessage(text, type = 'info') {
  message.textContent = text;
  message.dataset.type = type;
  message.hidden = !text;
}

function setBusy(isBusy) {
  [submitButton, signupButton, resetButton].forEach((button) => {
    button.disabled = isBusy;
  });
  submitButton.textContent = isBusy ? 'Comprobando…' : 'Entrar';
}

function credentials() {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return null;
  }
  if (password.length < 8) {
    showMessage('La contraseña debe tener al menos 8 caracteres.', 'error');
    passwordInput.focus();
    return null;
  }
  return { email, password };
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const values = credentials();
  if (!values) return;

  setBusy(true);
  showMessage('');
  const { error } = await supabase.auth.signInWithPassword(values);
  setBusy(false);

  if (error) {
    showMessage('No se pudo iniciar sesión. Revisa el correo y la contraseña.', 'error');
    return;
  }
  window.location.replace(safeNextPath());
});

signupButton.addEventListener('click', async () => {
  const values = credentials();
  if (!values) return;

  setBusy(true);
  showMessage('');
  const { data, error } = await supabase.auth.signUp(values);
  setBusy(false);

  if (error) {
    showMessage(error.message, 'error');
    return;
  }

  if (data.session) {
    window.location.replace(safeNextPath());
    return;
  }
  showMessage('Revisa tu correo para confirmar la cuenta antes de entrar.', 'success');
});

resetButton.addEventListener('click', async () => {
  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }

  setBusy(true);
  const redirectTo = `${window.location.origin}/auth/?recovery=1`;
  const { error } = await supabase.auth.resetPasswordForEmail(emailInput.value.trim(), { redirectTo });
  setBusy(false);
  showMessage(
    error ? error.message : 'Te enviamos un enlace para cambiar la contraseña.',
    error ? 'error' : 'success',
  );
});

supabase.auth.onAuthStateChange((event) => {
  if (event !== 'PASSWORD_RECOVERY') return;
  const newPassword = window.prompt('Escribe tu nueva contraseña (mínimo 8 caracteres):');
  if (!newPassword || newPassword.length < 8) {
    showMessage('La contraseña no se cambió. Debe tener al menos 8 caracteres.', 'error');
    return;
  }
  supabase.auth.updateUser({ password: newPassword }).then(({ error }) => {
    showMessage(
      error ? error.message : 'Contraseña actualizada. Ya puedes entrar.',
      error ? 'error' : 'success',
    );
  });
});

const isRecoveryFlow = new URLSearchParams(window.location.search).has('recovery');
const { data: { user } } = await supabase.auth.getUser();
if (user && !isRecoveryFlow) window.location.replace(safeNextPath());

