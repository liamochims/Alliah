import React from 'react';
 
function Portfolio() {
  const portfolio = {
    name: "Alliah Orca",
    title: "Student",
    course: "Bachelor of Science Information in Technology with Speacialization in Mobile and Web Programming ",
    skills: ["React", "JavaScript", "HTML", "CSS", "Node.js", "Git"],
    experience: [
      {
        role: "College",
        school: "National University - MOA",
        year: "2023 - Present",
      },
      {
        role: "Senior High School",
        school: "Park Ridge School of Montessori Inc.",
        date: "2021 - 2022",
      },
      {
        role: "Junior High School",
        school: "Vedasto R. Santiago High School",
        date: "2017 - 2020",
      }
    ],
    email: "alliahorca17@email.com",
    github: "https://github.com/liamochims",
    nu : "orcaar@students.nu-moa.edu.ph"
  };
 
  return (
    <div>
      <h1>{portfolio.name}</h1>
      <p>{portfolio.title}</p>
      
      <h2>About</h2>
      <p>{portfolio.course}</p>
      
      <h2>Skills</h2>
      <ul>
        {portfolio.skills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>
      
      <h2>Experience</h2>
      {portfolio.experience.map((experience, i) => (
        <div key={i}>
          <h3>{experience.role}</h3>
          <p>{experience.school} | {experience.date}</p>
          <p>{experience.description}</p>
          <br />
        </div>
      ))}
      
      <h2>Contact</h2>
      <p>Email: <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></p>
      <p>GitHub: <a href={portfolio.github} target="_blank" rel="noopener noreferrer">{portfolio.github}</a></p>
      <p>National University Account: <a href={portfolio.nu} target="_blank" rel="noopener noreferrer">{portfolio.nu}</a></p>
    </div>
  );
}
 
export default Portfolio;