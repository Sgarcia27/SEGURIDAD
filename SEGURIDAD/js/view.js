const View = {
  getFormData() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    return { email, password };
  },

  showMessage(message, success = false) {
    alert((success ? "✅ " : "❌ ") + message);
  }
};
