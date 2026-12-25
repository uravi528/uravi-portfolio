</header>
      <section className={styles.entries}>
        <h2>Written down.</h2>
        {notes.map(note => (
          <details key={note.id} className={styles.entry}>
            <summary>
              <div className={styles.entryMeta}>
                <span>{note.date}</span><span>{note.format}</span>
              </div>
              <div className={styles.entryHeading}>
                <h3>{note.title}</h3><p>{note.summary}</p>
              </div>
              <span className={styles.plus} aria-hidden="true" />
            </summary>
            <div className={styles.entryContent}>
              {note.sections.map((section, index) => (
                <section key={index}>
                  <h4>{section.title}</h4><p>{section.text}</p>
                  {section.code && <pre><code>{section.code}</code></pre>}
                </section>
              ))}
              {note.takeaway && <blockquote>{note.takeaway}</blockquote>}
              {note.related && <Link href={note.related} className={styles.related}>Related project</Link>}
              {note.references && note.references.length > 0 && (
                <div className={styles.references}>
                  <h4>Further reading</h4>
                  {note.references.map(reference => (
                    <a key={reference.url} href={reference.url} target="_blank" rel="noopener noreferrer">{reference.title}</a>
                  ))}
                </div>
              )}
            </div>
          </details>
        ))}
      </section>
      <section className={styles.questions}>
        <h2>Things I&apos;m still<em> wondering about.</em></h2>
        <p className={styles.questionsIntro}>Not everything has an answer yet. These are questions I&apos;d like to explore.</p>
        <div className={styles.questionList}>
          {researchQueue.map(item => (
            <details className={styles.question} key={item.title}>
              <summary><span>{item.title}</span><span className={styles.plus} aria-hidden="true" /></summary>
              <div className={styles.questionContent}><small>{item.category}</small><p>{item.question}</p></div>
            </details>
