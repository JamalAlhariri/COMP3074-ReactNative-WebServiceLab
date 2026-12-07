const API_URL = 'https://jsonplaceholder.typicode.com';

// Get all of the contacts from the web service.
export async function getUsers() {
  const response = await fetch(`${API_URL}/users`);

  if (!response.ok) {
    throw new Error('Could not load contacts (' + response.status + ')');
  }

  return response.json();
}

// Get one contact by its ID.
export async function getUser(id) {
  const response = await fetch(`${API_URL}/users/${id}`);

  if (!response.ok) {
    throw new Error('Could not load contact (' + response.status + ')');
  }

  return response.json();
}
