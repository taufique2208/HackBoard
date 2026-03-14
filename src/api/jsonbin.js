

const BASE_URL = `https://api.jsonbin.io/v3/b/${BIN_ID}`

// Fetch projects
export async function fetchProjects() {
  const res = await fetch(BASE_URL + "/latest", {
    headers: {
      "X-Master-Key": "APIKEY",
    },
  })

  const data = await res.json()
  return data.record.projects || []
}

// Save projects
export async function saveProjects(projects) {
  await fetch(BASE_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-Master-Key": API_KEY,
    },
    body: JSON.stringify({
      projects,
    }),
  })
}