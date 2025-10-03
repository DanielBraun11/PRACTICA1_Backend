async function obtenerTitulosDePosts(): Promise<string[]> {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        
        if (!response.ok) {
            throw new Error("HTTP error! status:" + response.status);
        }
        
        const posts = await response.json();
        const titulos = posts.map((post: { title: string }) => post.title);
        
        return titulos;
    } catch (error) {
        throw new Error("Failed to fetch posts: " + error);
    }
}

// Ejemplo de uso:
obtenerTitulosDePosts()
  .then(titulos => {
    console.log(`Títulos de los posts: ${titulos}`);
  })
  .catch(error => {
    console.error(`Error al obtener los títulos: ${error}`);
  });
 
// Ejemplo con async/await (opcional, para practicar):
async function ejecutarObtenerTitulos() {
  try {
    const titulos = await obtenerTitulosDePosts();
    console.log(`Títulos de los posts (con async/await): ${titulos}`);
  } catch (error) {
    console.error(`Error al obtener los títulos (con async/await): ${error}`);
  }
}