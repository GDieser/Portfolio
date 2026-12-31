/* Contenido de la página principal. Lo común (idioma, menú, fondo) está en sitio.js */
{
/* ---------- Contenido: para sumar un proyecto, agregá una línea ---------- */
const gh = 'https://github.com/GDieser/';
const projects = [
  { t: 'RecetarIA', yt: 'phgTuNdSl_w', es: 'Aplicación Android que usa IA para ayudarte a la hora de cocinar.', en: 'Android app that uses AI to help you when cooking.', tech: 'Java, SQL', code: gh + 'RecetarIA' },
  { t: two('Plataforma de cursos', 'Course platform'), yt: 'BV4AspAs6wc', es: 'Venta, administración y cursado para alumnos y creadores de contenido.', en: 'Sales, administration and coursework for students and content creators.', tech: '.NET, SQL', code: gh + 'tpc-equipo-12A' },
  { t: 'Mollitiam 2D', yt: 'Itcx17NpBfM', es: 'Shooter top-down de ambientación zombie, hecho para Talento Tech.', en: 'Zombie-themed top-down shooter, made for Talento Tech.', tech: 'Unity, C#', code: gh + 'Talento-Tech---Unity-2D', web: 'https://mollitiam-topdown.netlify.app/' },
  { t: 'To-Do Games', img: 'images/ToDo.PNG', es: 'Sitio que reúne los juegos de los compañeros del curso de Unity 2D.', en: 'Site that gathers the games made by my Unity 2D classmates.', tech: 'HTML, CSS, Bootstrap', code: gh + 'To-Do-Games', web: 'https://todo-games.vercel.app/' },
  { t: 'E-commerce WinForms', yt: '6BsEM_OYYv8', es: 'Aplicación de escritorio para la gestión de artículos.', en: 'Desktop application for managing products.', tech: 'C#, .NET Framework, SQL', code: gh + 'tp-winform-equipo-12A' },
  { t: two('Gestión de gimnasio', 'Gym management'), yt: 'eamG_5mSrFk', es: 'App de consola para clientes, pagos, rutinas y entrenadores.', en: 'Console app for clients, payments, routines and trainers.', tech: 'C++', code: gh + 'TPI-PII-2024-Final-Aprobado-' },
  { t: 'Embaucado', yt: 'Xqp6Nh_WNFg', es: 'Juego de cartas en consola, proyecto final de Programación 1.', en: 'Console card game, final project for Programming 1.', tech: 'C++', code: gh + 'Embaucados-TPI-Remake' },
];
$('#grid').innerHTML = projects.map(p => `<article>
  ${p.yt ? video(p.yt, p.t.replace(/<[^>]+>/g, ' ')) : `<a class="media" href="${p.web}" target="_blank" rel="noopener"><img loading="lazy" src="${p.img}" alt="${p.t}"></a>`}
  <h3>${p.t}</h3><p>${two(p.es, p.en)}</p>
  <div class="meta"><span>${p.tech}</span><a href="${p.code}" target="_blank" rel="noopener">${two('Código', 'Code')}</a>${p.web ? `<a href="${p.web}" target="_blank" rel="noopener">${two('Abrir', 'Open')}</a>` : ''}</div></article>`).join('');
$('#tech').innerHTML = [['C++', 1], ['C#', 2], ['Java', 14], ['SQL', 3], ['HTML', 4], ['CSS', 5], ['Git', 6], ['GitHub', 7, 1], ['Python', 8], ['Unity', 9, 1], ['Blender', 10]]
  .map(([n, i, inv]) => `<div><img src="icons/logo${i}.png" alt="" class="${inv ? 'inv' : ''}">${n}</div>`).join('');
$('#certs').innerHTML = [['SQLMax.jpg', 'Bases de Datos SQL'], ['CSharp1.jpg', 'C# Nivel 1'], ['PrograMax.PNG', 'Programación'], ['GitGithub.PNG', 'Git y GitHub'], ['PlatziSQL.PNG', 'SQL, Platzi'], ['PlatziCsharp1.png', 'C#, Platzi'], ['PlatziUnity.png', 'Unity, Platzi'], ['Unity2D.PNG', 'Unity 2D'], ['Python.PNG', 'Python']]
  .map(([f, a]) => `<img class="cert" loading="lazy" src="images/certificate/${f}" alt="Certificado: ${a}">`).join('');
$('#tuts').innerHTML = ['2MjnhlVEl50', 'xAAmSNFL4HA', 'W-EmdRXxyPU', 'oS0W8lGZgkA', 'agBfJXHV2oE', 'JMalWiYvYTw'].map((id, i) => video(id, 'Tutorial C++ ' + (i + 1))).join('');
}
