const projects = [
  {
    name: 'TriageSync',
    tech: 'React / Express / MongoDB',
    description: 'A full-stack workspace for reviewing and prioritizing support tickets. Its paginated API lets reviewers work through larger queues in manageable batches.'
  },
  {
    name: 'Flight Booking API',
    tech: 'Node.js / JWT / MongoDB',
    description: 'A layered REST API for managing flight records. The service validates routes, schedules, seat counts, and fares before saving records to MongoDB.'
  },
  {
    name: 'E-commerce REST API',
    tech: 'Express / MongoDB / OpenAPI',
    description: 'A REST API for product discovery, ratings, and shopping carts. JWT protects user routes, and interactive Swagger documentation lets developers explore the endpoints.',
    links: [
      ['GitHub', 'https://github.com/BIBEK-Roy-1/ecommerce-rest-api'],
      ['Live API demo', 'https://ecommerce-rest-api-chgz.onrender.com/api-docs/']
    ]
  },
  {
    name: 'Inventory Management System',
    tech: 'Node.js / Express / EJS',
    description: 'A server-rendered inventory application built with MVC. It uses form validation, session handling, and product image uploads to support day-to-day stock management.'
  },
  {
    name: 'Real-Time Chat Room',
    tech: 'Node.js / Socket.IO',
    description: 'A browser-based chat application that lets users join named rooms and exchange messages in real time. Socket.IO handles connections and room-scoped message delivery.'
  },
  {
    name: 'Trackers',
    tech: 'Responsive Web Design',
    description: 'A responsive e-commerce storefront with product listings, category navigation, and promotional sections designed for desktop and mobile browsing.'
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
