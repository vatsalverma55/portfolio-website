function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="projects-grid">
        <div className="card">
          <h3>Food Ordering Website</h3>
          <p>I developed a simple food ordering website using React where users can browse menu items, add or remove items from the cart, and view the total price. The application uses React components and state management to update the cart dynamically without refreshing the page..</p>
        </div>

        <div className="card">
          <h3>Portfolio Website</h3>
          <p>Developed a responsive personal portfolio using React.js and Vite to showcase projects, skills, and contact information with a modern dark-themed UI.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
