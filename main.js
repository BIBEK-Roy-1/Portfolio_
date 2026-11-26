const projects = [
  {
    name: 'TriageSync',
    tech: 'React / Express / MongoDB',
    description: 'A full-stack application for reviewing and prioritizing support tickets. The React frontend retrieves ticket records from an Express REST API backed by MongoDB. The API returns paginated results with the current page, page size, total record count, and total page count, which the frontend uses to render pagination controls for large queues.',
    links: [
      ['GitHub', 'https://github.com/BIBEK-Roy-1/engnf1-fullstack-BIBEK-Roy-1'],
      ['Live demo', 'https://engnf1-fullstack-bibek-roy-1.vercel.app/']
    ]
  },
  {
    name: 'Flight Booking API',
    tech: 'Node.js / JWT / MongoDB',
    description: 'A Node.js and Express REST API for creating, retrieving, updating, and deleting flight records in MongoDB. Router, controller, service, and repository layers separate HTTP handling, business rules, and database access. The service checks flight number uniqueness, requires distinct origins and destinations, enforces arrival after departure, and validates seat counts and fares. JWT middleware authenticates requests to protected endpoints.',
    links: [
      ['GitHub', 'https://github.com/BIBEK-Roy-1/flight-booking-api']
    ]
  },
  {
    name: 'E-commerce REST API',
    tech: 'Express / MongoDB / OpenAPI',
    description: 'An Express REST API that supports account registration and sign-in, product CRUD, catalog filtering, product ratings, and user-specific shopping carts. It uses Mongoose for MongoDB persistence, bcrypt for password hashing, JWT middleware for authentication, and Winston for application logging. The Render deployment includes Swagger UI for exploring and testing endpoints documented with OpenAPI 3.',
    links: [
      ['GitHub', 'https://github.com/BIBEK-Roy-1/ecommerce-rest-api'],
      ['Live API demo', 'https://ecommerce-rest-api-chgz.onrender.com/api-docs/']
    ]
  },
  {
    name: 'Trackers',
    tech: 'Frontend / Responsive Web Design',
    description: 'A frontend e-commerce storefront that organizes product discovery through category navigation, catalog listings, and promotional sections. The responsive layout adapts to desktop and mobile viewport sizes so visitors can browse categories and scan product listings across devices. The site is deployed on GitHub Pages.',
    links: [
      ['GitHub', 'https://github.com/BIBEK-Roy-1/Trackers-Website'],
      ['Live demo', 'https://bibek-roy-1.github.io/Trackers-Website/']
    ]
  },
  {
    name: 'Meghla',
    tech: 'Full-Stack Web App',
    description: 'A full-stack catalog application for handmade crochet creations. The frontend presents the collection in a browsing interface, while the backend supplies the catalog data displayed to visitors. The application is deployed on Vercel.',
    links: [
      ['GitHub', 'https://github.com/BIBEK-Roy-1/Crochet_App'],
      ['Live demo', 'https://crochet-app-omega.vercel.app/']
    ]
  }
];

projects.forEach(({ name, tech, description, links = [] }, index) => {
  const entry = document.createElement('details');
  const summary = document.createElement('summary');
  summary.innerHTML = '<span class="num">' + String(index + 1).padStart(2, '0') +
    '</span>' + name + '<span class="tech">' + tech +
    '</span><span class="plus" aria-hidden="true">+</span>';
  const body = document.createElement('p');
  body.textContent = description;
  entry.append(summary, body);
  if (links.length) {
    const actions = document.createElement('p');
    actions.className = 'project-links';
    for (const [label, url] of links) {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = label + ' ↗';
      actions.append(link);
    }
    entry.append(actions);
  }
  document.querySelector('#projects').append(entry);
});
function syncNavigation(){
 const links=[...document.querySelectorAll('nav a')];
 let active=links[0];
 links.forEach(link=>{if(document.querySelector(link.hash).getBoundingClientRect().top<innerHeight*.45)active=link});
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=links.at(-1);
 links.forEach(link=>link.classList.toggle('active',link===active));
}
addEventListener('scroll',syncNavigation,{passive:true});
syncNavigation();
