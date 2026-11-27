import React from 'react';
import styles from './Work.module.css';

const programmes = [
  { number: '01', title: 'Learning access', description: 'Encouraging access to learning opportunities and shared knowledge.' },
  { number: '02', title: 'Community wellbeing', description: 'Supporting local wellbeing through practical, people-first initiatives.' },
  { number: '03', title: 'Neighbourhood action', description: 'Bringing neighbours together to respond to everyday community needs.' },
];

export default function Work() {
  return (
    <section className={styles.work} id="work" aria-labelledby="work-title">
      <div className={styles.heading}>
        <p className="eyebrow">What we do</p>
        <h2 id="work-title">Our work, together</h2>
        <p>Local action can create stronger connections and brighter possibilities.</p>
      </div>
      <div className={styles.cards}>
        {programmes.map((item) => (
          <article className={styles.card} key={item.number}>
            <span className={styles.number}>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
