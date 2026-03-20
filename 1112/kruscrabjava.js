const user = {
  firstName: "jerry",
  lastName: "john",
  age: 60,
  hobbies: ["gaming", "singing"],
  address: {
    streetNumber: "12",
    street: "M4ace street",
    state: "Lagos",
    country: "Nigeria"
  },

  getFullName: function () {
    return ` ${this.firstName} ${this.lastName}`
  },

  addAge: function () {
    this.age += 40;
    return this.age
  },

  getHobby: function () {
    this.hobbies.push("programming");
    return this.hobbies
  },

  getAddress: function () {
    return `${this.address.streetNumber}, ${this.address.street}, ${this.address.state}, ${this.address.country}`
  }
}

console.log(user.getFullName())
console.log(user.addAge())
console.log(user.getHobby())
console.log(user.getAddress())