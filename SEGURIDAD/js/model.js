// Modelo: Datos simulados de usuarios
const Model = {
  users: [
    { email: "test@example.com", password: "12345" },
    { email: "steven@gmail.com", password: "abc123" }
  ],

  validateUser(email, password) {
    return this.users.find(
      user => user.email === email && user.password === password
    );
  }
};
