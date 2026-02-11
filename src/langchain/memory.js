// src/langchain/memory.js

class UserMemory {
  constructor() {
    this.data = {};
  }

  // Save the user's name
  async saveName(name) {
    this.data.name = name;
  }

  // Get the user's name
  async getName() {
    return this.data.name || null;
  }
}

export default new UserMemory();
