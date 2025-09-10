const Controller = {
  init() {
    document
      .getElementById("loginForm")
      .addEventListener("submit", this.handleLogin);
  },

  handleLogin(event) {
    event.preventDefault();
    const { email, password } = View.getFormData();
    const user = Model.validateUser(email, password);

    if (user) {
      View.showMessage("Login successful!", true);
    } else {
      View.showMessage("Invalid email or password!");
    }
  }
};

Controller.init();
