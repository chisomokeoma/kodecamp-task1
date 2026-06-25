//  Write a function that accepts a GitHub username as an argument and returns the details of that user if the user exists.
// Use https://api.github.com/users/<GitHub username>
// Use fetch and async/await for this exercise.

async function getGitHubUser(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error(`User "${username}" not found`);
    }

    const user = await response.json();
    return user;
  } catch (error) {
    console.error(error.message);
    return null;
  }
}

getGitHubUser("chisomokeoma").then((user) => console.log(user));

//2. Write a class named KCStore that has "products" as it's property. It should also have methods to add, update, view and delete products.

class KCStore {
  constructor() {
    this.products = [];
  }

  addProduct(product) {
    this.products.push(product);
  }

  updateProduct(id, updatedProduct) {
    const index = this.products.findIndex((p) => p.id === id);
    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  viewProduct(id) {
    return this.products.find((p) => p.id === id);
  }

  deleteProduct(id) {
    this.products = this.products.filter((p) => p.id !== id);
  }
}
